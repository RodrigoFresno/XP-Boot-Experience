import fs from 'node:fs';
function replaceOnce(source, before, after, label) {
  const first = source.indexOf(before);
  if (first < 0) throw new Error('Could not patch: ' + label);
  if (source.indexOf(before, first + before.length) >= 0) throw new Error('Ambiguous patch target: ' + label);
  return source.slice(0, first) + after + source.slice(first + before.length);
}
const appPath = 'src/App.jsx';
let app = fs.readFileSync(appPath, 'utf8');
app = replaceOnce(app,
  'const PoweredOffScreen = styled(Black)\`\n  z-index: 9999;\n  cursor: none;\n\`;',
  'const PoweredOffScreen = styled(Black)\`\n  z-index: 9999; display:grid; place-items:center; cursor:default;\n\`;\nconst PowerButton = styled.button\`\n  display:flex; flex-direction:column; align-items:center; gap:18px; border:0; padding:24px;\n  color:#dceaff; background:transparent; font:11px Tahoma,sans-serif; letter-spacing:.22em; cursor:pointer;\n\`;\nconst PowerGlyph = styled.span\`\n  width:104px; height:104px; display:grid; place-items:center; border:2px solid #6b91c6;\n  border-radius:50%; color:#e5efff; font:300 58px/1 Arial,sans-serif;\n  box-shadow:0 0 24px rgba(43,104,185,.38), inset 0 0 20px rgba(43,104,185,.18);\n\`;',
  'power button styles'
);
const nexus = [
'function NexusBootScreen({ onComplete }) {',
'  const [frame, setFrame] = useState(0);',
'  useEffect(() => { const timer = setInterval(() => setFrame(v => { if (v >= 68) { clearInterval(timer); return 68; } return v + 1; }), 450); return () => clearInterval(timer); }, []);',
'  useEffect(() => { if (frame >= 68) onComplete(); }, [frame, onComplete]);',
'  const show = (n, node) => frame >= n ? node : null;',
'  return <div className="nexus-post"><style>{".nexus-post{position:fixed;inset:0;z-index:10000;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden}.nexus-stage{position:relative;width:min(100vw,60vh,420px);aspect-ratio:3/5;background:#000;color:#ddd;overflow:hidden;font: bold 6.8px/1.22 \\"Courier New\\",monospace;image-rendering:pixelated}.nexus-logo{position:absolute;top:2%;right:2%;width:72%;height:18%}.nexus-text{position:absolute;top:25%;left:4%;right:3%;white-space:pre}.nexus-bottom{position:absolute;left:4%;bottom:4%;font-size:6px}.nexus-box{border:2px solid #888;padding:5px 6px;line-height:1.35}.nexus-pci{margin-top:16px;white-space:pre;line-height:1.35}.nexus-robot{position:absolute;top:32%;left:0;right:0;text-align:center;color:#999;font:bold 6px/1.05 monospace;white-space:pre}.nexus-cursor{display:inline-block;width:5px;height:7px;background:#ddd;animation:nblink .8s steps(2,start) infinite}@keyframes nblink{to{visibility:hidden}}"} </style>',
'    <div className="nexus-stage">',
'      {frame < 23 && <><svg className="nexus-logo" viewBox="0 0 170 72"><path d="M9 48 A66 66 0 0 1 135 19" fill="none" stroke="#f1e900" strokeWidth="2.1"/><path d="M137 7 L143 26 L163 27 L147 39 L153 59 L137 47 L120 59 L126 39 L110 27 L131 26 Z" fill="none" stroke="#f1e900" strokeWidth="2"/><text x="17" y="48" fill="#f1e900" fontSize="22" fontStyle="italic" fontFamily="cursive">Energy</text><path d="M12 55 H164" stroke="#00e000" strokeWidth="1.5"/><text x="13" y="65" fill="#00e000" fontSize="8" fontFamily="Arial">EPA POLLUTION PREVENTER</text></svg>',
'        <div className="nexus-text"><div style={{color:"#fff"}}>🔵 Google Nexus One, An Energy Star Ally.</div><div>Copyright (C) 1998-2010, Google Inc.</div>',
'          {show(4,<div><br/>QSD-8250 CPU at 1000 MHz&nbsp;&nbsp; , 1 Processor(s)</div>)}',
'          {show(5,<div>Memory Test : 524288K OK</div>)}',
'          {show(9,<div><br/>Android Plug and Play ROM Extension v2.1<br/>Copyright (C) 2010, Google Inc.<br/>&nbsp;&nbsp;Detecting Flash ROM&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ---</div>)}',
'          {show(13,<div>&nbsp;&nbsp;Detecting Flash Extension&nbsp;&nbsp; --- CyanogenMod v.5x</div>)}',
'          {show(18,<div>&nbsp;&nbsp;Detecting Phone Storage&nbsp;&nbsp;&nbsp; --- Generic microSD</div>)}',
'        </div>{frame >= 10 && <div className="nexus-bottom">Press TRACKBALL to enter SETUP<br/>01/12/2010-1440W8-WV3977-2A69KA1SC-88</div>}</>}',
'      {frame >= 23 && frame < 56 && <div className="nexus-text" style={{top:"7%",left:"3%"}}><div className="nexus-box">',
'        CPU Type&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: Qualcomm Snapdragon(R) Processor<br/>Cache Memory&nbsp;&nbsp;&nbsp;&nbsp;: 524288K<br/>Memory Installed : 512M DRAM<hr style={{border:0,borderTop:"1px solid #777"}}/>',
'        Pri. Master Disk : 512MB, ROM<br/>Pri. Slave Disk&nbsp;: None<br/>Sec. Master Disk : 4194304MB<br/><br/>Display Type&nbsp;&nbsp;&nbsp;&nbsp;: WVGA/480x800<br/>Serial Port(s)&nbsp;&nbsp;&nbsp;: A2DP<br/>Parallel Port(s)&nbsp;: 37B<br/>GPS On Module(s) : Yes</div>',
'        <div className="nexus-pci">PCI device listing...<br/>Bus Device Device ID Device Class<br/>──────────────────────────────<br/>0   37   24C7   IEEE 802.11 Networking Controller<br/>0   23   24C7   IEEE 802.15.1 WPAN Controller<br/>0   22   24C7   Display Controller<br/>0   21   24C8   A-GPS Receiver Device<br/>1    8   4E44   Multi-axis Accelerometer<br/>1    4   5F33   Proximity Sensor<br/>1    3   5F34   Ambient Light Sensor<br/>1    2   5F55   Digital Compass',
'        {show(29,<div style={{marginTop:14}}>Initialisation finished.......</div>)}{show(36,<div style={{marginTop:8}}>Activating root access <span className="nexus-cursor"/></div>)}{show(48,<div style={{marginTop:8}}>Activating root access&nbsp; SUCCESS!<br/><br/>Beginning Android OS 2.1 boot sequence......</div>)}</div>}',
'      {frame >= 56 && <div className="nexus-robot">{"       .~~~~~~.\\n     .::::::::::.\\n    ::::::::::::::\\n   :::  .::::.  :::\\n   :::  ::::::  :::\\n   :::  ::::::  :::\\n   :::  ::::::  :::\\n    :::.      .:::\\n     ::::::::::::\\n      ::::::::::\\n       ::::::::".replace(/\\\\n/g,"\\n")}<br/><br/>ANDROID&nbsp;&nbsp; 2.1</div>}',
'    </div></div>;',
'  );',
'}'
].join('\n');
app = replaceOnce(app, 'function PoweredOff({ onPowerOn }) {', nexus + '\nfunction PoweredOff({ onPowerOn }) {', 'live Nexus One POST');
app = replaceOnce(app, '  return <PoweredOffScreen onMouseDown={onPowerOn} />;', '  return <PoweredOffScreen><PowerButton type="button" onClick={onPowerOn}><PowerGlyph>⏻</PowerGlyph><span>TOQUE PARA LIGAR</span></PowerButton></PoweredOffScreen>;', 'power button markup');
app = replaceOnce(app, '  const [screen, setScreen] = useState(() =>\n    listUsers().length === 0 && !guestLinkRequested() ? SCREEN.CD_BOOT : SCREEN.BOOT,\n  );', '  const [screen, setScreen] = useState(SCREEN.POWERED_OFF);', 'initial powered off');
app = replaceOnce(app, "  CD_BOOT: 'cdboot',\n  BOOT: 'boot',", "  CD_BOOT: 'cdboot',\n  BIOS: 'bios',\n  BOOT: 'boot',", 'BIOS state');
app = replaceOnce(app, '  const handlePowerOn = useCallback(() => {\n    setScreen(SCREEN.BOOT);\n  }, []);', '  const handlePowerOn = useCallback(() => {\n    setFastBoot(false);\n    setScreen(SCREEN.BIOS);\n  }, []);', 'power on');
app = replaceOnce(app, '      case SCREEN.BOOT:\n        return <BootScreen />;', '      case SCREEN.BIOS:\n        return <NexusBootScreen onComplete={() => setScreen(SCREEN.BOOT)} />;\n      case SCREEN.BOOT:\n        return <BootScreen />;', 'render POST');
fs.writeFileSync(appPath, app);

