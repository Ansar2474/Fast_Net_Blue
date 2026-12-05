(()=>{
"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.documentElement;
const WA="923390341039",P=[[4,1200],[6,1500],[9,2000],[12,2500],[18,3500],[25,4500],[35,6500]],fmt=n=>"Rs. "+n.toLocaleString("en-US");
const SP=!!$(".vw");
R.classList.add("js");
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
/* theme */
$("#th").onclick=()=>{const d=R.dataset.theme?R.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;R.dataset.theme=d?"light":"dark";store.set("fn_theme",R.dataset.theme)};
/* menu */
const nav=$("header nav"),mn=$("#mn");
const setMenu=o=>{nav.classList.toggle("open",o);mn.setAttribute("aria-expanded",String(o));mn.setAttribute("aria-label",o?"Close menu":"Open menu")};
mn.onclick=()=>setMenu(!nav.classList.contains("open"));
nav.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("click",e=>{if(nav.classList.contains("open")&&!nav.contains(e.target)&&!mn.contains(e.target))setMenu(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"){setMenu(false);bp.hidden=true}});
/* notices: pop-up + bell. The text comes from notice.json, which you edit in admin.html */
const NOTICES=[];
const bl=$("#bl"),bd=$("#bd"),bp=$("#bp");
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const seenIds=()=>store.get("fn_seen")||[];
const markSeen=()=>{store.set("fn_seen",NOTICES.map(x=>x.id));bd.hidden=true;bl.classList.remove("ring")};
const renderBell=()=>{bp.replaceChildren(mk("h4","","Network notices"));
if(!NOTICES.length)bp.append(mk("p","nt","No notices right now. Everything is running normally."));
NOTICES.forEach(x=>{const d=mk("div","nt "+x.type);d.append(mk("b","",x.title),mk("p","",x.text),mk("small","",x.date));bp.append(d)});
const n=NOTICES.filter(x=>!seenIds().includes(x.id)).length;bd.hidden=!n;bd.textContent=n;bl.classList.toggle("ring",n>0)};
renderBell();
bl.onclick=e=>{e.stopPropagation();bp.hidden=!bp.hidden;bl.setAttribute("aria-expanded",String(!bp.hidden));if(!bp.hidden)markSeen()};
document.addEventListener("click",e=>{if(!bp.hidden&&!bp.contains(e.target)){bp.hidden=true;bl.setAttribute("aria-expanded","false")}});
(async()=>{let n=null;
if(/demo-notice/.test(location.search+location.hash))n={active:true,id:"demo",type:"maintenance",title:"Scheduled maintenance tonight",message:"Internet may be slow between 2 AM and 4 AM while we upgrade our network. Sorry for the trouble.",buttonText:"Call support",buttonUrl:"tel:+923000341039",updated:new Date().toISOString()};
else try{const r=await fetch("notice.json?t="+Math.floor(Date.now()/60000),{cache:"no-store"});if(r.ok)n=await r.json()}catch(e){}
if(!n||!n.active||!(n.title||n.message)||(n.expires&&new Date(n.expires)<new Date()))return;
NOTICES.unshift({id:String(n.id||"n"),type:["alert","maintenance","info"].includes(n.type)?n.type:"info",title:n.title||"Notice",text:n.message||"",date:new Date(n.updated||Date.now()).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})});
renderBell();
const k="fn_pop_"+n.id;let done=false;try{done=sessionStorage.getItem(k)==="1"}catch(e){}
if((!done||n.id==="demo")&&window.FN_showNotice){try{sessionStorage.setItem(k,"1")}catch(e){}window.FN_showNotice(n,{onClose:markSeen})}})();
/* social placeholders */
$$("[data-soc]").forEach(a=>a.addEventListener("click",e=>{if(a.getAttribute("href")==="#")e.preventDefault()}));
/* scroll progress */
const sb=$("#sp");let tk=0;
addEventListener("scroll",()=>{if(!tk){tk=1;requestAnimationFrame(()=>{const h=R.scrollHeight-innerHeight;sb.style.width=(h>0?scrollY/h*100:0)+"%";tk=0})}},{passive:true});
/* reveal on scroll, ring fill, pause hero when off-screen */
const pk=$("#pk");
if("IntersectionObserver" in window){
const io=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.12});
$$(".head,.find,.band,.rules>div,.fee,form,.cols>div,.qf,.ih,details,.doc h3,.stp li").forEach((el,i)=>{el.classList.add("rv");el.style.setProperty("--d",i%4);io.observe(el)});
if(pk)new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){pk.classList.add("in");o.disconnect()}}),{threshold:.2}).observe(pk);
const hero=$(".hero"),hs=$(".hero svg.sc");
if(hero)new IntersectionObserver(([e])=>{hero.classList.toggle("off",!e.isIntersecting);if(hs&&hs.pauseAnimations)e.isIntersecting?hs.unpauseAnimations():hs.pauseAnimations()}).observe(hero);
}else if(pk)pk.classList.add("in");
/* package finder */
if(pk){const rg=$("#rg"),ro=$("#ro");
const find=()=>{const d=+rg.value,m=d<=2?4:d<=4?6:d<=6?9:d<=9?12:d<=14?18:d<=20?25:35;ro.textContent=d+(d>1?" devices":" device")+": try "+m+" Mbps Plus";$$(".pc[data-m]",pk).forEach(r=>r.classList.toggle("rec",+r.dataset.m===m))};
rg.oninput=find;find()}
/* application form */
const sel=$("#pkg");
if(sel){const sw=$("#sw"),fhE=$("#fh"),af=$("#af"),ok=$("#ok");
sel.innerHTML=P.map(([m,p])=>`<option value="${m}"${m===6?" selected":""}>${m} Mbps Plus (${fmt(p)} per month)</option>`).join("");
const q=new URLSearchParams(location.search).get("plan");if(q&&P.some(x=>x[0]==q))sel.value=q;
const fh=()=>{const m=+sel.value,p=P.find(x=>x[0]===m)[1];
fhE.textContent=sw.checked?"Free installation and first month of 6 Mbps because you are switching. Use your existing router or buy a new one.":"New connection fee: Rs. 5,000, including your first month of 6 Mbps."+(m>6?" For "+m+" Mbps in your first month you also pay "+fmt(p/2)+" (half the monthly price).":"")};
sel.onchange=sw.onchange=fh;fh();
af.onsubmit=e=>{e.preventDefault();const f=new FormData(af);
const msg="Hello FASTNET! I would like to apply for a new connection.\nName: "+f.get("n")+"\nContact: "+f.get("c")+"\nPackage: "+f.get("p")+" Mbps Plus\nArea: "+f.get("a")+"\nSwitching from another provider: "+(f.get("s")?"Yes":"No");
const u="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);
$("a",ok).href=u;ok.hidden=false;window.open(u,"_blank","noopener")}}
document.addEventListener("click",e=>{const a=e.target.closest("[data-p]");if(a&&sel){sel.value=a.dataset.p;sel.dispatchEvent(new Event("change"));if(!SP){e.preventDefault();$("#apply").scrollIntoView({behavior:"smooth"})}}});
/* Till ID copy */
const cp=$("#cp");
if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText("984612909");cp.textContent="Copied"}catch(e){cp.textContent="Till ID: 984612909"}setTimeout(()=>cp.textContent="Copy Till ID",2000)};
/* payment swipe dots */
const sl=$("#sl");
if(sl){const dts=$$("#dt button"),w=()=>sl.children[0].offsetWidth+14;
sl.addEventListener("scroll",()=>{const i=Math.round(sl.scrollLeft/w());dts.forEach((d,k)=>d.classList.toggle("on",k===i))},{passive:true});
dts.forEach((d,k)=>d.onclick=()=>sl.scrollTo({left:k*w(),behavior:"smooth"}))}
/* speed test (hero card). Uses Cloudflare's public speed test servers. */
const stc=$("#stc");
if(stc){
const CF="https://speed.cloudflare.com/",CFG=Object.assign({dl:7000,ul:6000,warm:1000,streams:4},window.FN_ST||{});
const g=id=>document.getElementById(id),ring=g("st-ring"),ring2=g("st-ring2"),num=g("st-num"),lbl=g("st-lbl"),msg=g("st-msg"),go=g("st-go"),res=g("st-res"),chip=g("st-chip"),gt=$("span",go);
const TK=[0,5,10,25,50,100,250,500],C=345.6;
const frac=v=>{v=Math.max(0,Math.min(v,500));let i=0;while(i<TK.length-2&&v>TK[i+1])i++;return (i+(v-TK[i])/(TK[i+1]-TK[i]))/7};
const show=(v,l)=>{const o=C*(1-frac(v));ring.style.strokeDashoffset=o;ring2.style.strokeDashoffset=o;num.textContent=v>=100?String(Math.round(v)):v.toFixed(1);if(l)lbl.textContent=l};
const chipSet=(t,c)=>{chip.textContent=t;chip.className="sx-chip "+(c||"")};
const verdict=d=>d<3?["Slow","Fine for browsing and WhatsApp."]:d<10?["Basic","Good for HD video on one screen."]:d<25?["Good","Good for HD video and video calls."]:d<60?["Fast","Great for 4K video and many devices."]:["Very fast","Great for heavy use and large families."];
async function ping(){const t=[];for(let i=0;i<7;i++){const s=performance.now();const r=await fetch(CF+"__down?bytes=0&r="+Math.random());if(!r.ok)throw new Error("ping");t.push(performance.now()-s)}t.shift();t.sort((a,b)=>a-b);return t[t.length>>1]}
async function down(on){
const ac=new AbortController(),t0=performance.now();let bytes=0,mark=null;
const tick=()=>{const n=performance.now()-t0;if(mark===null&&n>=CFG.warm)mark={t:n,b:bytes}};
const worker=async()=>{while(performance.now()-t0<CFG.dl){try{const r=await fetch(CF+"__down?bytes=25000000&r="+Math.random(),{signal:ac.signal});if(!r.ok)throw new Error("down");
if(!r.body){bytes+=(await r.arrayBuffer()).byteLength;tick();continue}
const rd=r.body.getReader();for(;;){const x=await rd.read();if(x.done)break;bytes+=x.value.length;tick();if(performance.now()-t0>=CFG.dl){ac.abort();return}}}catch(e){if(ac.signal.aborted)return;throw e}}};
const timer=setInterval(()=>{const n=performance.now()-t0;if(mark&&n>mark.t)on((bytes-mark.b)*8/((n-mark.t)/1000)/1e6)},250);
try{await Promise.all(Array.from({length:CFG.streams},worker))}finally{clearInterval(timer);ac.abort()}
const end=performance.now()-t0;return mark&&end>mark.t?(bytes-mark.b)*8/((end-mark.t)/1000)/1e6:bytes*8/(end/1000)/1e6}
async function up(on){
const buf=new Uint8Array(1500000),c=window.crypto;for(let o=0;o<buf.length;o+=65536){const p=buf.subarray(o,Math.min(o+65536,buf.length));if(c&&c.getRandomValues)c.getRandomValues(p);else for(let k=0;k<p.length;k++)p[k]=Math.random()*256}
const t0=performance.now();let sent=0;
const worker=async()=>{while(performance.now()-t0<CFG.ul){const r=await fetch(CF+"__up",{method:"POST",body:new Blob([buf])});if(!r.ok)throw new Error("up");sent+=buf.length;on(sent*8/((performance.now()-t0)/1000)/1e6)}};
await Promise.all(Array.from({length:3},worker));return sent*8/((performance.now()-t0)/1000)/1e6}
let running=false;
go.onclick=async()=>{if(running)return;running=true;go.disabled=true;go.classList.add("busy");gt.textContent="Testing...";res.hidden=true;msg.textContent="";["st-ping","st-dl","st-ul"].forEach(i=>g(i).textContent="-");
try{chipSet("Ping...","run");show(0,"Ping");const pg=await ping();g("st-ping").textContent=Math.round(pg);
chipSet("Download...","run");show(0,"Download");const dl=await down(v=>show(v,"Download"));g("st-dl").textContent=dl.toFixed(1);show(dl,"Download");
chipSet("Upload...","run");show(0,"Upload");const ul=await up(v=>show(v,"Upload"));g("st-ul").textContent=ul.toFixed(1);
chipSet("Done","ok");show(dl,"Mbps download");const v=verdict(dl);g("st-vd").textContent=v[0]+": "+v[1];res.hidden=false}
catch(e){chipSet("Ready");msg.innerHTML='We could not run the test here. <a href="https://fast.com" target="_blank" rel="noopener nofollow">Open fast.com</a> instead.';show(0,"Mbps")}
finally{running=false;go.disabled=false;go.classList.remove("busy");gt.textContent="Test again"}};
/* start-up sweep when the card first scrolls into view */
const sweep=()=>{const t="stroke-dashoffset .9s cubic-bezier(.4,0,.2,1)";ring.style.transition=ring2.style.transition=t;show(500);setTimeout(()=>{show(0);setTimeout(()=>{ring.style.transition=ring2.style.transition=""},950)},1000)};
if("IntersectionObserver" in window){const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();sweep()}},{threshold:.4});o.observe(stc)}else sweep();
}
/* coverage form */
const cvf=$("#cvf");
if(cvf)cvf.onsubmit=e=>{e.preventDefault();const f=new FormData(cvf);const m="Hello FASTNET! Is your internet available in my area?\nName: "+f.get("n")+"\nContact: "+f.get("c")+"\nArea: "+f.get("a")+"\nConnection for: "+f.get("t");const u="https://wa.me/"+WA+"?text="+encodeURIComponent(m);const o=$("#cvok");$("a",o).href=u;o.hidden=false;window.open(u,"_blank","noopener")};
/* hero background: slowly drifting network with signal pulses */
const cv=$("canvas.net");
if(cv&&cv.getContext){
const x=cv.getContext("2d"),hero=cv.parentElement,RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
let W=0,H=0,N=[],P=[],rgb="39,213,255",last=0,fc=0;
const col=()=>{const c=getComputedStyle(R).getPropertyValue("--cyan").trim(),m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c);rgb=m?[1,2,3].map(i=>parseInt(m[i],16)).join(","):"39,213,255"};
const init=()=>{const r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;if(!W||!H)return;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);N=Array.from({length:Math.min(46,Math.round(W*H/20000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}));P=[];col()};
const draw=()=>{x.clearRect(0,0,W,H);const L=135;
for(const a of N){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<L){x.strokeStyle="rgba("+rgb+","+(.42*(1-d/L)).toFixed(3)+")";x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();if(d<L*.8&&P.length<12&&Math.random()<.003)P.push({a,b,t:0})}}
x.fillStyle="rgba("+rgb+",.7)";for(const a of N){x.beginPath();x.arc(a.x,a.y,1.8,0,6.2832);x.fill()}
x.fillStyle="#ffd21f";P=P.filter(p=>{p.t+=.022;if(p.t>=1)return false;x.beginPath();x.arc(p.a.x+(p.b.x-p.a.x)*p.t,p.a.y+(p.b.y-p.a.y)*p.t,2.4,0,6.2832);x.fill();return true})};
const loop=t=>{requestAnimationFrame(loop);if(hero.classList.contains("off")||t-last<33)return;last=t;if(++fc%90===0)col();draw()};
init();draw();if(!RM)requestAnimationFrame(loop);
let rt;const re=()=>{clearTimeout(rt);rt=setTimeout(()=>{init();draw()},200)};
if("ResizeObserver" in window)new ResizeObserver(re).observe(hero);else addEventListener("resize",re);
}
/* single-page preview router (not used on the multi-page site) */
if(SP){const VW=["about","pricing","insights","coverage","contact","privacy","terms"];
const route=()=>{const h=location.hash.slice(1),v=VW.includes(h);document.body.classList.toggle("pg",v);$$(".vw").forEach(x=>x.classList.toggle("on",x.id===h));setMenu(false);if(v)scrollTo({top:0,behavior:"instant"});else{const t=h&&document.getElementById(h);if(t)t.scrollIntoView()}};
addEventListener("hashchange",route);route()}
})();
