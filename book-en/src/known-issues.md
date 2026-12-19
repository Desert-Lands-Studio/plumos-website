# Known issues

Statuses: Implemented, Partially implemented, Planned, Not implemented.

| Area | Issue | Status |
|---|---|---|
| Hardware | the `server` profile still needs full testing on physical x86_64 PCs | Planned |
| Disk | the volume is not encrypted: it can be read from install media | Planned |
| Recovery | the installer does not create a recovery key; there is no owner confirmation from a phone | Planned |
| Updates | updating from the repository is unverified: the repository has to be republished with the new key | Planned |
| Updates | after a kernel panic the machine does not reboot by itself | Not implemented |
| Commands | the command set is incomplete: no `sync`, `free`, `chown`, for example; files have no modification time | Partially implemented |
| Kernel modules | loadable modules (`plum-kmod`) partly fail to build; the main path for drivers is separate processes | Partially implemented |
| Services | `firewalld` holds rules but does not filter packets; `randd` collects a pool but gives it to no one | Partially implemented |
| Testing | long runs under load have not been done: the longest lasted a minute and a half | Planned |

A fix in a later version is promised only where the Status column says "Planned".
