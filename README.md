# XP Boot Experience

A browser-based retro PC startup experience, combining a period-inspired power-on / POST presentation with a real x86 PC emulator capable of booting Windows XP from a user-supplied disk image.

**Live site:** https://rodrigofresno.github.io/XP-Boot-Experience/

## What this project does

- CRT-inspired monitor and power button.
- A period-inspired BIOS/POST visual sequence.
- Handoff to [html-virtual-pc](https://github.com/MarketKernel/html-virtual-pc), an x86 emulator that runs in the browser.
- The emulator includes SeaBIOS and SeaVGABIOS, a Pentium Pro-class CPU, Intel i440FX/PIIX3 chipset, IDE disk, PS/2 input, VGA/Cirrus video and AC'97 audio.
- The user can load their own compatible raw Windows XP disk image in the emulator.

## Important accuracy note

The first POST screen in this project is a **visual presentation**, not a hardware POST executed by the virtual machine. The actual emulated machine and its real SeaBIOS startup are provided by html-virtual-pc after the emulator opens and a disk image is selected. This separation is intentional: the page must not claim that a CSS animation is a real BIOS.

The emulator's current BIOS is SeaBIOS. The presentation resembles the Award/Phoenix-era PC startup aesthetic, but it does not replace SeaBIOS with a proprietary Award or AMI firmware.

## Running Windows XP

The emulator does not include Windows XP. You must provide your own legally obtained Windows XP installation and license.

The upstream emulator currently documents these requirements for a compatible image:

- Windows XP Professional SP3 32-bit.
- Raw .img disk image.
- Standard PC HAL (choose it during setup with F5 when prompted).
- IDE disk on the emulated PIIX3 controller.
- Compatible CPU settings (no SSE, SEP or PAE).
- Cirrus VGA and AC'97 audio at the expected virtual PCI locations.

See the upstream [README and installation instructions](https://github.com/MarketKernel/html-virtual-pc#creating-a-disk-image). A cold boot can take around two minutes. Save a machine state after the first successful boot to make later starts faster.

**Do not commit Windows ISO files, product keys, disk images, snapshots or saved machine states to this repository.** They are user data and may contain copyrighted software or personal information.

## Development

This is a static site. No build step is required.

1. Clone the repository.
2. Open index.html through a local static web server, or publish the repository with GitHub Pages.
3. Press **LIGAR PC**.
4. In the emulator panel, select your own compatible .img disk image.

## Deployment with GitHub Pages

In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select main and / (root), then save. The site will be published at the URL shown by GitHub Pages.

## Credits and licenses

- The emulator is [MarketKernel/html-virtual-pc](https://github.com/MarketKernel/html-virtual-pc), licensed under MIT; its bios/ directory contains SeaBIOS and SeaVGABIOS binaries under LGPLv3, and other vendored components may carry their own licenses. See the upstream repository for full notices.
- This repository links to the upstream hosted emulator rather than copying its source or binaries.
- Windows XP is a Microsoft product. This project is an independent fan project and is not affiliated with or endorsed by Microsoft.

## Current limitations

- The visual POST sequence is illustrative. Real BIOS execution takes place inside the emulator.
- The emulator is loaded from its upstream hosted web app. If that site blocks embedding in a browser, use the **Open in new tab** link in the emulator header.
- Mobile browsers may not provide enough memory or keyboard/mouse support for a full Windows XP virtual machine. Desktop Chrome or Edge is recommended.
- A BIOS resembling a specific Award/AMI motherboard would require compatible firmware and matching hardware emulation; this project does not redistribute proprietary firmware.