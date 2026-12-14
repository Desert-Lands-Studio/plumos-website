# About PlumOS

PlumOS is an operating system we are writing from scratch. The main language is Rust. The kernel is hybrid: drivers
run as separate user-space processes. The system has its own ABI, its own executable and package formats, the `ppm`
package manager, an app store and a graphics stack.

The project is built by Desert Lands Studio. The source code is closed for now: this site publishes documentation,
release notes and the security policy.

There are no official releases yet. There is a development snapshot, `0.1.0-dev.1`, which is not a release.

## Why from scratch

The aim is a system that is light, collects no telemetry, and is also stable and tidy to look at, convenient for everyday
work and fit for different tasks. For that PlumOS has its own kernel interface, its own formats and its own trust model:
that cannot be had on the ready-made interfaces of other systems without their limits. These are goals, not a finished
result; what already works is written in the [Project status](status.md).

## How PHMK differs from the usual kernels

- **A monolithic kernel** keeps drivers, file systems and the network inside. It is fast, but a failure of any of them
  brings everything down.
- **A microkernel** keeps only mechanisms in the kernel and moves the rest into services. It is reliable, but needs more
  hand-overs between processes.
- **PHMK** is a hybrid: the kernel keeps the mechanisms (scheduler, memory, IPC, rights), drivers, the file system and the
  network run as services by default, and optional code that needs kernel speed can be attached as a module. More on the
  [Architecture](architecture.md) page.

## Documentation

| Section | What is in it |
|---|---|
| [Architecture](architecture.md) | how the system is built, the status of each part |
| [Roadmap](roadmap.md) | release stages and what is left |
| [FAQ](faq.md) | answers to common questions |
| [Download](download.md) | images, signatures, requirements (they will appear with the first release) |
| [Project status](status.md) | what has been verified and what has not |
| [Release Notes](release-notes.md) | changes by version and known issues |
| [Hardware Notes](hardware.md) | which hardware the system has been verified on |
| [Security](security.md) | what is protected and how to report a vulnerability |
| [Handbook](handbook/README.md) | reference for people writing programs, drivers and ports |

## Conventions

Statuses in the documentation: Implemented, Partly implemented, Experimental, Planned, Not implemented. Command, file and call
names are given as they are, for example `ppm`, `CAP_*`, `spawn`.

The documentation is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode).
