# Security

Report vulnerabilities privately: write to [desertlandsstudio@gmail.com](mailto:desertlandsstudio@gmail.com) with the subject `security`.
Do not publish the details.


We reply within 7 days. Until there are releases, the `main` branch is supported; after the first release, the latest
`release/0.N` branch is.

## What is protected

- signature checks: the kernel sets a program's trust level from its signature. Unsigned or modified-after-signing programs run only in a sandbox with reduced rights, and are rejected under `/System`; only system-trusted kernel modules can be loaded;
- process rights are granted explicitly, per object, not by path name;
- some drivers run in separate processes to help contain failures. [DMA isolation](architecture.md) on x86_64 is experimental;
- every change in the repositories is checked for private keys.

## What is not there yet

- disk encryption: a disk can be read from install media;
- full testing of the `server` profile on physical x86_64 PCs;
- an independent audit.
