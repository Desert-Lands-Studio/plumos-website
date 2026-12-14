# Project status

**The system is not ready for a first version yet.** There are no releases. This is the honest picture as of
14 December 2026.

Goal of version 0.1: the console `server` profile on x86_64.

## Verified in QEMU

- boot, login, console, shell scripts;
- file system resilience to power loss;
- installation from ISO onto a disk;
- A/B update with rollback, and Recovery mode;
- permissions between users, `su`, `useradd`;
- networking and the `ppm` package manager;
- desktop install and first login.

## Planned and not done

- testing on real hardware;
- long runs under load (hours; so far only a minute and a half);
- release signing of images and updates;
- disk encryption and owner confirmation in Recovery;
- the full set of everyday commands.

## How it is checked

Checks run on every change in all project repositories. Image builds and QEMU tests are still run by hand and have
yet to move into automated checks.
