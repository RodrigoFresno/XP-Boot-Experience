import fs from 'node:fs';
const appPath = 'src/App.jsx';
let app = fs.readFileSync(appPath, 'utf8');
function replaceOnce(before, after, label) {
  const first = app.indexOf(before);
  if (first < 0) throw new Error('Could not patch App.jsx: ' + label);
  if (app.indexOf(before, first + before.length) >= 0) throw new Error('Ambiguous patch target: ' + label);
  app = app.slice(0, first) + after + app.slice(first + before.length);
}
replaceOnce(
  "const PoweredOffScreen = styled(Black)\`\n  z-index: 9999;\n  cursor: none;\n\`;",
  "const PoweredOffScreen = styled(Black)\`\n  z-index: 9999;\n  display: grid;\n  place-items: center;\n  cursor: default;\n\`;\n\nconst PowerButton = styled.button\`\n  display: flex; flex-direction: column; align-items: center; justify-content: center;\n  gap: 18px; border: 0; padding: 24px; color: #dceaff; background: transparent;\n  font: 11px Tahoma, sans-serif; letter-spacing: .22em; cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  &:active span { transform: scale(.94); box-shadow: 0 0 42px rgba(88,157,255,.8), inset 0 0 22px rgba(88,157,255,.25); }\n\`;\nconst PowerGlyph = styled.span\`\n  width: 104px; height: 104px; display: grid; place-items: center;\n  border: 2px solid #6b91c6; border-radius: 50%; color: #e5efff;\n  font: 300 58px/1 Arial, sans-serif;\n  box-shadow: 0 0 24px rgba(43,104,185,.38), inset 0 0 20px rgba(43,104,185,.18);\n  transition: transform .16s ease, box-shadow .16s ease;\n\`;\nconst BIOSPostScreen = styled(Black)\`\n  z-index: 9998; padding: clamp(18px,5vw,52px); box-sizing: border-box;\n  color: #d8d8d8; font: clamp(11px,2.55vw,15px)/1.62 'Lucida Console',Consolas,monospace;\n  white-space: pre-wrap; overflow: hidden;\n  .bios-title { color: #fff; font-weight: bold; }\n  .bios-gap { height: 1.2em; }\n  .bios-cursor { animation: bios-blink .8s steps(2,start) infinite; }\n  .bios-footer { position: absolute; left: clamp(18px,5vw,52px); bottom: 16px; color: #999; font-size: .78em; white-space: nowrap; }\n  @keyframes bios-blink { to { visibility: hidden; } }\n\`;",
  'power button and BIOS styles'
);
replaceOnce(
  '  return <PoweredOffScreen onMouseDown={onPowerOn} />;',
  '  return <PoweredOffScreen><PowerButton type="button" onClick={onPowerOn} aria-label="Ligar o Windows XP"><PowerGlyph>⏻</PowerGlyph><span>TOQUE PARA LIGAR</span></PowerButton></PoweredOffScreen>;',
  'power button markup'
);
replaceOnce(
  "  const [screen, setScreen] = useState(() =>\n    listUsers().length === 0 && !guestLinkRequested() ? SCREEN.CD_BOOT : SCREEN.BOOT,\n  );",
  '  const [screen, setScreen] = useState(SCREEN.POWERED_OFF);',
  'initial powered-off state'
);
replaceOnce(
  "  CD_BOOT: 'cdboot',\n  BOOT: 'boot',",
  "  CD_BOOT: 'cdboot',\n  BIOS: 'bios',\n  BOOT: 'boot',",
  'BIOS screen state'
);
replaceOnce(
  "  const handlePowerOn = useCallback(() => {\n    setScreen(SCREEN.BOOT);\n  }, []);",
  "  const handlePowerOn = useCallback(() => {\n    ensureGuestUser();\n    setFastBoot(false);\n    setScreen(SCREEN.BIOS);\n  }, []);",
  'power-on sequence'
);
replaceOnce(
  "      case SCREEN.BOOT:\n        return <BootScreen />;",
  "      case SCREEN.BIOS:\n        return (\n          <BIOSPostScreen>\n            <div className=\"bios-title\">Award Modular BIOS v6.00PG, An Energy Star Ally</div>\n            <div>Copyright (C) 1984-2002, Award Software, Inc.</div>\n            <div className=\"bios-gap\" />\n            <div>Intel(R) Pentium(R) 4 CPU 2.40GHz</div>\n            <div>Memory Test: 262144K OK</div>\n            <div className=\"bios-gap\" />\n            <div>Primary Master   : IDE Hard Disk</div>\n            <div>Primary Slave    : None</div>\n            <div>Secondary Master : ATAPI CD-ROM</div>\n            <div>Secondary Slave  : None</div>\n            <div className=\"bios-gap\" />\n            <div>Detecting IDE drives ... OK</div>\n            <div>Verifying DMI Pool Data ............</div>\n            <div className=\"bios-gap\" />\n            <div>Booting from hard disk...</div>\n            <div className=\"bios-cursor\">_</div>\n            <div className=\"bios-footer\">DEL: BIOS SETUP&nbsp;&nbsp;&nbsp; F8: BOOT MENU&nbsp;&nbsp;&nbsp; F1: CONTINUE</div>\n          </BIOSPostScreen>\n        );\n      case SCREEN.BOOT:\n        return <BootScreen />;",
  'BIOS render'
);
const bootEffect = "  useEffect(() => {\n    if (screen !== SCREEN.BOOT) return undefined;";
if (!app.includes(bootEffect)) throw new Error('Could not locate boot effect');
app = app.replace(bootEffect,
  "  useEffect(() => {\n    if (screen !== SCREEN.BIOS) return undefined;\n    const timer = setTimeout(() => setScreen(SCREEN.BOOT), 2600);\n    return () => clearTimeout(timer);\n  }, [screen]);\n\n" + bootEffect
);
fs.writeFileSync(appPath, app);

const splashPath = 'src/components/BootScreen/index.jsx';
let splash = fs.readFileSync(splashPath, 'utf8');
splash = splash.replace('          <EditionSubLine>Web Edition</EditionSubLine>', '');
fs.writeFileSync(splashPath, splash);

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace('<html lang="en">', '<html lang="pt-BR">');
html = html.replace('<title>Starting Windows...</title>', '<title>Windows XP — Boot Experience</title>');
html = html.replace('width=device-width, initial-scale=1, shrink-to-fit=no', 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover');
fs.writeFileSync(htmlPath, html);
const vitePath = 'vite.config.js';
let vite = fs.readFileSync(vitePath, 'utf8');
vite = vite.replace('export default defineConfig({', 'export default defineConfig({' + String.fromCharCode(10) + "  base: '/XP-Boot-Experience/',");
fs.writeFileSync(vitePath, vite);
console.log('Patched upstream webXP boot flow.');
