/* N.U Library Web Adaptive Profiles — additive N.U-owned module.
   Uses canonical preference controls; no second runtime or storage.
   Reading text remains the N.U warm-ivory signature. */
(() => {
 "use strict";
 const ROOT="nu-adaptive-profiles", INK="#f4e9d8";
 const profiles=[
  {label:"Comfortable reading",description:"Larger type, relaxed line spacing and gentle contrast.",v:{mode:"night",surface:"#191714",accent:"#b98a5d",font:125,contrast:115,brightness:100,saturation:90,line:2,focus:false}},
  {label:"High contrast",description:"Deep dark surface, bright warm-ivory text and stronger contrast.",v:{mode:"custom",surface:"#090b10",accent:"#f0c66e",font:125,contrast:150,brightness:105,saturation:70,line:2,focus:false}},
  {label:"Focus reading",description:"Larger type, generous spacing and the existing focus mode.",v:{mode:"night",surface:"#191714",accent:"#b98a5d",font:125,contrast:115,brightness:100,saturation:85,line:2.2,focus:true}}
 ];
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 function set(panel,selector,value){const el=panel.querySelector(selector);if(!el)return false;if(el.type==="checkbox"){el.checked=!!value;el.dispatchEvent(new Event("change",{bubbles:true}));}else{el.value=String(value);el.dispatchEvent(new Event(el.type==="range"?"input":"change",{bubbles:true}));}return true;}
 function mount(){const panel=document.getElementById("nu-panel");if(!panel||document.getElementById(ROOT))return false;
  const section=document.createElement("section");section.id=ROOT;section.className="nu-adaptive-profiles";section.setAttribute("aria-labelledby","nu-adaptive-profiles-title");
  const title=document.createElement("h3");title.id="nu-adaptive-profiles-title";title.textContent="Quick reading profiles";
  const note=document.createElement("p");note.textContent="Choose a starting profile. You can adjust permitted settings afterward. N.U reading text remains warm ivory.";
  const group=document.createElement("div");group.className="nu-adaptive-profiles__actions";group.setAttribute("role","group");group.setAttribute("aria-label","Reading profiles");
  const status=document.createElement("p");status.className="nu-adaptive-profiles__status";status.setAttribute("role","status");status.setAttribute("aria-live","polite");
  for(const profile of profiles){const button=document.createElement("button");button.type="button";button.className="nu-adaptive-profiles__button";button.textContent=profile.label;button.setAttribute("aria-label",profile.label+". "+profile.description);
   button.addEventListener("click",()=>{const v=profile.v;let count=0;const controls=[["#nu-mode",v.mode],["#nu-surface",v.surface],["#nu-accent",v.accent],['[data-pref="font"]',clamp(v.font,75,180)],['[data-pref="contrast"]',clamp(v.contrast,70,160)],['[data-pref="brightness"]',clamp(v.brightness,60,140)],['[data-pref="saturation"]',clamp(v.saturation,0,150)],['[data-pref="line"]',clamp(v.line,1.2,2.6)],["#nu-focus",v.focus]];for(const [selector,value] of controls)if(set(panel,selector,value))count++;document.documentElement.style.setProperty("--nu-ink",INK);status.textContent=count?"Profile applied. N.U text colour remains fixed warm ivory.":"N.U reading controls were not found; no profile was applied.";});
   group.append(button);}
  section.append(title,note,group,status);const close=panel.querySelector("#nu-close");if(close?.nextSibling)panel.insertBefore(section,close.nextSibling);else panel.prepend(section);window.dispatchEvent(new Event("nu:locale-changed"));return true;}
 function start(){if(mount())return;const observer=new MutationObserver(()=>{if(mount())observer.disconnect();});observer.observe(document.documentElement,{childList:true,subtree:true});window.setTimeout(()=>observer.disconnect(),10000);}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();