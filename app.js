(() => {
 const $ = id => document.getElementById(id);
 const screens = ["power-screen","bios-screen","xp-boot-screen","welcome-screen","desktop-screen"];
 let timers = [], clockTimer = null, zIndex = 10;
 const windows = $("window-layer");
 function later(fn,ms){timers.push(setTimeout(fn,ms))}
 function clearTimers(){timers.forEach(clearTimeout);timers=[]}
 function showScreen(id){screens.forEach(s=>$(s).classList.toggle("hidden",s!==id))}
 function powerOn(){clearTimers();showScreen("bios-screen");later(()=>showScreen("xp-boot-screen"),3900);later(()=>showScreen("welcome-screen"),8500)}
 function login(){showScreen("desktop-screen");startClock()}
 function startClock(){updateClock();if(clockTimer)clearInterval(clockTimer);clockTimer=setInterval(updateClock,1000)}
 function updateClock(){const d=new Date();$("clock").textContent=d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})}
 function shutDown(){clearTimers();if(clockTimer)clearInterval(clockTimer);closeAll();$("start-menu").classList.add("hidden");showScreen("power-screen")}
 function toggleStart(){$("start-menu").classList.toggle("hidden")}
 function closeAll(){windows.innerHTML="";$("taskbar-windows").innerHTML=""}
 const templates={
 computer:{title:"Meu computador",html:'<div class="window-toolbar">Arquivo　 Editar　 Exibir　 Favoritos　 Ferramentas</div><div class="window-content computer-content"><div class="drive-card"><span class="drive-icon">💽</span><div><div class="drive-label">Disco local (C:)</div><div class="drive-sub">Disco rígido</div></div></div><div class="drive-card"><span class="drive-icon">💿</span><div><div class="drive-label">Unidade de CD (D:)</div><div class="drive-sub">CD-ROM</div></div></div><div class="drive-card"><span class="drive-icon">🖨️</span><div><div class="drive-label">Painel de controle</div><div class="drive-sub">Configurações</div></div></div><div class="drive-card"><span class="drive-icon">🌐</span><div><div class="drive-label">Meus locais de rede</div><div class="drive-sub">Rede local</div></div></div></div>'},
 recycle:{title:"Lixeira",html:'<div class="window-toolbar">Arquivo　 Editar　 Exibir　 Favoritos</div><div class="window-content recycle-empty"><div class="recycle-big">♲</div><p>A Lixeira está vazia.</p></div>'},
 documents:{title:"Meus documentos",html:'<div class="window-toolbar">Arquivo　 Editar　 Exibir</div><div class="window-content document-list"><div>📁　 Minhas imagens</div><div>📁　 Minhas músicas</div><div>📁　 Meus vídeos</div><div>📄　 Documentos compartilhados</div></div>'},
 internet:{title:"Internet Explorer",html:'<div class="window-toolbar">←　→　⟳　⌂　 <span style="color:#555">Endereço</span>　<input aria-label="Endereço" value="http://www.microsoft.com" style="min-width:0;flex:1"></div><div class="window-content" style="text-align:center;padding:32px 12px"><div style="font:bold 28px Arial;color:#1764a6">Internet Explorer</div><p>Você está navegando em uma simulação offline.</p><p style="color:#666">Esta janela representa o Internet Explorer do Windows XP.</p></div>'},
 paint:{title:"Paint",html:'<div class="window-toolbar">Arquivo　 Editar　 Exibir　 Imagem　 Cores　 Ajuda</div><div class="window-content paint-content"><div class="paint-tools"><button data-tool="pen">Lápis</button><button data-tool="eraser">Borracha</button><button data-tool="clear">Limpar</button><input id="paint-color" type="color" value="#111111" aria-label="Cor do pincel"></div><div class="paint-canvas-wrap"><canvas id="paint-canvas" class="paint-canvas"></canvas></div></div>'}
 };
 function openWindow(name){
  $("start-menu").classList.add("hidden");
  const existing=windows.querySelector('[data-window="'+name+'"]');
  if(existing){existing.style.zIndex=++zIndex;return}
  const t=templates[name];if(!t)return;
  const win=document.createElement("section");win.className="xp-window";win.dataset.window=name;win.style.zIndex=++zIndex;
  win.innerHTML='<div class="window-titlebar"><span class="window-title"><span>🗔</span>'+t.title+'</span><button class="window-close" aria-label="Fechar">×</button></div>'+t.html;
  windows.appendChild(win);
  win.querySelector(".window-close").addEventListener("click",()=>{win.remove();const task=$("task-"+name);if(task)task.remove()});
  win.addEventListener("pointerdown",()=>win.style.zIndex=++zIndex);
  const task=document.createElement("button");task.className="taskbar-window active";task.id="task-"+name;task.textContent=t.title;task.addEventListener("click",()=>win.style.zIndex=++zIndex);$("taskbar-windows").appendChild(task);
  if(name==="paint")initPaint();
 }
 function initPaint(){
  const canvas=$("paint-canvas");if(!canvas)return;const r=canvas.getBoundingClientRect(),scale=window.devicePixelRatio||1;canvas.width=Math.max(1,Math.round(r.width*scale));canvas.height=Math.max(1,Math.round(r.height*scale));const ctx=canvas.getContext("2d");ctx.scale(scale,scale);ctx.fillStyle="#fff";ctx.fillRect(0,0,r.width,r.height);let drawing=false,tool="pen",last=null;
  const point=e=>{const b=canvas.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};
  canvas.onpointerdown=e=>{drawing=true;last=point(e);canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{if(!drawing)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.lineWidth=tool==="eraser"?16:2;ctx.lineCap="round";ctx.strokeStyle=tool==="eraser"?"#fff":$("paint-color").value;ctx.stroke();last=p};
  canvas.onpointerup=()=>drawing=false;canvas.onpointercancel=()=>drawing=false;
  winTools();
  function winTools(){document.querySelectorAll(".paint-tools button").forEach(b=>b.onclick=()=>{tool=b.dataset.tool;if(tool==="clear"){ctx.fillStyle="#fff";ctx.fillRect(0,0,r.width,r.height)}})}
 }
 $("power-button").addEventListener("click",powerOn);$("login-button").addEventListener("click",login);$("start-button").addEventListener("click",toggleStart);$("shutdown-button").addEventListener("click",shutDown);
 $("logoff-button").addEventListener("click",()=>{closeAll();showScreen("welcome-screen");$("start-menu").classList.add("hidden")});
 document.addEventListener("click",e=>{const open=e.target.closest("[data-open]");if(open)openWindow(open.dataset.open);if(!e.target.closest(".start-menu")&&!e.target.closest("#start-button"))$("start-menu").classList.add("hidden")});
 document.querySelectorAll(".desktop-icon").forEach(icon=>{icon.addEventListener("click",()=>{document.querySelectorAll(".desktop-icon").forEach(i=>i.classList.remove("selected"));icon.classList.add("selected")});icon.addEventListener("dblclick",()=>openWindow(icon.dataset.open))});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")$("start-menu").classList.add("hidden")});
})();