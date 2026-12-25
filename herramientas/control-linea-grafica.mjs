// Control de la línea gráfica de Resuelto. Se corre antes de publicar y después de publicar.
//   node herramientas/control-linea-grafica.mjs https://www.resueltoagency.com
//   node herramientas/control-linea-grafica.mjs http://localhost:3100 capturas
//   node herramientas/control-linea-grafica.mjs http://localhost:3100 - 1/3   (solo un tercio; correr 1/3, 2/3 y 3/3 a la vez)
// Abre cada página en computadora y celular y falla (salida 1) si:
//   1. un título no está en Montserrat 700 o más      2. se usa una letra fuera del sistema
//   3. a un título se le cortan las letras            4. la página se desborda a lo ancho
//   5. el fondo no es el de la marca                  6. falta el título principal
//   7. un texto sigue invisible después de recorrer la página
//   8. el título principal entra con una animación que lo tapa (cortina u opacidad 0)
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os"; import { join } from "node:path";
const BASE = (process.argv[2]||"https://www.resueltoagency.com").replace(/\/$/,"");
const SHOTS = process.argv[3]||"-";
const EXTRA = ["/lp/spot-publicitario-ia","/lp/diseno-paginas-web","/casos-de-exito-energia-solar","/cotizar","/empezar","/masterclass","/gracias-cotizacion"];
const mapa = await (await fetch(BASE+"/sitemap.xml")).text();
const todas = [...new Set([...mapa.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname).concat(EXTRA))];
if (todas.length<20) { console.error("El mapa del sitio trae muy pocas páginas:",todas.length); process.exit(2); }
const [parte,partes] = (process.argv[4]||"1/1").split("/").map(Number);
if (!(partes>=1&&parte>=1&&parte<=partes)) { console.error("La parte se escribe como 1/3"); process.exit(2); }
const rutas = todas.filter((_,i)=>i%partes===parte-1);
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const perfil = mkdtempSync(join(tmpdir(),"ctrl-"));
const puerto = 9300 + parte*500 + Math.floor(Math.random()*500);
const nav = spawn(EDGE,["--headless=new","--disable-gpu","--hide-scrollbars","--no-first-run",`--remote-debugging-port=${puerto}`,`--user-data-dir=${perfil}`,"about:blank"],{stdio:"ignore"});
const espera = ms=>new Promise(r=>setTimeout(r,ms));
let v; for(let i=0;i<40&&!v;i++){ await espera(250); try{ v=await (await fetch(`http://127.0.0.1:${puerto}/json/version`)).json(); }catch{} }
const ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
let id=0; const pend=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id&&pend.has(m.id)){const [a,b]=pend.get(m.id);pend.delete(m.id); m.error?b(new Error(m.error.message)):a(m.result);} };
const cmd=(method,params={},sessionId)=>new Promise((a,b)=>{const n=++id;pend.set(n,[a,b]);ws.send(JSON.stringify({id:n,method,params,sessionId}));});
const MEDIR = `(async()=>{
  for(let y=0;y<document.body.scrollHeight;y+=innerHeight*.8){scrollTo(0,y);await new Promise(r=>setTimeout(r,45));}
  await new Promise(r=>setTimeout(r,1300)); scrollTo(0,0); await document.fonts.ready; await new Promise(r=>setTimeout(r,250));
  const vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>2&&r.height>2&&c.visibility!=='hidden'&&c.display!=='none'};
  const fam=e=>getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g,'').trim();
  const tit=[...document.querySelectorAll('h1,h2,h3')].filter(vis).map(e=>{const c=getComputedStyle(e);return {t:e.tagName,txt:e.innerText.replace(/\\s+/g,' ').slice(0,70),f:fam(e),w:c.fontWeight,s:Math.round(parseFloat(c.fontSize)),ls:(parseFloat(c.letterSpacing)/parseFloat(c.fontSize)||0).toFixed(3)}});
  const fams={}; const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(tw.nextNode()){const n=tw.currentNode,p=n.parentElement;if(!p||!n.data.trim()||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName)||!vis(p))continue;const f=fam(p);(fams[f]??={n:0,ej:n.data.trim().slice(0,40)}).n+=n.data.trim().length;}
  // Letras cortadas: caja con overflow hidden mas baja que lo que ocupa la letra
  const cv=document.createElement('canvas').getContext('2d'); const cort=[];
  // Texto que se sale por los lados de su botón o tarjeta (24-dic-2026: «Posicionamiento» salía cortado en Servicios)
  for(const b of [...document.querySelectorAll('a,button')].filter(vis)){
    if(!/hidden|clip/.test(getComputedStyle(b).overflowX))continue; const rb=b.getBoundingClientRect();
    for(const e of b.querySelectorAll('*')){
      const n=[...e.childNodes].find(n=>n.nodeType===3&&n.data.trim()); if(!n||!vis(e))continue;
      let k=e,op=1; while(k&&k!==b){op*=+getComputedStyle(k).opacity;k=k.parentElement;} if(op<.1)continue;
      const g=document.createRange(); g.selectNodeContents(n); const r=g.getBoundingClientRect(); const px=Math.round(Math.max(rb.left-r.left,r.right-rb.right));
      if(px>2)cort.push({px,txt:n.data.trim().slice(0,50)});
    }
  }
  for(const h of [...document.querySelectorAll('h1,h2')].filter(vis)){
    for(const e of [h,...h.querySelectorAll('*')]){
      const txt=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.data).join('').trim(); if(!txt||!/[gjpqyç]/.test(txt))continue;
      let caja=e; while(caja&&caja!==h.parentElement){const o=getComputedStyle(caja);if(/hidden|clip/.test(o.overflowY+o.overflow))break;caja=caja.parentElement;}
      if(!caja||caja===h.parentElement)continue;
      let mueve=false; for(let k=e;k&&k!==caja;k=k.parentElement){const t=getComputedStyle(k).transform;if(t!=='none'&&t!=='matrix(1, 0, 0, 1, 0, 0)')mueve=true;} if(mueve)continue;
      const c=getComputedStyle(e);cv.font=c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;const m=cv.measureText(txt);
      const r=document.createRange();r.selectNodeContents(e);const rs=[...r.getClientRects()].pop();if(!rs)continue;
      const base=rs.top+(rs.height-(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent))/2+m.fontBoundingBoxAscent;
      const falta=base+m.actualBoundingBoxDescent-caja.getBoundingClientRect().bottom;
      if(falta>1)cort.push({txt:txt.slice(0,50),px:Math.round(falta)});
    }}
  const b=getComputedStyle(document.body);
  // Título principal tapado al entrar, se mira el primer cuadro de cada animación que lo afecta
  const kf={}; for(const h of document.styleSheets){let rs;try{rs=h.cssRules}catch{continue} for(const r of rs)if(r.type===7)kf[r.name]=r.cssRules[0]?.style;}
  const tapa=[]; for(let e=document.querySelector('h1');e&&e!==document.body;e=e.parentElement)for(const n of getComputedStyle(e).animationName.split(', ')){const k=kf[n];if(k&&(k.opacity==='0'||/100%/.test(k.clipPath)||/1[0-9]0%/.test(k.transform)))tapa.push(n);}
  // Texto que sigue invisible después de recorrer la página (la animación no se disparó)
  const inv=[...document.querySelectorAll('h1,h2,h3,p')].filter(e=>vis(e)&&e.innerText.trim()&&!e.closest('[aria-hidden="true"],[inert],details:not([open])')).filter(e=>{let o=1;for(let k=e;k;k=k.parentElement)o*=+getComputedStyle(k).opacity;return o<.1}).map(e=>e.innerText.trim().slice(0,40));
  return {inv,tapa,titulo:document.title,fondo:b.backgroundColor,texto:b.color,tit,fams,cort,ancho:document.documentElement.scrollWidth>innerWidth+1?document.documentElement.scrollWidth:0,cargadas:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight).filter((x,i,a)=>a.indexOf(x)===i)};
})()`;
const res=[]; if(SHOTS!=="-")mkdirSync(SHOTS,{recursive:true});
async function una(ruta,w,h,tipo){
  const {targetId}=await cmd("Target.createTarget",{url:"about:blank"});
  const {sessionId:s}=await cmd("Target.attachToTarget",{targetId,flatten:true});
  try{
    await cmd("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:tipo==="cel"},s);
    await cmd("Network.enable",{},s);
    await cmd("Network.setBlockedURLs",{urls:["*googletagmanager*","*google-analytics*","*facebook*","*/_vercel/insights*","*.mp4"]},s);
    await cmd("Page.enable",{},s); await cmd("Page.navigate",{url:BASE+ruta},s);
    for(let i=0;i<60;i++){await espera(200);const r=await cmd("Runtime.evaluate",{expression:"document.readyState",returnByValue:true},s);if(r.result.value==="complete")break;}
    await espera(1600);
    const r=await cmd("Runtime.evaluate",{expression:MEDIR,awaitPromise:true,returnByValue:true},s);
    res.push({ruta,tipo,...(r.result.value??{error:r.exceptionDetails?.exception?.description??"sin dato"})});
    if(SHOTS!=="-"){const c=await cmd("Page.captureScreenshot",{format:"jpeg",quality:80},s);writeFileSync(join(SHOTS,(ruta.replace(/[\/?=]/g,"_")||"_")+"-"+tipo+".jpg"),Buffer.from(c.data,"base64"));}
  }catch(e){res.push({ruta,tipo,error:String(e)});}
  await cmd("Target.closeTarget",{targetId}).catch(()=>{});
}
const cola=rutas.flatMap(r=>[[r,1366,768,"pc"],[r,390,844,"cel"]]);
await Promise.all(Array.from({length:5},async()=>{while(cola.length)await una(...cola.shift());}));
res.sort((a,b)=>a.ruta.localeCompare(b.ruta)||a.tipo.localeCompare(b.tipo));
ws.close(); nav.kill(); await espera(400); try{rmSync(perfil,{recursive:true,force:true});}catch{}
const LETRAS=["Montserrat","Inter","Poppins","IBM Plex Mono"]; let mal=0;
for(const r of res){
  const f=[]; if(r.error)f.push("no se pudo medir: "+r.error.slice(0,90));
  else{
    if(!r.tit.some(t=>t.t==="H1"))f.push("sin título principal");
    for(const t of r.tit)if((t.t==="H1"||t.t==="H2")&&(t.f!=="Montserrat"||+t.w<700))f.push(`${t.t} en ${t.f} ${t.w}: «${t.txt.slice(0,40)}»`);
    for(const [k,v] of Object.entries(r.fams))if(!LETRAS.includes(k)&&!/^(Georgia|monospace)$/.test(k))f.push(`letra ajena ${k}: «${v.ej}»`);
    for(const c of r.cort)f.push(`letras cortadas ${c.px}px: «${c.txt}»`);
    for(const t of r.tapa??[])f.push(`el título principal queda tapado al entrar (animación ${t})`);
    for(const t of r.inv??[])f.push(`texto invisible: «${t}»`);
    if(r.ancho)f.push(`se desborda a ${r.ancho}px`);
    if(r.fondo!=="rgb(13, 12, 8)")f.push("fondo "+r.fondo);
  }
  if(f.length){mal++;console.log(`FALLA ${r.ruta} (${r.tipo==="pc"?"computadora":"celular"})`);[...new Set(f)].forEach(x=>console.log("   - "+x));}
}
if(SHOTS!=="-")writeFileSync(join(SHOTS,"medicion.json"),JSON.stringify(res,null,1));
console.log(`${res.length-mal} de ${res.length} vistas cumplen, ${rutas.length} de ${todas.length} páginas en ${BASE}${partes>1?`, parte ${parte}/${partes}`:""}`); process.exit(mal?1:0);
