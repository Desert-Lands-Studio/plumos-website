# PlumOS ABI: implementation and compatibility

For people who write programs, drivers and ports for PlumOS. State as of 2026-12-14, checked against the code in
`plum-userland/crates/plum-abi` (ABI version **1.0.0**). This is an overview. Exact numbers and structures are in the
code and in the tables under `plum-abi/docs/`; the future architecture is in native-abi.md; what is and is not
compatible with other systems is in abi.md.

## In short

- PlumOS has **its own kernel interface**: its own system call numbers, structures and rights. It is not compatible with the interfaces of other systems.
- Only single values were taken from BSD where that cost nothing (error codes, `open` flags). Binaries of other
  systems **do not run**.
- There are **259** system calls. Numbers never change and are never reused.
- An ordinary program almost never calls them directly: there are layers above (see below).

## Status by part

| Component | Status |
|---|---|
| System calls (259) | Implemented |
| Process rights `CAP_*` | Implemented |
| Channels, shared memory, fences | Implemented |
| Driver ABI, version 1.2 | Separate specification (driver-abi.md) |
| `fork` | Not implemented |
| File `mmap` | Not implemented |
| Running programs of other systems | Not implemented |

The words in the table mean different things: "implemented" means it works in the kernel, "supported" means it is
promised to stay, "compatible" means it runs other systems' programs. There is no program-level compatibility with
other systems.

## How a program enters the kernel

| | x86_64 | aarch64 |
|---|---|---|
| instruction | `syscall` | `svc #0` |
| call number | `rax` | `x8` |
| arguments | `rdi rsi rdx r10 r8 r9` | `x0` … `x5` |
| result | `rax` | `x0` |

