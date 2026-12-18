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
'  useEffect(() => { const timer = setInterval(() => setFrame(v => { if (v >= 68) { clearInterval(timer); return 68; } return v + 1; }), 210); return () => clearInterval(timer); }, []);',
'  useEffect(() => { if (frame >= 68) { const t = setTimeout(onComplete, 650); return () => clearTimeout(t); } }, [frame, onComplete]);',
'  const lines = [[3, "Qualcomm QSD8250 CPU detected .......... OK"], [5, "Memory test 512 MB ..................... OK"], [9, "System Plug and Play ROM Extension"], [13, "Detecting flash storage ................. OK"], [17, "Checking display 480 x 800 .............. OK"], [21, "Touch input controller .................. OK"], [25, "Apple iPhone detected ................... unusual"], [29, "Multi-touch compatibility ............... enabled"], [33, "Apple hardware / Windows software? ...... why not"], [37, "Verifying system configuration .......... OK"], [42, "No physical keyboard detected ........... expected"], [47, "Preparing Windows XP boot loader"], [53, "Compatibility check: iPhone ............. passed"], [60, "Starting Windows XP..."]];',
'  const shown = lines.filter(([at]) => frame >= at);',
'  return <div style={{position:"fixed",inset:0,zIndex:10000,background:"#000",display:"grid",placeItems:"center",overflow:"hidden"}}><div style={{position:"relative",width:"min(100vw,60vh)",aspectRatio:"3 / 5",background:"#000",color:"#ddd",fontFamily:"Courier New,monospace",fontSize:"clamp(6px,1.7vw,8px)",fontWeight:700,lineHeight:1.35}}>',
'    <svg viewBox="0 0 170 78" style={{position:"absolute",top:"2%",left:"50%",transform:"translateX(-50%)",width:"74%",height:"20%"}} aria-label="Energy Star"><path d="M8 51 A67 67 0 0 1 137 19" fill="none" stroke="#f1ed00" strokeWidth="2.2"/><path d="M137 7 L143 26 L164 27 L147 39 L153 59 L137 47 L120 59 L126 39 L110 27 L131 26 Z" fill="none" stroke="#f1ed00" strokeWidth="2"/><text x="17" y="51" fill="#f1ed00" fontSize="24" fontStyle="italic" fontFamily="cursive">Energy</text><path d="M12 58 H163" stroke="#00e000" strokeWidth="1.5"/><text x="13" y="68" fill="#00e000" fontSize="8" fontFamily="Arial">EPA POLLUTION PREVENTER</text></svg>',
'    <div style={{position:"absolute",top:"25%",left:"4%",right:"3%",whiteSpace:"pre-wrap"}}><div style={{color:"#fff"}}>● Google Nexus One, An Energy Star Ally.</div><div>Copyright (C) 1998-2010, Google Inc.</div><div style={{marginTop:7}}>{shown.map(([at,msg]) => <div key={at}>{msg}</div>)}</div></div>',
'    {frame >= 10 && <div style={{position:"absolute",left:"4%",right:"3%",bottom:"5%",whiteSpace:"pre-wrap"}}>POST sequence complete...<br/>Pressing virtual power key...<br/><span style={{color:"#9f9"}}>Boot target: Microsoft Windows XP</span></div>}',
'    <span style={{position:"absolute",left:"4%",bottom:"2%",width:5,height:7,background:"#ddd"}}/>',
'  </div></div>;',
'}'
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
