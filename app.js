(() => {
  const $ = (id) => document.getElementById(id);
  const standby = $("standby"), bios = $("bios"), handoff = $("handoff"), emulatorPanel = $("emulator-panel");
  const biosLines = $("bios-lines"), powerButton = $("power-button"), resetButton = $("reset-button");
  const powerLabel = $("power-label"), statusText = $("status-text"), statusDot = $("status-dot");
  const powerLed = $("power-led"), emulator = $("emulator");
  let timers = [], state = "off";
  const postLines = [
    ["Award Modular BIOS v6.00PG, An Energy Star Ally","ok"],
    ["Copyright (C) 1984-2001, Award Software, Inc.","ok"],["","ok"],
    ["Intel(R) Pentium(R) 4 CPU - 2.40GHz","ok"],["Memory Test : 262144K OK","ok"],["","ok"],
    ["Primary Master  : IDE Hard Disk","ok"],["Primary Slave   : None","ok"],
    ["Secondary Master: ATAPI CD-ROM","ok"],["Secondary Slave : None","ok"],["","ok"],
    ["Detecting IDE drives ...","warn"],["Booting from configured device ...","ok"]
  ];
  function clearTimers(){timers.forEach(clearTimeout);timers=[]}
  function later(fn,ms){timers.push(setTimeout(fn,ms))}
  function setStatus(label,live){statusText.textContent=label;statusDot.classList.toggle("live",!!live);powerLed.classList.toggle("on",!!live)}
  function show(el){el.classList.remove("hidden")} function hide(el){el.classList.add("hidden")}
  function start(){
    if(state!=="off")return;clearTimers();state="starting";powerButton.disabled=true;resetButton.disabled=true;powerLabel.textContent="LIGANDO...";
    hide(standby);show(bios);hide(handoff);hide(emulatorPanel);biosLines.innerHTML="";setStatus("POWER ON · POST",true);
    postLines.forEach((line,i)=>later(()=>{const row=document.createElement("div");row.className=line[1];row.textContent=line[0];biosLines.appendChild(row)},350+i*360));
    later(()=>{state="handoff";hide(bios);show(handoff);setStatus("CARREGANDO EMULADOR",true)},5700);
    later(()=>{hide(handoff);show(emulatorPanel);if(emulator.src==="about:blank")emulator.src="https://marketkernel.github.io/html-virtual-pc/";state="running";powerButton.disabled=false;powerLabel.textContent="DESLIGAR PC";resetButton.disabled=false;setStatus("EMULADOR PRONTO · AGUARDANDO DISCO",true)},8100);
  }
  function shutdown(){clearTimers();state="off";hide(bios);hide(handoff);hide(emulatorPanel);show(standby);powerButton.disabled=false;resetButton.disabled=true;powerLabel.textContent="LIGAR PC";setStatus("DESLIGADO",false)}
  function restart(){if(state==="off")return;shutdown();later(start,450)}
  powerButton.addEventListener("click",()=>state==="off"?start():shutdown());resetButton.addEventListener("click",restart);window.addEventListener("pagehide",clearTimers);
})();