Success is a number from 0 up. An error is a **negative error code** in the same register (for example `-2` for "no
such file"). There is no carry flag as in FreeBSD, and no global `errno` at the kernel level.

The kernel checks every address that comes from a program and returns `-EFAULT` instead of crashing. A blocking call
stops only its own thread; the other threads of the process keep running.

## Which layer to use

| What you write | What you take |
|---|---|
| a Rust program for PlumOS | `libplum`, and below it `plum-syscall` (thin wrappers over the calls) |
| a Rust program with `std` | `plum-std` (a port of the standard library, target `x86_64-unknown-plumos`) |
| a C program | `plum-libc` (POSIX on top of the own calls), `clang` |
| a driver | `plum-driverkit`: it does **not** use the calls directly, the driver ABI is fixed separately (driver-abi.md, version 1.2) |
| graphics | Pireon, not GPU calls |

A driver must not call `plum-syscall` directly and bypass `driverkit`: that takes it outside the compatibility guarantees.

## What is its own and what is borrowed

| Part | Origin | Note |
|---|---|---|
| system call numbers | **own** | the first ones: `read`=0, `write`=1, `open`=2, `close`=3 |
| structures `PlumStat`, `Dirent`, `SpawnArgs`, `SockaddrIn`, `PollFd` | **own** | `stat` without nanoseconds, `dirent` without `d_namlen` |
| process rights (`CAP_*`) | **own** | granted by the signature and the program's manifest |
| channels, shared memory, fences | **own** | see below |
| surfaces and the compositor (`SURFACE_*`, `WM_*`) | **own** | windows and screen output |
| starting programs | **own**: `spawn` / `exec`, **`fork` is not implemented** | |
| error codes | FreeBSD | `ENOENT`=2, `EAGAIN`=35, `EDEADLK`=11 |
| `open` flags | FreeBSD | `O_CREAT`=0x200, `O_TRUNC`=0x400, `O_APPEND`=0x8 |
| `SEEK_*`, `POLL*`, directory entry types (`DT_*`) | FreeBSD | |
| signals `SIGUSR1`, `SIGCHLD`, `SIGCONT`, `SIGSTOP`, `SIGTSTP` | conventional values (10, 17, 18, 19, 20) | the rest follow tradition |
| `sockaddr_in`, `SOL_SOCKET` | conventional values (`u16` family, value 1) | |
| `MAP_ANON` | conventional value (0x20) | |

If you port a program from FreeBSD and it expects `MAP_ANON=0x1000` or signal `SIGUSR1`=30, the numbers have to be
adjusted. The rules for deciding what to change are written in `plum-abi/docs/ABI.md`, section "Deviations".

## What the kernel can do: calls by group

| Numbers | Group | Examples |
|---|---|---|
| 0–39 | files and processes (28) | `read`, `write`, `open`, `close`, `stat`, `pipe`, `spawn`, `exec`, `waitpid`, `getpid`, `mkdir`, `unlink`, `readdir` |
| 48–73 | system, environment, network (26) | `uptime`, `get_time`, `kill`, `getenv`/`setenv`, `sleep`, `ping`, `resolve`, `get_ip`, `http_get` |
| 80–99 | console and language (9) | `clear`, `set_color`, `switch_tty`, `get_locale`, `get_tz_offset` |
| 112–144 | sessions, terminal, signals (33) | `setsid`, `tcgetattr`, `ioctl`, `posix_openpt`, `fcntl`, `setuid`, `brk`, `mmap`, `munmap`, `mprotect`, `rename` |
| 200–242 | GPU, audio, input, games (21) | `gpu_submit`, `audio_open`, `input_read`, `get_fb_info`, `game_vsync`, `drm_open` |
| 250–296 | windows and compositor (36) | `surface_create`, `surface_present`, `wm_move`, `thread_create` |
| 297–402 | hardware for drivers, channels, network, synchronisation (106) | `pci_*`, `mmio_map`, `dma_alloc`, `irq_bind`, `channel_*`, `shm_*`, `fence_*`, `futex_wait`/`futex_wake`, `poll`, `socket`/`bind`/`connect`, `disk_*`, `pledge`, `unveil`, `clock_gettime` |

The 297–402 group is the largest and is mostly for system services and drivers.

## What is special in this ABI

**Channels (`channel_*`).** The own replacement for Unix sockets between processes. A channel can carry not only
bytes but also hand over an open file or a region of shared memory (`channel_sendmsg`, `channel_share`), and it can
make a call with a reply (`channel_call`). Services and drivers talk to each other this way.

**Shared memory (`shm_*`).** Create a region, give another process access to it, map it into your own space. You can
get a descriptor (`shm_open_fd`) to pass over a channel.

**Fences (`fence_*`).** Counters for coordination between processes, mainly for graphics (the compositor waits until
an application has finished a frame).

**Rights (`CAP_*`).** A process has a set of rights. It depends on the signature and the manifest, not on the user:

| Group of rights | What it allows |
|---|---|
| `CAP_IO`, `CAP_PROC`, `CAP_FS`, `CAP_NET` | the usual: input and output, starting processes, files, network (the "user application" set) |
| `CAP_GAME`, `CAP_GPU`, `CAP_AUDIO`, `CAP_INPUT` | games: screen, graphics, audio, input |
| `CAP_SYS`, `CAP_PROC_ADMIN`, `CAP_DISK` | system: managing the system and services (the service control channel), managing other processes, raw disks |
| `CAP_PCI`, `CAP_MMIO`, `CAP_DMA`, `CAP_IRQ`, `CAP_PORTIO` | hardware for a driver (together this is the old `CAP_HW`) |
| `CAP_WM`, `CAP_COMPOSITOR`, `CAP_NETSTACK`, `CAP_USB`, `CAP_FSSERVER`, `CAP_DEVINFO` | services: window manager, compositor, network stack, USB, file system, device information |

Without the right a call returns an error. For a driver, the right `hardware = true` in its `plconf` turns on the
hardware set: without it, reading PCI gives 0xFFFF, which looks like a missing device. The full list and the bit
values are in `plum-abi/src/capability.rs`. There are also `pledge` and `unveil` in the spirit of OpenBSD, so that a
program can narrow its own rights and visible paths.

**Executable files.** The own PLAM format (signed), and also ELF64; shared libraries are `.plib`. Executables must
live under a trusted prefix (`/System`, `/Apps`, `/Data`).

## What the ABI does not have today

| What is missing | What to do instead |
|---|---|
| `fork` | `spawn` / `spawn_with_args`, `exec` |
| file `mmap` | only anonymous private memory for now: read the file with `read` |
| running programs of other systems | not supported; port the source |
| IPv6, sockets other than TCP/UDP | IPv4 only |
| `futex` shared between processes | `futex_wake` wakes only its own process; between processes use channels or shared memory |
| raw writes to an NVMe disk | read only (`disk_write` returns `-EROFS`) |

The plans (a single descriptor table, asynchronous I/O, compatibility layers) are in native-abi.md.

## What is promised about stability

- Call numbers, error code values, flag bit values and structure fields **never change and are never reused**.
- New fields are added only at the end of a structure. Unknown flag bits return `-EINVAL` rather than being silently
  ignored. A call that is in the table but not ready returns `-ENOSYS`.
- A program built for ABI `1.x` works on any later `1.y`. The kernel reports its version in the `AbiVersion` structure
  (`major.minor.patch`).
- While PlumOS is in the `0.1.0-dev` state, the promise applies to the ABI itself, but corrections are possible
  before the first release and are recorded in `CHANGELOG.md`.

## Where to look next

| What | Where |
|---|---|
| numbers of all calls | `plum-abi/docs/ABI-syscalls.md` (generated from the code) |
| error codes | `plum-abi/docs/ABI-errno.md` |
| conventions, structures, rules for changes | `plum-abi/docs/ABI.md` |
| driver ABI | driver-abi.md |
| the right for each capability | `plum-abi/src/capability.rs` |
| compatibility with other systems | abi.md |
| future architecture | native-abi.md |
