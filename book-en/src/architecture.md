# Architecture

How PlumOS is built. This is an overview: the details of each part are in the Handbook and in the ABI reference. Every
part has its own status, and that does not mean the whole system is ready; the overall picture is on the
[Project status](status.md) page.

<p class="st-legend"><span class="st ok">Implemented</span> <span class="st pt">Partly implemented</span> <span class="st ex">Experimental</span> <span class="st pl">Planned</span></p>

<div class="layers">
<div><b>Applications and ecosystem</b><span>apps · ppm · store · runtime</span></div>
<div><b>User-space services</b><span>networking · file system · drivers</span></div>
<div><b>Graphics stack</b><span>Pireon · compositor · windows</span></div>
<div class="door">system calls and IPC channels: the only door into the kernel</div>
<div class="core"><b>PHMK, hybrid kernel</b><span>scheduling · memory · IPC · security · system calls</span></div>
<div><b>Hardware abstraction</b><span>x86_64 · aarch64 · interrupts · devices</span></div>
</div>

The diagram is simplified: it shows the layers, not how ready each part is.

## PHMK: hybrid kernel <span class="st ok">Implemented in QEMU</span>

PHMK (PlumOS Hybrid Modular Kernel) is a modular monolithic kernel with elements of a microkernel. It is not a pure
microkernel. Each part of the system has three possible places:

1. **In the kernel**: the scheduler and threads, memory, IPC and channels, rights, interrupts and the timer, the system
   call entry. This is what the system cannot work or stay isolated without.
2. **A kernel module** (`.plkmod`): optional code that runs at kernel speed. It is trusted like the kernel.
3. **A service in user space**: the default for new code. On x86_64, the network stack and some drivers run as services.
   PlumFS can also run as a separate service in an experimental mode.

<div class="phmk" role="img" aria-label="PHMK diagram: user-space services and drivers, the PMC main kernel and kernel modules">
<div class="phmk-zone"><p class="phmk-tag"><b>Microkernel-style part</b>user space · separate processes</p>
<div class="phmk-row"><div class="phmk-box"><b>File system</b><span>PlumFS · fsd</span></div><div class="phmk-box"><b>Network</b><span>netstack · IP · DHCP</span></div><div class="phmk-box"><b>Drivers</b><span>rights from driver.plconf</span></div><div class="phmk-box"><b>Graphics</b><span>Pireon · compositor</span></div></div></div>
<div class="phmk-door"><span>⇅</span><b>System calls and IPC channels</b><span>⇅</span></div>
<div class="phmk-zone kernel"><p class="phmk-tag"><b>Main kernel</b>kernel space</p>
<div class="phmk-main"><div class="phmk-box core"><b>PMC</b><span>What the system cannot work or stay isolated without.</span><div class="phmk-items"><i>scheduler</i><i>memory</i><i>IPC</i><i>rights</i><i>interrupts</i><i>syscalls</i></div></div><div class="phmk-box mod"><b>Kernel modules</b><span>.plkmod: optional code at kernel speed, trusted like the kernel.</span></div></div></div>
</div>

The main architecture is x86_64 (with several processor cores). For aarch64 the same code builds into one image for
different hardware, and the board is detected from the device tree at start-up: <span class="st pt">Partly implemented</span>

## Services and drivers <span class="st pt">Partly implemented</span>

Services are managed by `supervised`: it starts them and restarts them after a failure. Drivers are matched by `devd`.
Each user-space driver runs in a separate process and gets rights to the hardware (PCI, device memory, interrupts) from its own
`driver.plconf`. Process isolation helps contain driver failures. The driver interface (driver ABI) is at
version 1.2.

There are drivers for network, keyboard and mouse, USB and sound. Some of the small services are still stubs, and
they are marked in the status table.

Process isolation alone does not restrict direct memory access (DMA) by devices.
The x86_64 kernel has experimental IOMMU support. Protection depends on the hardware,
boot settings and whether the device is assigned to an isolated domain.

## PlumFS and the directory layout <span class="st ok">Implemented in QEMU</span>

The root is split into an unchangeable `/System` (system files, kernel, services; read-only, updated through a pair of
A/B slots) and a changeable `/Data` (settings and user data). Programs live in `/Apps`. The PlumFS file system survives
power loss: this was checked with dozens of cuts during writes in QEMU.

## Plum ABI <span class="st ok">Implemented</span>

The kernel's own interface: 259 system calls, ABI version 1.0.0, numbers never change and are never reused. The
numbers borrowed from FreeBSD and the contents of the interface are described in the [ABI reference](handbook/reference/abi.md).

## Pireon and the graphics stack <span class="st ex">Experimental</span>

A compositor puts frames on the screen, and a program draws into a buffer. By the project's decision the client
(through Pireon) owns the frame buffer and the compositor owns presenting it, as in modern graphics stacks. The kernel
has surfaces and system calls to create and present them, and compositing runs on the processor. There is no
synchronisation with the graphics card yet. This is the state according to the project's notes for October 2026 and
may be out of date.

## Security <span class="st pt">Partly implemented</span>

- Trust levels: the kernel sets a program's level by its signature (`System`, `VerifiedDev`, `Community`). Unsigned
  code runs only in a sandbox.
- Process rights (`CAP_*`) are granted explicitly from the signature and the manifest, not by a path name. There are
  `pledge` and `unveil`.
- Every program that is not part of the system runs in a sandbox without system rights. The network is available
  only if the program declares it in its manifest and it is allowed. Child processes inherit the limits. Starting a program is allowed only from trusted directories.
- Boot: a signed manifest, protection against rolling back to an old version, A/B slots and Recovery.

Disk encryption and an independent audit are still pending. More on the [Security](security.md) page.

## Boot <span class="st pt">Partly implemented</span>

The PlumBoot loader works on x86_64 through UEFI or BIOS and shows a menu. On aarch64 its own loader reads the device
description and loads the kernel. A system update goes into the inactive A/B slot, and the system rolls back if it
fails; there is a Recovery mode. All of this has been checked in QEMU on x86_64, and not on real hardware.

## Packages <span class="st ok">ppm: implemented in QEMU</span> <span class="st ex">Store: experimental</span>

`ppm` installs and updates signed packages. The signature sets the trust level of an installed program. The app store
exists as an internal development and is not public yet.
