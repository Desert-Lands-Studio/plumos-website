# For developers

## Latest updates

| What | Version | Date | Status |
|---|---|---|---|
| System snapshot | 0.1.0-dev.1 | 2026-12-14 | <span class="st pt">snapshot</span> |
| Kernel ABI | 1.0.0 | 2026-12-14 | <span class="st ok">numbers are stable</span> |
| Driver ABI | 1.2 | — | <span class="st ok">implemented</span> |
| [SDK](sdk.md) | 0.1.0 | — | <span class="st ex">experimental</span> |

## What is public today

- [Architecture](architecture.md): the parts of the system.
- [ABI reference](handbook/reference/abi.md): system calls, rights, channels and which layer to use for a program.

## Which layer to use

| You are writing | Use |
|---|---|
| a Rust program for PlumOS | `libplum` |
| a Rust program with the standard library | `plum-std` |
| a C program | `plum-libc` and `clang` |
| a driver | `plum-driverkit` |

## Contributing

The source code of the system is closed for now, so there is nowhere to send changes to. Send ideas and bug reports
to [desertlandsstudio@gmail.com](mailto:desertlandsstudio@gmail.com), see [Report a bug](bugs.md). The plans are on the [Roadmap](roadmap.md).
