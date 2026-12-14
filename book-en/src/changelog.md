# Development changelog

Changes between releases, by date. What is in a particular release is described in [Release Notes](release-notes.md).
This is a selection of notable changes, not the full list of commits.

## 2026-12-14

- First development snapshot, `0.1.0-dev.1`.
- CI checks in every repository, including a scan for private keys.
- The small repositories for rights, driver matching and the runtime were merged into `plum-base`.
- Fixed sign-in to the package server's admin panel when a database is configured.
- Remote login and the debug bridge now share one `authorized_keys` parser.
- Checked: the Desktop profile image boots to the desktop in QEMU.

## 2026-12-06

- Disk input and output became 6–10 times faster.

## 2026-11-30

- The main part of the kernel moved into its own crate, PMC.

## 2026-11-26

- Fixed a race in the kernel heap.
- Process rights moved to a capability table.

## 2026-11-13

- Security review: six vulnerabilities found and fixed (containers, request headers, signatures, paths in packages).
