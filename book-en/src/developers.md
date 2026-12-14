# For developers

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
