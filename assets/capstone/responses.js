(function(){
"use strict";
const prefix="math107-capstone-", fields=[...document.querySelectorAll("[data-answer]")], status=document.getElementById("saveStatus"), ids=[...Array.from({length:8},(_,i)=>"q"+(i+1)),"applicationResponse"];
function get(id){const field=document.getElementById(id);if(field)return field.value;try{return localStorage.getItem(prefix+id)||""}catch(e){return ""}}
function msg(text){if(status)status.textContent=text}
for(const f of fields){try{f.value=localStorage.getItem(prefix+f.id)||""}catch(e){msg("Local saving is unavailable. Download your responses before leaving.")}
f.addEventListener("input",()=>{try{localStorage.setItem(prefix+f.id,f.value);msg("Saved in this browser. Download a copy before submitting or changing devices.")}catch(e){msg("Local saving is unavailable. Download your responses before leaving.")}})}
document.getElementById("downloadAnswers")?.addEventListener("click",()=>{const data="MATH 107 — Concluding module\n\n"+ids.map((id,i)=>(i<8?"Lab "+(i+1):"Application")+"\n"+get(id)).join("\n\n"),u=URL.createObjectURL(new Blob([data],{type:"text/plain"})),a=document.createElement("a");a.href=u;a.download="math107-capstone-responses.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)});
window.addEventListener("beforeprint",()=>{for(const f of fields){f.style.height="auto";f.style.height=Math.max(95,f.scrollHeight+8)+"px"}});window.addEventListener("afterprint",()=>{for(const f of fields)f.style.height=""});
})();