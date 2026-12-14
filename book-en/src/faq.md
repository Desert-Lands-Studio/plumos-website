# Frequently asked questions

## Is this Linux or FreeBSD?

No. PlumOS has its own kernel, its own system call interface (ABI) and its own executable and package formats. Only
single values were taken from BSD and Linux: error codes, `open` flags, some signal numbers. Details are in the
[ABI reference](handbook/reference/abi.md).

## Do Linux and FreeBSD programs run?

No, that is not implemented. A program has to be ported from source. Compatibility layers are in the ABI plans, but
there are no dates.

## Can I download and try it?

Not yet. There are no official releases, only the snapshot `0.1.0-dev.1`, and there is no image to download for it. The
[Download](download.md) page will show the image and signatures when there is a release. What the first release needs
is described in the [roadmap](roadmap.md).

## What is a "snapshot"?

A mark of the state of all repositories at one moment: a tag and a "repository = commit" table. A snapshot exists so
that a build can be repeated. It did not go through release checks and is not signed with the release key.

## Which processors and hardware does it run on?

The first version targets x86_64 and has been checked in the QEMU virtual machine. In its current form the system has
not been run on physical hardware. For aarch64 there is a build and early runs on individual devices. Details are in
[Hardware Notes](hardware.md).

## Why another operating system?

The aim is a system that is light, collects no telemetry, and takes the best from the systems people already know:

- the stability and tidy look of macOS;
- the everyday convenience of Windows;
- the flexibility and range of uses of Linux.

What this rests on: the kernel is hybrid. It is not a pure microkernel, but everything that can be moved out of the
kernel runs as separate processes: drivers, the file system, the network. A driver failure should stop one process, not
the whole system. Rights are granted explicitly and depend on the program's signature. Having no telemetry is a rule of
the project.

These are goals, not a finished result. How close the system has come is in the [Project status](status.md), which says
what works and what does not.

## What is it written in?

The kernel and most of the system are written in Rust. Some code is in C, for example the C library.

## How are programs installed?

With the `ppm` package manager. Packages are signed, and the kernel sets the trust level from the signature. Unsigned
code runs only in a sandbox. It is not RPM and not `pkg`.

## Is the system secure?

That cannot be claimed. There are checked mechanisms (trust levels by signature, process rights, address checks in
system calls), but the system has not had an independent audit and a release signature has not been built yet. What is
known about problems is in the [Release Notes](release-notes.md), and how to report a vulnerability is in
[Security](security.md).

## Why is the source code closed?

The repositories are private for now. Documentation, release notes and the security policy are published. Nothing has
been announced about opening the code. If that changes, it will be written on this page and in the Release Notes.

## What licence is the documentation under?

CC BY 4.0: you may copy and change it with credit to the author. The name and the logo are not part of the licence.

## How do I get in touch?

For general questions write to [desertlandsstudio@gmail.com](mailto:desertlandsstudio@gmail.com). Report vulnerabilities as described on the
[Security](security.md) page. Mistakes on the site and in the documentation can be reported through the
[plumos-website](https://github.com/Desert-Lands-Studio/plumos-website/issues) repository on GitHub.
