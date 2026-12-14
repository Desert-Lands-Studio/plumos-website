# Features

What the system does today. Everything was checked only in a QEMU virtual machine, not on physical hardware.
Details per component are on [Project status](status.md).

| Feature | What it gives | Status |
|---|---|---|
| PHMK hybrid kernel | drivers and services run as separate processes | <span class="st ok">Implemented</span> |
| A/B updates and Recovery | a failed update rolls back to the previous version | <span class="st ok">Implemented</span> |
| PlumFS | the volume survives power loss during writes | <span class="st ok">Implemented</span> |
| Process rights `CAP_*` | access is granted explicitly | <span class="st ok">Implemented</span> |
| Signature checks | unsigned code runs only in a sandbox | <span class="st ok">Implemented</span> |
| `ppm` packages | signed packages and repositories | <span class="st pt">Partly implemented</span> |
| Port of the Rust standard library | Rust programs with `std` | <span class="st pt">Partly implemented</span> |
| Desktop | compositor, window manager, dock, apps | <span class="st ex">Experimental</span> |
| aarch64 | the same system on ARM | <span class="st pt">Partly implemented</span> |
| Disk encryption | protects data when someone has the drive | <span class="st pl">Planned</span> |
