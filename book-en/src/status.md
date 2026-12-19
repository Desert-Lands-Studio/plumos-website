# Project status

**The system is not ready for a first version yet.** There are no releases. This is the honest picture as of
14 December 2026.

Goal of version 0.1: the console `server` profile on x86_64.

## Component status

| Component | Status | What was checked |
|---|---|---|
| PHMK kernel, x86_64 | Implemented in QEMU | boot, login, scheduler, rights, a minute and a half of running under load |
| PHMK kernel, aarch64 | Partly implemented | it builds, early runs on individual devices |
| Plum ABI 1.0.0 | Implemented | 259 calls, the ABI version and the compatibility rules are fixed |
| PlumFS | Implemented in QEMU | data survives shutdown and power loss |
| PlumBoot loader | Partly implemented | x86_64: menu, A/B update, rollback, Recovery in QEMU; real hardware not checked |
| ppm | Implemented in QEMU | installing and updating signed packages |
| Store | Experimental | internal development, not public |
| Pireon | Experimental | surfaces and a compositor exist, no synchronisation with the graphics card |
| Desktop | Experimental | install, login, terminal, files, browser in QEMU; the ISO of this profile boots to the desktop (compositor, window manager, dock; checked 2026-12-14) |
| Security | Partly implemented | signatures, rights, sandbox, rollback protection; experimental IOMMU support on x86_64, no disk encryption or independent audit yet |

Statuses: "Implemented" works, "Partly implemented" works only in some places, "Experimental" works but may change
and carries no promises, "Planned" has not started. The table reflects 14 December 2026.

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

- Automatically on every change: a CI build in most repositories and a private-key scan in all of them.
- By hand: building the image and the QEMU tests. They still have to move into the automatic checks.
