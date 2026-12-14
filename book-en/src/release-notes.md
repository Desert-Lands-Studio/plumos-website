# Release Notes

There are no releases yet, only the development snapshot `0.1.0-dev.1` (14 December 2026). It exists to record the
state of the repositories and is not a release.

Versions follow SemVer: `0.N.P`. `1.0` comes after real-hardware testing and long runs.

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
