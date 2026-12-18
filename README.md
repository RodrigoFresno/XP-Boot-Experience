# Windows XP Boot Experience

A full-screen, mobile-first **visual simulation** of turning on a Windows XP-era PC, from the BIOS POST to the classic XP desktop. It is intentionally not a virtual machine: no operating-system image, emulator, installer, or external service is required.

## Experience flow
1. A black screen with one large power button in the center.
2. Award BIOS-style POST screen, including the classic Energy Star line and pixel-like monospaced text.
3. Windows XP startup screen with the Windows XP wordmark and animated loading bar.
4. Windows XP Welcome screen. Tap the Rodrigo user tile to sign in.
5. Classic desktop-inspired environment with desktop icons, Start menu, taskbar, and a live clock using the device's local time.

## Interactive desktop
- **Meu computador** opens a simulated Explorer window with drives and system locations.
- **Lixeira** opens a simulated empty Recycle Bin.
- **Paint** opens a small drawing app. Draw with touch or mouse, choose a color, erase, or clear the canvas.
- **Meus documentos** opens a simulated folder view.
- **Internet Explorer** opens an offline representation.
- The Start menu opens the same applications. Shutdown returns to the power screen; logoff returns to Welcome.

Everything is an interactive front-end simulation. Files, drives, networking, and Windows programs are not real.

## Mobile
The experience fills the entire viewport, including modern mobile browser viewport sizing and safe-area handling. Controls are touch-friendly and the desktop, taskbar, and windows adapt to narrow screens.

## Run / publish
No build tools or dependencies. Open index.html through a static web server or publish the repository with GitHub Pages.

## Credits
An independent fan-made visual tribute. Windows and Windows XP are trademarks of Microsoft Corporation. This project is not affiliated with or endorsed by Microsoft.