# Release engineering

The process the project is going to follow. There have been no official releases yet. <span class="st pl">Planned</span>

## Branches and versions

- Work happens on `main`. A `release/0.N` branch appears at release time and takes fixes only.
- Versions: `0.N.P`. While the number starts with zero, a change of `N` may break compatibility; `P` is fixes only.
- A development snapshot gets a tag like `v0.N.P-dev.K`. A snapshot is not a release.

## Order of a release

1. All required readiness items of the version are done.
2. `main` is frozen.
3. A manifest is written: which commit of every repository is in the release. The release can be rebuilt from it.
4. The repositories are tagged.
5. The image is built and signed with the release key. The test key never goes into a release.
6. The image, checksums, signatures and [Release Notes](release-notes.md) are published.

## Checks

Automatically on every push: CI checks, including a scan for private keys. By hand: a run in QEMU after changes to
the kernel, boot loader and drivers. These runs are not part of CI yet.
