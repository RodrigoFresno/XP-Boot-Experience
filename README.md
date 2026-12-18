# Windows XP Boot Experience

This repository builds a mobile-first launch experience around **webXP**, the full interactive Windows XP browser recreation by Aaron Duncan (based on winXP by Shizuku Yang).

## Boot flow
- Full-screen black standby page with one centered power button.
- Award BIOS-style POST screen, including the Energy Star line.
- The upstream project's measured Windows XP Professional startup splash and animated loading bar.
- The upstream Windows XP logon screen, welcome transition, and interactive desktop.

## Desktop
The desktop, taskbar, Start menu, Explorer, Recycle Bin, Paint, system sounds, and applications come from the upstream webXP project. This repository does not redraw those interfaces as generic approximations.

The build pins upstream webXP to commit `bc9528db08c3714e6dfd52be43e1dcb3fe4a216a` and applies a small patch for the centered mobile power button and BIOS-to-XP startup sequence.

## Credits and license
- webXP: https://github.com/aduncandev/web-xp — MIT; see `LICENSE-webXP` in the published site.
- Original winXP project: Shizuku Yang.
- Windows XP artwork, sounds, names, and trademarks belong to Microsoft Corporation.

This is an unofficial fan recreation and is not affiliated with or endorsed by Microsoft.


Build validation: the Nexus boot patch script is syntax-checked before deployment.
