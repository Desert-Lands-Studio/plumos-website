# Release Notes

There are no official releases yet, only the development snapshot `0.1.0-dev.1` (14 December 2026). It exists to
record the state of the repositories and is not a release.

| Version | Date | Status |
|---|---|---|
| 0.1.0-dev.1 | 2026-12-14 | snapshot, not a release |
| 0.1.0 | not scheduled | planned: console `server` profile, x86_64 |

Versions follow SemVer: `0.N.P`. `1.0` comes after testing on physical hardware and long runs.

## Next release, 0.1.0

### Added
- boot, login, console; A/B update with rollback; Recovery mode; installation from ISO onto a disk;
- PlumFS power-loss resilience and a fast volume check at boot;
- process capabilities (`CAP_*`) and a port of the Rust standard library for PlumOS.

### Changed
- small repositories merged into `plum-base`;
- the `ppm-server` package server split into modules.

### Fixed
- admin panel login of the package server with Postgres configured;
- parsing of `authorized_keys` in remote login and the debug bridge is now shared.

## Known issues

Statuses: Implemented, Partially implemented, Planned, Not implemented.

| Area | Issue | Status |
|---|---|---|
| Hardware | the system has not been verified on physical hardware | Planned |
| Disk | the volume is not encrypted: it can be read from install media | Planned |
| Recovery | the installer does not create a recovery key; there is no owner confirmation from a phone | Planned |
| Updates | updating from the repository is unverified: the repository has to be republished with the new key | Planned |
| Updates | after a kernel panic the machine does not reboot by itself | Not implemented |
| Commands | the command set is incomplete: no `sync`, `free`, `chown`, for example; files have no modification time | Partially implemented |
| Kernel modules | loadable modules (`plum-kmod`) partly fail to build; the main path for drivers is separate processes | Partially implemented |
| Services | `firewalld` holds rules but does not filter packets; `randd` collects a pool but gives it to no one | Partially implemented |
| Testing | long runs under load have not been done: the longest lasted a minute and a half | Planned |

A fix in a later version is promised only where the Status column says "Planned".
