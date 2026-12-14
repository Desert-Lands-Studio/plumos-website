# About PlumOS

PlumOS is an operating system we are writing from scratch in Rust. The kernel is a small hybrid one, with drivers
running as separate user-space processes. The system has its own ABI, its own executable and package formats, the `ppm`
package manager, an app store and a graphics stack.

The project is built by Desert Lands Studio. The source code is closed for now: this site publishes documentation,
release notes and the security policy.

There are no official releases yet. There is a development snapshot, `0.1.0-dev.1`, which is not a release.

## Documentation

| Section | What is in it |
|---|---|
| [Download](download.md) | images, signatures, requirements (they will appear with the first release) |
| [Project status](status.md) | what has been verified and what has not |
| [Release Notes](release-notes.md) | changes by version and known issues |
| [Hardware Notes](hardware.md) | which hardware the system has been verified on |
| [Security](security.md) | what is protected and how to report a vulnerability |
| [Handbook](handbook/README.md) | reference for people writing programs, drivers and ports (Russian only for now) |

## Conventions

Statuses in the documentation: Implemented, Partially implemented, Planned, Not implemented. Command, file and call
names are given as they are, for example `ppm`, `CAP_*`, `spawn`.

The documentation is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode).
