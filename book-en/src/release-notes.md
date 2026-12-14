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

Intermediate changes and fixes are in the [development changelog](changelog.md), limitations in the list of
[known issues](known-issues.md).
