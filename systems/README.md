# Home lab and desktop support

## Virtualization

I assembled a two-PC rack for my home lab, configured Proxmox VE and set up a Linux virtual machine. The physical PCs, hypervisor and guest OS are separate parts of the setup. A guest problem can be investigated without reinstalling the physical machine.

## Five custom PCs

I built five desktops for other people. Each build started with the owner's budget and performance needs.

| Stage | Work I performed |
| --- | --- |
| Planning | Selected components to fit the budget and intended use. |
| Assembly | Installed components and configured BIOS/UEFI settings. |
| Setup | Installed the operating system and device drivers. |
| Verification | Checked temperatures and stability under load. |
| Troubleshooting | Diagnosed hardware and startup failures. |

A useful distinction when troubleshooting is whether the machine reaches firmware setup. If it does, I can check whether the boot drive is detected before spending time on OS repairs.
