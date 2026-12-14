# Features

What the system has. What has been checked and what works only partly is written only on the
[Project status](status.md) page.

| Feature | What it gives |
|---|---|
| PHMK hybrid kernel | drivers and services run as separate processes |
| A/B updates and Recovery | a failed update rolls back to the previous version |
| PlumFS | the volume survives power loss during writes |
| Process rights `CAP_*` | access is granted explicitly |
| Signature checks | unsigned code runs only in a sandbox |
| `ppm` packages | signed packages and repositories |
| Port of the Rust standard library | Rust programs with `std` |
| Desktop | compositor, window manager, dock, apps |
| AArch64 | support is in development |
| Disk encryption | protects data when someone has the drive |