const setupPath = 'src/components/Setup/index.jsx';
let setup = fs.readFileSync(setupPath, 'utf8');
setup = replaceOnce(setup, '  createUser,\n  setActiveUser,', '  createUser,\n  setUserAvatar,\n  setActiveUser,', 'avatar import');
setup = replaceOnce(setup, "  const [names, setNames] = useState(Array(MAX_ACCOUNTS).fill(''));", "  const [names, setNames] = useState(Array(MAX_ACCOUNTS).fill(''));\n  const [firstUserPhoto, setFirstUserPhoto] = useState('');", 'photo state');
const photoHandler = [
'  const handleFirstUserPhoto = event => {',
'    const file = event.target.files && event.target.files[0]; if (!file) return;',
'    const url = URL.createObjectURL(file); const image = new Image();',
'    image.onload = () => {',
'      const canvas = document.createElement("canvas"); canvas.width = 96; canvas.height = 96;',
'      const scale = Math.max(96 / image.width, 96 / image.height);',
'      const cw = 96 / scale; const ch = 96 / scale;',
'      canvas.getContext("2d").drawImage(image, (image.width-cw)/2, (image.height-ch)/2, cw, ch, 0, 0, 96, 96);',
'      const data = canvas.toDataURL("image/jpeg", 0.78);',
'      if (data.length <= 120 * 1024) setFirstUserPhoto(data); else setError("This photo is too large. Choose another image.");',
'      URL.revokeObjectURL(url);',
'    };',
'    image.onerror = () => { URL.revokeObjectURL(url); setError("Could not open that photo."); }; image.src = url;',
'  };'
].join('\n');
setup = replaceOnce(setup, '  const setName = (i, value) => {', photoHandler + '\n\n  const setName = (i, value) => {', 'photo upload handler');
setup = replaceOnce(setup, '    entered.forEach(name => createUser(name));', '    entered.forEach((name, index) => { const created = createUser(name); if (created.ok && index === 0 && firstUserPhoto) setUserAvatar(name, firstUserPhoto); });', 'save photo');
setup = replaceOnce(setup, '              ))}\n            </div>\n            {error && <p className="oobe__error">{error}</p>}', '              ))}\n            </div>\n            <label className="oobe__user-row" style={{marginTop:10}}><span>Photo (optional, first user):</span><input type="file" accept="image/*" onChange={handleFirstUserPhoto}/></label>\n            {firstUserPhoto && <p className="oobe__note">Your account photo is ready.</p>}\n            {error && <p className="oobe__error">{error}</p>}', 'photo picker');
fs.writeFileSync(setupPath, setup);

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
console.log('Patched webXP with a live Nexus One POST and personal account photo setup.');
