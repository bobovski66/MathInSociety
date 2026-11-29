/* Presentation only. Does not read or write saved answers, grades, or assessment state. */
(function(){
"use strict";
if(typeof document==="undefined"||window.__math107ResponseLayout)return;
window.__math107ResponseLayout=true;
function init(){
  if(window.CSS&&CSS.supports("field-sizing","content"))return;
  const fields=[...document.querySelectorAll("main textarea[data-save],main textarea[data-answer],main .question textarea")];
  if(!fields.length)return;
  function fit(f){if(!f.getClientRects().length)return;f.style.height="auto";const border=f.offsetHeight-f.clientHeight;f.style.height=Math.ceil(f.scrollHeight+border)+"px";f.style.overflowY="hidden"}
  function fitAll(){fields.forEach(fit)}
  for(const f of fields)f.addEventListener("input",()=>fit(f));
  window.addEventListener("resize",fitAll);
  window.addEventListener("pageshow",fitAll);
  window.addEventListener("afterprint",fitAll);
  requestAnimationFrame(fitAll);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
