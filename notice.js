(()=>{
"use strict";
const ICONS={alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',maintenance:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'};
const safeUrl=u=>{try{const x=new URL(u,location.href);return["http:","https:","tel:","mailto:"].includes(x.protocol)?x.href:""}catch(e){return""}};
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* Shows the notification pop-up. Used by the website and by the admin preview. */
window.FN_showNotice=(n,o={})=>{
const prev=document.activeElement,type=ICONS[n.type]?n.type:"info";
const m=mk("div","nm");m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-labelledby","nm-t");
const b=mk("div","nm-box "+type),x=mk("button","nm-x","\u00d7");x.type="button";x.setAttribute("aria-label","Close notification");
const ic=mk("div","nm-ic");ic.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICONS[type]+'</svg>';
const h=mk("h2","",n.title||"Notice");h.id="nm-t";
const act=mk("div","nm-act"),link=safeUrl(n.buttonUrl);
if(n.buttonText&&link){const a=mk("a","btn y",n.buttonText);a.href=link;if(/^https?:/.test(link)&&new URL(link).origin!==location.origin){a.target="_blank";a.rel="noopener"}act.append(a)}
const ok=mk("button","btn g","Got it");ok.type="button";act.append(ok);
b.append(x,ic,h,mk("p","",n.message||""),act);m.append(b);document.body.append(m);document.body.classList.add("nm-lock");
const kd=e=>{if(e.key==="Escape")close()};
function close(){m.remove();document.body.classList.remove("nm-lock");document.removeEventListener("keydown",kd);if(prev&&prev.focus)prev.focus();if(o.onClose)o.onClose()}
x.onclick=ok.onclick=close;m.addEventListener("click",e=>{if(e.target===m)close()});document.addEventListener("keydown",kd);x.focus();return close};
})();
