/* Feliz Navidad, Gloria — lógica del sitio (pantalla de carga, regalos, juego y tarjetas) */
/* Cada visita empieza de cero: borra récords y estados guardados */
try{Object.keys(localStorage).filter(x=>x.startsWith("rg-")).forEach(x=>localStorage.removeItem(x))}catch(e){}
addEventListener("pageshow",e=>{if(e.persisted)location.reload()});

const $=id=>document.getElementById(id);
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const NEON=["#ff2a6d","#00f0ff","#fcee09","#39ff88","#b26bff"];
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const toast=(t,ms=3200)=>{const el=$("toast");el.textContent=t;el.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove("on"),ms)};

/* ---------- NIEVE + CONFETI ---------- */
const sc=$("snow"),sx=sc.getContext("2d"),fc=$("fx"),fxx=fc.getContext("2d");let flakes=[],storm=0,parts=[];
function size(){for(const c of [sc,fc]){c.width=innerWidth;c.height=innerHeight}}
size();addEventListener("resize",size);
for(let i=0;i<140;i++)flakes.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.6+Math.random()*2.2,v:.3+Math.random()*1.1,w:Math.random()*6});
function confetti(x,y,n=80,cols=NEON){if(RM)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=3+Math.random()*9;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5,s:4+Math.random()*6,c:cols[i%cols.length],r:Math.random()*6,l:1})}}
function sparkle(x,y){if(RM)return;parts.push({x,y,vx:(Math.random()-.5)*1.2,vy:-.4-Math.random(),s:2+Math.random()*3,c:NEON[Math.floor(Math.random()*5)],r:0,l:.8,sp:1})}
function frame(){sx.clearRect(0,0,sc.width,sc.height);const k=storm>0?4:1;sx.fillStyle="rgba(255,255,255,.85)";
 const n=storm>0?flakes.length:Math.min(flakes.length,90);
 for(let i=0;i<n;i++){const f=flakes[i];f.y+=f.v*k;f.x+=Math.sin((f.y+f.w*40)/50)*.5*k+(storm>0?2.5:0);if(f.y>sc.height){f.y=-4;f.x=Math.random()*sc.width}if(f.x>sc.width)f.x=0;sx.fillRect(f.x,f.y,f.r*(storm>0?1.4:1),f.r*(storm>0?1.4:1))}
 if(storm>0)storm--;
 fxx.clearRect(0,0,fc.width,fc.height);parts=parts.filter(p=>p.l>0);
 for(const p of parts){p.vy+=p.sp?0:.3;p.x+=p.vx;p.y+=p.vy;p.r+=.15;p.l-=p.sp?.02:.012;fxx.globalAlpha=Math.max(0,p.l);fxx.fillStyle=p.c;if(p.sp){fxx.fillRect(p.x,p.y,p.s,p.s)}else{fxx.save();fxx.translate(p.x,p.y);fxx.rotate(p.r);fxx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);fxx.restore()}}
 fxx.globalAlpha=1;requestAnimationFrame(frame)}
if(!RM)requestAnimationFrame(frame);
let lastSp=0;addEventListener("pointermove",e=>{const t=performance.now();if(t-lastSp>40&&e.pointerType==="mouse"){lastSp=t;sparkle(e.clientX,e.clientY)}});

/* ---------- EFECTOS DE SONIDO ---------- */
let AC=null;
const ac=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){AC=null}return AC};
function tone(f,t,d,type="square",vol=.06){if(typeof SFXON!=="undefined"&&!SFXON)return;const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+t+d);o.connect(g).connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+d+.02)}
/* Fondo ambiental navideño: acordes largos y suaves, sin melodía; campanita ocasional */
let music=false,mTimer=0,BUS=null,chordI=0;
function bus(){const a=ac();if(!a)return null;if(BUS)return BUS;const g=a.createGain(),lp=a.createBiquadFilter(),dl=a.createDelay(1),fb=a.createGain();lp.type="lowpass";lp.frequency.value=1100;dl.delayTime.value=.42;fb.gain.value=.3;g.gain.value=0;g.connect(lp).connect(a.destination);lp.connect(dl);dl.connect(fb).connect(dl);dl.connect(a.destination);return BUS=g}
function pad(f,T,d,v,type="sine"){const a=ac(),b=bus();if(!a||!b)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;o.detune.value=(Math.random()-.5)*8;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v,T+1.6);g.gain.setValueAtTime(v,T+d-1.2);g.gain.linearRampToValueAtTime(0,T+d+1.8);o.connect(g).connect(b);o.start(T);o.stop(T+d+2)}
/* Jingle Bells (James Lord Pierpont, 1857 · dominio público) en caja musical suave */
const NT={C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99};
const MEL="E5 1|E5 1|E5 2|E5 1|E5 1|E5 2|E5 1|G5 1|C5 1.5|D5 .5|E5 4|F5 1|F5 1|F5 1.5|F5 .5|F5 1|E5 1|E5 1|E5 .5|E5 .5|E5 1|D5 1|D5 1|E5 1|D5 2|G5 2|E5 1|E5 1|E5 2|E5 1|E5 1|E5 2|E5 1|G5 1|C5 1.5|D5 .5|E5 4|F5 1|F5 1|F5 1|F5 1|F5 1|E5 1|E5 1|E5 .5|E5 .5|G5 1|G5 1|F5 1|D5 1|C5 4".split("|").map(x=>x.split(" "));
const BAR=[[130.81,196],[130.81,196],[130.81,196],[130.81,196],[87.31,174.61],[130.81,196],[146.83,220],[98,196],[130.81,196],[130.81,196],[130.81,196],[130.81,196],[87.31,174.61],[130.81,196],[98,196],[130.81,196]];
const BEAT=.52,LOOP=64*BEAT;
function mbox(f,T,v){const a=ac(),b=bus();if(!a||!b)return;for(const [m,t,vv] of [[1,"sine",v],[2,"triangle",v*.35],[4,"sine",v*.12]]){const o=a.createOscillator(),g=a.createGain();o.type=t;o.frequency.value=f*m;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(vv,T+.012);g.gain.exponentialRampToValueAtTime(.0001,T+1.4);o.connect(g).connect(b);o.start(T);o.stop(T+1.5)}}
function bass(f,T,v){const a=ac(),b=bus();if(!a||!b)return;const o=a.createOscillator(),g=a.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v,T+.03);g.gain.exponentialRampToValueAtTime(.0001,T+BEAT*1.8);o.connect(g).connect(b);o.start(T);o.stop(T+BEAT*2)}
function ambient(){const a=ac();if(!a)return LOOP;const T0=a.currentTime+.1;let t=0;
 for(const [n,d] of MEL){mbox(NT[n],T0+t*BEAT,.22);t+=+d}
 BAR.forEach(([r,f],i)=>{const T=T0+i*4*BEAT;bass(r,T,.16);bass(f,T+2*BEAT,.1);if(i%4===0)mbox(2093,T,.05)});
 return LOOP}
/* Canción de fondo: suave, con fundido y pausada fuera de la pestaña */
const SONG=new Audio("/audio/jingle-bell-rock.mp3");SONG.loop=true;SONG.preload="none";SONG.volume=0;
const SONG_VOL=.14;let fadeT=0,wasOn=false;
function fadeTo(v,ms,done){clearInterval(fadeT);const st=SONG.volume,t0=performance.now();fadeT=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);SONG.volume=st+(v-st)*k;if(k>=1){clearInterval(fadeT);done&&done()}},50)}
function setMusic(on){music=on;$("snd").setAttribute("aria-pressed",on);$("snd").textContent=on?"♫":"♪";$("snd").setAttribute("aria-label",on?"Pausar canción":"Poner canción");
 if(on){SONG.play().then(()=>fadeTo(SONG_VOL,4000)).catch(()=>{music=false;$("snd").setAttribute("aria-pressed",false);$("snd").textContent="♪"})}
 else fadeTo(0,900,()=>SONG.pause())}
$("snd").onclick=()=>setMusic(!music);
setTimeout(()=>{if(!music)setMusic(true)},300);
document.addEventListener("visibilitychange",()=>{if(document.hidden){wasOn=music;if(music)setMusic(false)}else if(wasOn){setMusic(true);wasOn=false}});
function chime(){[1046.5,1318.5,1568,2093].forEach((f,i)=>tone(f,i*.07,.5,"sine",.06))}
/* ---------- PANTALLA DE CARGA ---------- */
const LOG=["&gt; conectando con el Polo Norte…","&gt; descongelando servidores de Santa… <b>OK</b>","&gt; buscando en la lista de Santa…","&gt; GLORIA ALCIVAR: <b>MUY BUENA ✓</b>","&gt; calibrando renos y luces neón…","&gt; envolviendo 6 regalos con tu nombre…","&gt; acceso concedido. Bienvenida, Gloria."];
const LST=[[0,"CONECTANDO CON EL POLO NORTE…"],[22,"VERIFICANDO LA LISTA DE SANTA…"],[48,"COMPILANDO EL ÁRBOL HOLOGRÁFICO…"],[72,"ENVOLVIENDO TUS REGALOS…"],[100,"TODO LISTO, GLORIA"]];
let lp=0,li=0;const ldTick=()=>{lp=Math.min(100,lp+(RM?20:1+Math.random()*3.2));$("ldb").style.width=lp+"%";$("ldp").textContent=Math.floor(lp)+"%";$("boot").style.setProperty("--p",(lp/100).toFixed(3));$("tcp").textContent=Math.floor(lp)+"%";$("lds").textContent=LST.filter(x=>lp>=x[0]).pop()[1];
 const want=Math.floor(lp/100*LOG.length);while(li<want&&li<LOG.length){$("log").insertAdjacentHTML("beforeend",`<div>${LOG[li++]}</div>`);$("log").scrollTop=1e4;if(SFXON){for(let k=0;k<4;k++)tone(1400+Math.random()*500,k*.045,.025,"square",.018)}}
 if(SFXON){const seg=Math.floor(lp/5);if(seg!==ldTick.s){ldTick.s=seg;tone(320+lp*7,0,.05,"triangle",.03)}}
 if(lp<100)setTimeout(ldTick,RM?60:60+Math.random()*90);else{while(li<LOG.length)$("log").insertAdjacentHTML("beforeend",`<div>${LOG[li++]}</div>`);$("enter").classList.add("on");$("ekey").classList.add("on");$("boot").classList.add("ready");if(SFXON){[523,659,784,1046].forEach((f,i)=>tone(f,i*.11,.5,"triangle",.045));tone(1568,.5,.7,"sine",.04)}$("tcap").innerHTML="ÁRBOL LISTO <b>✓</b>";$("enter").focus()}};
var SFXON=true,booted=false;
function boot(sound){if(booted)return;booted=true;SFXON=sound;if(sound&&!music)setMusic(true);if(!sound&&music)setMusic(false);$("pwr").classList.add("off");setTimeout(()=>$("pwr").hidden=true,650);
 if(sound){[196,262,392,523,784].forEach((f,i)=>tone(f,i*.07,.18,"sawtooth",.035));tone(1046,.38,.5,"triangle",.05)}
 setTimeout(ldTick,RM?0:700)}
$("pwrb").onclick=()=>boot(true);$("pwrm").onclick=()=>boot(false);
setTimeout(()=>{try{$("pwrb").focus()}catch(e){}},50);
function enter(){const b=$("boot");if(b.classList.contains("out"))return;if(SFXON){chime();for(let i=0;i<8;i++)tone(900-i*90,i*.03,.06,"sawtooth",.02)}b.classList.add("out");document.body.classList.remove("locked");setTimeout(()=>{b.hidden=true;confetti(innerWidth/2,innerHeight*.4,140);if(SFXON&&!music)setMusic(true);toast(SFXON?"Bienvenida, Gloria. Suena música navideña bajito: pausa con ♪ arriba a la derecha":"Bienvenida, Gloria. Todo esto es tuyo ✦",4200)},RM?0:800)}
$("enter").onclick=enter;
addEventListener("keydown",e=>{if(e.key==="Enter"&&!$("boot").hidden&&$("enter").classList.contains("on")){e.preventDefault();enter()}});

/* ---------- CUENTA REGRESIVA + GUIRNALDAS ---------- */
let gid=0;function garland(svg){const NS="http://www.w3.org/2000/svg",mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);svg.appendChild(e);return e};
 const fid="bgl"+(gid++);svg.innerHTML=`<defs><filter id="${fid}" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="3"/></filter></defs>`;
 const P=["M-10 18 C80 6 150 40 230 34 C280 30 320 14 350 4","M-10 30 C30 70 40 150 20 250"],R=Math.random,bulbs=["#ff3b5c","#ffd23f","#3ee8ff","#7bff6a","#ff8a3d"];
 P.forEach((d,pi)=>{const path=mk("path",{d,fill:"none",stroke:"#14301d","stroke-width":16});const L=path.getTotalLength();
  for(let l=0;l<L;l+=3.2){const q=path.getPointAtLength(l),a=R()*Math.PI*2,n=14+R()*16;mk("line",{x1:q.x,y1:q.y,x2:q.x+Math.cos(a)*n,y2:q.y+Math.sin(a)*n,stroke:R()<.5?"#1f5a33":"#2e7a45","stroke-width":2.2,"stroke-linecap":"round"})}
  for(let l=14,i=pi;l<L;l+=26+R()*10,i++){const q=path.getPointAtLength(l),c=bulbs[i%5],y=q.y+6+R()*6,x=q.x+(R()-.5)*8;mk("ellipse",{cx:x,cy:y+5,rx:7,ry:9,fill:c,opacity:.55,filter:`url(#${fid})`});mk("ellipse",{cx:x,cy:y+5,rx:3.6,ry:5.2,fill:c})}});
 [[200,90],[60,120],[280,70]].forEach(([x,y],i)=>mk("path",{d:`M${x} ${y-12}L${x+2.5} ${y-2.5}L${x+12} ${y}L${x+2.5} ${y+2.5}L${x} ${y+12}L${x-2.5} ${y+2.5}L${x-12} ${y}L${x-2.5} ${y-2.5}Z`,fill:i%2?"#7fe8f2":"#ffe27a",opacity:.9}))}
document.querySelectorAll(".garl").forEach(garland);
function count(){const now=new Date(),y=now.getMonth()===11&&now.getDate()>25?now.getFullYear()+1:now.getFullYear(),xm=new Date(y,11,24,0,0,0),d=xm-now;
 if(d<=0&&now<new Date(y,11,26)){$("count").innerHTML=`<div style="padding:14px 24px"><b>¡ES NAVIDAD, GLORIA!</b></div>`;return}
 const D=Math.floor(d/864e5),H=Math.floor(d/36e5)%24,M=Math.floor(d/6e4)%60,S=Math.floor(d/1e3)%60;
 $("count").innerHTML=[[D,"días"],[H,"horas"],[M,"min"],[S,"seg"]].map(([v,l])=>`<div><b>${String(v).padStart(2,"0")}</b><span>${l}</span></div>`).join("")+`<span hidden>para Nochebuena</span>`}
count();setInterval(count,1000);
$("nm").addEventListener("click",e=>{document.body.classList.remove("shock");void document.body.offsetWidth;document.body.classList.add("shock");confetti(e.clientX,e.clientY,60,["#ff2a6d","#fff"]);toast("Sí, Gloria, eres tú. Nadie más tiene este sitio.")});

if(!RM){const blip=()=>{const m=$("stage");m.classList.remove("blip");void m.offsetWidth;m.classList.add("blip");setTimeout(blip,7000+Math.random()*9000)};setTimeout(blip,6000)}
/* ---------- HUEVO DE PASCUA: jojojo ---------- */
let typed="";addEventListener("keydown",e=>{if(e.target.closest("input,textarea"))return;typed=(typed+e.key.toLowerCase()).slice(-6);
 if(typed==="jojojo"){typed="";const s=$("santa");s.classList.remove("fly");void s.getBoundingClientRect();s.classList.add("fly");chime();storm=260;toast("¡JO JO JO! San Nicolás pasó a saludarte, Gloria ✦",4200)}});

/* ---------- ABRE TUS REGALOS ---------- */
const CARDS=[{k:"nube",n:"Estación en la nube"},{k:"entrega",n:"Entrega de innovación"},{k:"hub",n:"Desde el Tech Hub"},{k:"codigo",n:"Código e innovación"},{k:"rincon",n:"Conectando cada rincón"},{k:"sede",n:"Sede tecnológica"}];
const GCARD=[0,1,2,3,4,5];
const CIMG=k=>`/cards/tarjeta-${k}.jpg`,CMIN=k=>`/cards/mini-${k}.jpg`;
let WON=false;
const GIFTS=[
 {c:"#ff2a6d",k:"#fcee09",n:"El clásico",s:"se abre con un toque",h:"TÓCAME",m:"tap",em:"✦",t:"Un mensaje de Daniel",p:"Gracias por este 2026, Gloria. Que estas fiestas vengan con descanso, risas y la gente que quieres cerca."},
 {c:"#00f0ff",k:"#ff2a6d",n:"El escurridizo",s:"no se deja atrapar",h:"ATRÁPAME SI PUEDES",m:"dodge",em:"★",t:"Una estrella con tu nombre",p:"Desde hoy brilla GLORIA-2412 en el cielo neón. Búscala la próxima noche despejada."},
 {c:"#39ff88",k:"#ff1f4b",n:"El blindado",s:"viene con doble cinta",h:"GOLPÉALO 7 VECES",m:"crack",em:"✦ ✦ ✦",t:"Tres deseos para 2027",p:"Salud que te sobre, risas todos los días y un año que te sorprenda para bien."},
 {c:"#fcee09",k:"#b26bff",n:"El dormilón",s:"se quedó dormido bajo el árbol",h:"DESPIÉRTALO: 5 TOQUES RÁPIDOS",m:"sleep",em:"☕",t:"Un chocolate caliente",p:"Para que descanses y disfrutes estas fiestas sin prisa, Gloria."},
 {c:"#b26bff",k:"#39ff88",n:"El impaciente",s:"necesita cariño constante",h:"MANTÉN PRESIONADO",m:"hold",em:"❄",t:"Una nevada personal",p:"Mira tu pantalla: está nevando solo para ti."},
 {c:"#ff1f4b",k:"#00f0ff",n:"El sospechoso",s:"tiene una etiqueta de advertencia",h:"⚠ NO LO ABRAS",m:"glitch",em:"ERR 2412",t:"Demasiada Navidad detectada",p:"Desbloqueaste el TRINEO DORADO. Úsalo en el juego, Gloria."}];
let opened=0;
$("gifts").innerHTML=GIFTS.map((g,i)=>`<article class="gift" style="--c:${g.c};--k:${g.k}" data-i="${i}">
 <p class="hint">${g.h}</p>
 <button class="box" type="button" aria-label="Regalo ${i+1}: ${g.n}. ${g.h.replace("⚠ ","")}"><span class="b"></span><span class="rv"></span><span class="rh"></span><span class="l"></span><span class="bw"></span><span class="tg">Para Gloria</span><svg class="ck" viewBox="0 0 100 100" preserveAspectRatio="none"></svg></button>
 ${g.m==="hold"?'<svg class="ring" viewBox="0 0 150 150" aria-hidden="true"><circle class="rr" cx="75" cy="75" r="70"/></svg>':""}
 <h3>${g.n}</h3><p class="sb">${g.s}</p>
 ${GCARD[i]<0?`<div class="reveal txt" aria-live="polite"><span class="em">${g.em}</span><h4>${g.t}</h4><p>${g.p}</p></div>`:`<div class="reveal" aria-live="polite" style="--img:url(${CMIN(CARDS[GCARD[i]].k)})"><h4>${g.t}</h4><button class="nb see" type="button" data-card="${i}">Ver tu tarjeta</button></div>`}</article>`).join("");
function openGift(el){if(el.classList.contains("open"))return;const g=GIFTS[+el.dataset.i],r=el.querySelector(".box").getBoundingClientRect();
 el.classList.add("open");chime();confetti(r.left+r.width/2,r.top+r.height/3,110,[g.c,g.k,"#fff"]);opened++;
 $("gcount").textContent=opened<6?`${opened} / 6 abiertos · ábrelos todos para seguir`:"6 / 6 abiertos ✓";$("gbar").style.width=opened/6*100+"%";
 if(g.m==="hold"){storm=520}
 if(g.m==="glitch"){store.set("rg-gold",true);updGold()}
 gate();const ci=GCARD[+el.dataset.i];if(ci>=0)setTimeout(()=>openCard(ci,"REGALO DESBLOQUEADO · TARJETA "+(ci+1)+" DE 6",g.t,g.p),1100);
 if(opened===6){setTimeout(()=>toast("¡Abriste los seis, Gloria! Ya puedes ir a tus tarjetas →",4200),900)}}
document.querySelectorAll(".gift").forEach(el=>{const g=GIFTS[+el.dataset.i],b=el.querySelector(".box");let n=0;
 const bump=()=>{el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")};
 if(g.m==="tap")b.onclick=()=>openGift(el);
 if(g.m==="dodge"){const run=()=>{if(n>=3||el.classList.contains("open"))return;n++;const w=el.clientWidth-b.offsetWidth,hh=el.clientHeight*.35;
   b.style.transform=`translate(${((Math.random()-.5)*w*.9).toFixed(0)}px,${(-Math.random()*hh).toFixed(0)}px) rotate(${((Math.random()-.5)*40).toFixed(0)}deg)`;tone(880+n*220,0,.08,"square",.04);
   el.querySelector(".hint").textContent=["¡CASI!","¡NOPE!","YA, YA… ME RINDO"][n-1]};
  b.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")run()});
  b.onclick=()=>{if(n<3){run();return}b.style.transform="";openGift(el)}}
 if(g.m==="crack"){b.onclick=()=>{n++;bump();tone(140+n*30,0,.12,"sawtooth",.05);const ck=b.querySelector(".ck"),x=20+Math.random()*60,y=30+Math.random()*50;
   ck.insertAdjacentHTML("beforeend",`<path d="M${x} ${y} l${(Math.random()-.5)*30} ${(Math.random()-.5)*30} l${(Math.random()-.5)*20} ${(Math.random()-.5)*25}" stroke="#fff" stroke-width="1.6" fill="none"/>`);
   el.querySelector(".hint").textContent=n<7?`FALTAN ${7-n} GOLPES`:"¡CRACK!";if(n>=7){ck.innerHTML="";openGift(el)}}}
 if(g.m==="sleep"){let hits=[];b.onclick=()=>{const t=performance.now();hits=hits.filter(x=>t-x<1400);hits.push(t);bump();const hn=el.querySelector(".hint");
  if(hits.length>=5){hn.textContent="¡YA DESPERTÉ!";openGift(el)}else{hn.textContent=["ZZZ…","¿EH?","MMM… 5 MIN MÁS","CASI…"][hits.length-1];tone(300+hits.length*120,0,.07,"triangle",.04);clearTimeout(el._z);el._z=setTimeout(()=>{if(!el.classList.contains("open")){hits=[];hn.textContent="ZZZ… OTRA VEZ DORMIDO"}},1500)}}}
 if(g.m==="hold"){const rr=el.querySelector(".rr");let hold=false,p=0,last=0;
  const step=t=>{if(!hold)return;p=Math.min(1,p+(t-last)/1600);last=t;rr.style.strokeDashoffset=440*(1-p);b.style.transform=`scale(${1+p*.12}) rotate(${Math.sin(t/30)*p*6}deg)`;if(p>=1){hold=false;b.style.transform="";rr.style.strokeDashoffset=440;openGift(el);return}requestAnimationFrame(step)};
  const go=e=>{if(el.classList.contains("open")||hold)return;e&&e.preventDefault();hold=true;last=performance.now();requestAnimationFrame(step)};
  const stop=()=>{if(!hold)return;hold=false;p=0;rr.style.strokeDashoffset=440;b.style.transform="";el.querySelector(".hint").textContent="¡NO ME SUELTES!"};
  b.addEventListener("pointerdown",e=>{b.setPointerCapture(e.pointerId);go(e)});b.addEventListener("pointerup",stop);b.addEventListener("pointercancel",stop);
  b.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){go(e)}});b.addEventListener("keyup",e=>{if(e.key===" "||e.key==="Enter")stop()});b.addEventListener("contextmenu",e=>e.preventDefault())}
 if(g.m==="glitch")b.onclick=()=>{document.body.classList.remove("shock");void document.body.offsetWidth;document.body.classList.add("shock");tone(110,0,.5,"sawtooth",.07);tone(55,.1,.5,"square",.06);toast("¡TE DIJE QUE NO LO ABRIERAS, GLORIA!");setTimeout(()=>openGift(el),700)};
});

/* ---------- JUEGO: SAN NICOLÁS VA TARDE ---------- */
const gc=$("game"),gx=gc.getContext("2d"),GW=960,GH=540;let G=null,gRaf=0;
const SL=200,RW=2000,CH=1100,CD=1/Math.tan(50*Math.PI/180),DD=170,PZ=CH*CD,MAXS=SL*60,CF=.17,LN=[-.66,0,.66],GOAL=50,T0=90;
let TR=[],TL=0,SKYC=null,SNW=[],TRAIL=[];
const lastY=()=>TR.length?TR[TR.length-1].p2.y:0;
function addSeg(c,y){const n=TR.length;TR.push({i:n,curve:c,p1:{y:lastY(),z:n*SL},p2:{y,z:(n+1)*SL},spr:[]})}
const eIn=(a,b,p)=>a+(b-a)*p*p,eIO=(a,b,p)=>a+(b-a)*(.5-Math.cos(p*Math.PI)/2);
function road(e,h,l,c,y){const sy=lastY(),ey=sy+y*SL,t=e+h+l;for(let n=0;n<e;n++)addSeg(eIn(0,c,n/e),eIO(sy,ey,n/t));for(let n=0;n<h;n++)addSeg(c,eIO(sy,ey,(e+n)/t));for(let n=0;n<l;n++)addSeg(eIO(c,0,n/l),eIO(sy,ey,(e+h+n)/t))}
let rs=7;const rr=()=>(rs=(rs*16807)%2147483647)/2147483647;
function buildTrack(){TR=[];rs=7;
 road(40,40,40,0,0);road(30,60,30,3,20);road(30,40,30,0,-15);road(30,60,30,-4,0);road(20,40,20,0,30);road(30,50,30,2.5,-30);road(40,40,40,-2,10);road(30,60,30,4,0);road(30,40,30,0,-15);road(40,80,40,-3,0);road(30,30,30,1.5,0);
 road(30,20,30,0,-lastY()/SL);TL=TR.length*SL;
 const T=["FELIZ NAVIDAD, GLORIA","JO JO JO","GLORIA ✦ 2026","FELIZ 2027"];
 for(let i=12;i<TR.length;i++){const sp=TR[i].spr;
  if(i%8===0)sp.push({k:"lamp",o:-1.2},{k:"lamp",o:1.2});
  if(i%14===5)sp.push({k:"tree",o:(i%28<14?-1:1)*(1.65+rr()*.4)});
  if(i%70===35)sp.push({k:"bill",o:(i%140<70?-1:1)*2.4,t:T[Math.floor(i/70)%4]});
  if(i%3===0&&rr()<.6)sp.push({k:"bld",o:(rr()<.5?-1:1)*(3+rr()*3),h:1.6+rr()*3,c:Math.floor(rr()*5),w:.7+rr()*.6,s:Math.floor(rr()*999)});
  if(i>30&&i%11===0)sp.push({k:rr()<.14?"gold":"gift",o:LN[Math.floor(rr()*3)],road:1});
  if(i%150===100){TR[i].cp=1;sp.push({k:"arch",o:0})}
 }}
function respawn(){for(let i=31;i<TR.length;i++){const sp=TR[i].spr;TR[i].spr=sp.filter(o=>!o.road);if(i%11===0)TR[i].spr.push({k:rr()<.14?"gold":"gift",o:LN[Math.floor(rr()*3)],road:1})}pop("¡NUEVA VUELTA! Más regalos en la ruta","#fcee09")}
function skyline(){const c=document.createElement("canvas");c.width=GW*2;c.height=260;const g=c.getContext("2d");
 [[0,.28],[1,.7]].forEach(([L,dens])=>{let x=0;while(x<c.width){const w=34+rr()*(L?78:120),h=(L?78:40)+rr()*(L?120:80),y=c.height-h;
  const face=g.createLinearGradient(x,y,x,c.height);face.addColorStop(0,L?"#243844":"#121c24");face.addColorStop(1,L?"#070c10":"#05080b");g.fillStyle=face;g.fillRect(x,y,w,h);
  g.fillStyle="rgba(190,225,235,.16)";g.fillRect(x,y,2,h);
  const cols=Math.max(2,w/11|0);for(let row=y+7;row<c.height-6;row+=8)for(let col=0;col<cols;col++)if(rr()<dens){g.globalAlpha=L ? .85 : .38;g.fillStyle=NEON[rr()*5|0];g.fillRect(x+4+col*((w-8)/cols),row,Math.max(2,(w-8)/cols-3),3);g.globalAlpha=1}
  if(rr()<.34){g.globalAlpha=.85;g.fillStyle=NEON[rr()*5|0];g.fillRect(x+w*.18,y-3,w*.55,3);g.globalAlpha=1}x+=w+(L?1:5)}});return c}
function proj(p,cx,cy,cz){const tz=p.z-cz;p.cz=tz;const s=CD/tz;p.sx=Math.round(GW/2-s*cx*GW/2);p.sy=Math.round(GH/2-s*(p.y-cy)*GH/2);p.sw=Math.round(s*RW*GW/2)}
const segAt=z=>TR[Math.floor(z/SL)%TR.length];
function poly(x1,y1,w1,x2,y2,w2,c){gx.fillStyle=c;gx.beginPath();gx.moveTo(x1-w1,y1);gx.lineTo(x2-w2,y2);gx.lineTo(x2+w2,y2);gx.lineTo(x1+w1,y1);gx.fill()}
function glow(x,y,r,c,a){gx.globalAlpha=a;gx.fillStyle=c;gx.beginPath();gx.arc(x,y,r,0,7);gx.fill();gx.globalAlpha=1}
function giftC(x,y,b,body,rib){gx.fillStyle="rgba(0,0,0,.4)";gx.beginPath();gx.ellipse(x,y+b+b*.06,b*.48,b*.1,0,0,7);gx.fill();gx.fillStyle=body;gx.fillRect(x-b/2,y,b,b);gx.globalAlpha=.38;gx.fillStyle="#fff";gx.fillRect(x-b/2,y,b*.2,b);gx.globalAlpha=1;gx.fillStyle=rib;gx.fillRect(x-b*.08,y,b*.16,b);gx.fillRect(x-b/2,y+b*.42,b,b*.16);gx.strokeStyle=rib;gx.lineWidth=Math.max(1,b*.1);gx.beginPath();gx.ellipse(x-b*.18,y-b*.08,b*.18,b*.1,0,0,7);gx.ellipse(x+b*.18,y-b*.08,b*.18,b*.1,0,0,7);gx.stroke()}
function dSprite(o,x,y,k){
 if(o.k==="lamp"){const h=k*.95,w=Math.max(1,k*.03),side=o.o<0?1:-1;glow(x,y-1,k*.2,"#00f0ff",.12);gx.fillStyle="#24303a";gx.fillRect(x-w/2,y-h,w,h);gx.fillRect(x,y-h,side*k*.18,w);const lx=x+side*k*.18;glow(lx,y-h+w*2,k*.16,"#00f0ff",.28);gx.fillStyle="#e8ffff";gx.fillRect(lx-k*.045,y-h-w*.2,k*.09,w*2);
  for(let j=0;j<5;j++){gx.fillStyle=NEON[j];gx.fillRect(x-w,y-h*.15-j*h*.13,w*2,w*1.2)}}
 else if(o.k==="tree"){const h=k*.75,w=k*.32;gx.fillStyle="#2a1c12";gx.fillRect(x-k*.03,y-k*.1,k*.06,k*.1);for(let j=0;j<3;j++){const ty=y-k*.06-j*h*.27,tw=w*(1-j*.25);gx.fillStyle=j%2?"#0c4a2c":"#08321e";gx.strokeStyle="#7dffc0";gx.lineWidth=Math.max(1,k*.012);gx.beginPath();gx.moveTo(x-tw/2,ty);gx.lineTo(x,ty-h*.42);gx.lineTo(x+tw/2,ty);gx.closePath();gx.fill();gx.stroke();gx.fillStyle="rgba(180,255,210,.18)";gx.beginPath();gx.moveTo(x-tw*.15,ty);gx.lineTo(x,ty-h*.42);gx.lineTo(x+tw*.08,ty);gx.fill()}
  for(let j=0;j<6;j++){gx.fillStyle=NEON[j%5];gx.fillRect(x+(j%3-1)*w*.22-k*.014,y-k*.16-Math.floor(j/3)*h*.25-(j%2)*k*.05,k*.03,k*.03)}glow(x,y-h-k*.02,k*.08,"#fcee09",.45);gx.fillStyle="#fff6b0";gx.fillRect(x-k*.025,y-h-k*.05,k*.05,k*.06)}
 else if(o.k==="bill"){const w=k*1.2,h=k*.36,py=y-k*.55;gx.fillStyle="#241d3a";gx.fillRect(x-w*.35,py,k*.03,y-py);gx.fillRect(x+w*.32,py,k*.03,y-py);gx.fillStyle="#0b0716";gx.fillRect(x-w/2,py-h,w,h);gx.strokeStyle="#ff2a6d";gx.lineWidth=Math.max(1,k*.02);gx.strokeRect(x-w/2,py-h,w,h);
  if(k>18){gx.fillStyle="#fcee09";gx.font=`700 ${Math.round(h*.34)}px "Chakra Petch",sans-serif`;gx.textAlign="center";gx.textBaseline="middle";gx.fillText(o.t,x,py-h/2,w*.92);gx.textBaseline="alphabetic"}}
 else if(o.k==="bld"){const w=k*o.w,h=k*o.h*.6;const face=gx.createLinearGradient(x-w/2,y-h,x+w/2,y);face.addColorStop(0,"#1c2c36");face.addColorStop(.55,"#0c141a");face.addColorStop(1,"#070b0e");gx.fillStyle=face;gx.fillRect(x-w/2,y-h,w,h);gx.fillStyle="rgba(200,230,240,.2)";gx.fillRect(x-w/2,y-h,Math.max(1,w*.04),h);gx.fillStyle=NEON[o.c];gx.fillRect(x-w/2,y-h,w,Math.max(2,k*.02));
  if(k>12){let q=o.s;const cw=Math.max(2,k*.05);for(let wy=y-h+cw*2;wy<y-cw;wy+=cw*2.2)for(let wx=x-w/2+cw;wx<x+w/2-cw;wx+=cw*2){q=(q*73+11)%97;if(q<30){gx.fillStyle=NEON[q%5];gx.globalAlpha=.7;gx.fillRect(wx,wy,cw,cw*1.2);gx.globalAlpha=1}}}}
 else if(o.k==="gift"||o.k==="gold"){const b=k*.14,bob=Math.sin(performance.now()/200+o.o*9)*k*.02,gy=y-b-k*.07+bob,gd=o.k==="gold";glow(x,gy+b/2,b*1.1,gd?"#fcee09":"#ff003c",.25);giftC(x,gy,b,gd?"#fcee09":"#ff1f4b",gd?"#fff":"#fcee09");
  if(k>40){gx.fillStyle="#fff";gx.fillRect(x+b*.32,gy+b*.62,b*.34,b*.26);gx.fillStyle="#111";gx.font=`700 ${Math.round(b*.22)}px "Chakra Petch",sans-serif`;gx.textAlign="center";gx.fillText("R",x+b*.49,gy+b*.84)}}
 else if(o.k==="arch"){const w=k*1.25,h=k*1.15,lw=Math.max(2,k*.05);gx.fillStyle=o.done?"#3a2f55":"#00f0ff";gx.fillRect(x-w-lw,y-h,lw,h);gx.fillRect(x+w,y-h,lw,h);gx.fillStyle=o.done?"#241a3a":"#ff2a6d";gx.fillRect(x-w-lw,y-h-k*.2,w*2+lw*2,k*.2);
  if(!o.done){glow(x,y-h-k*.1,w*.5,"#ff2a6d",.12)}if(k>14){gx.fillStyle=o.done?"#6b5b8c":"#fcee09";gx.font=`700 ${Math.round(k*.14)}px "Orbitron","Chakra Petch",sans-serif`;gx.textAlign="center";gx.textBaseline="middle";gx.fillText(o.done?"✓":"+8 SEG",x,y-h-k*.1);gx.textBaseline="alphabetic"}}
}
function dDrone(c,x,y,k){const r=k*.13,yy=y-k*.28+Math.sin(performance.now()/160+c.z)*k*.03;glow(x,yy,r*2,"#39ff88",.15);gx.strokeStyle="#39ff88";gx.lineWidth=Math.max(1,k*.015);gx.beginPath();gx.moveTo(x-r*2.2,yy-r*.9);gx.lineTo(x+r*2.2,yy-r*.9);gx.stroke();
 gx.fillStyle="#0f2a17";gx.beginPath();gx.arc(x,yy,r,0,7);gx.fill();gx.stroke();gx.fillStyle="#fcee09";gx.beginPath();gx.moveTo(x-r*.6,yy-r*.25);gx.lineTo(x-r*.15,yy-r*.05);gx.lineTo(x-r*.6,yy+r*.1);gx.fill();gx.beginPath();gx.moveTo(x+r*.6,yy-r*.25);gx.lineTo(x+r*.15,yy-r*.05);gx.lineTo(x+r*.6,yy+r*.1);gx.fill();
 gx.strokeStyle="#ff1f4b";gx.beginPath();gx.arc(x,yy+r*.55,r*.35,Math.PI*1.15,Math.PI*1.85);gx.stroke();gx.fillStyle="#39ff88";gx.globalAlpha=.25;gx.beginPath();gx.ellipse(x,y,r*1.4,r*.3,0,0,7);gx.fill();gx.globalAlpha=1}
function dSleigh(){const sp=G.sp/MAXS,t=performance.now()/1000,gold=store.get("rg-gold",false)&&G.gold,bx=GW/2,by=GH-34+Math.sin(t*3)*6,tilt=G.steerV*.08;
 const body=gold?"#fcee09":"#ff1f4b",trim=gold?"#00f0ff":"#fcee09";
 gx.globalAlpha=.35;gx.fillStyle="#000";gx.beginPath();gx.ellipse(bx,GH-10,150,14,0,0,7);gx.fill();gx.globalAlpha=1;
 if(Math.random()<.9){TRAIL.push({x:bx-110+Math.random()*30,y:by+6,v:1+Math.random()*2,l:1,c:NEON[Math.floor(Math.random()*5)]},{x:bx+80+Math.random()*30,y:by+6,v:1+Math.random()*2,l:1,c:NEON[Math.floor(Math.random()*5)]})}
 TRAIL=TRAIL.filter(p=>p.l>0);for(const p of TRAIL){p.y+=p.v;p.x+=(p.x<bx?-1:1)*.6;p.l-=.035;gx.globalAlpha=Math.max(0,p.l);gx.fillStyle=p.c;gx.fillRect(p.x,p.y,3,3)}gx.globalAlpha=1;
 gx.save();gx.translate(bx,by);gx.rotate(tilt);
 for(const s of [-1,1]){const rx=s*44,ry=-205+Math.sin(t*9+s)*4;gx.strokeStyle=trim;gx.lineWidth=2;gx.beginPath();gx.moveTo(s*30,-120);gx.lineTo(rx,ry+18);gx.stroke();
  gx.fillStyle="#6b3e22";gx.beginPath();gx.ellipse(rx,ry+10,20,15,0,0,7);gx.fill();gx.strokeStyle="#00f0ff";gx.lineWidth=1.5;gx.stroke();gx.fillStyle="#fff";gx.beginPath();gx.arc(rx,ry+18,4,0,7);gx.fill();
  gx.strokeStyle="#6b3e22";gx.lineWidth=4;for(const l of [-1,1]){gx.beginPath();gx.moveTo(rx+l*10,ry+20);gx.lineTo(rx+l*12+Math.sin(t*14+l)*6,ry+38);gx.stroke()}
  gx.strokeStyle="#d9b38c";gx.lineWidth=2.5;gx.beginPath();gx.moveTo(rx-6,ry-2);gx.lineTo(rx-16,ry-24);gx.lineTo(rx-24,ry-28);gx.moveTo(rx-12,ry-16);gx.lineTo(rx-20,ry-14);gx.moveTo(rx+6,ry-2);gx.lineTo(rx+16,ry-24);gx.lineTo(rx+24,ry-28);gx.moveTo(rx+12,ry-16);gx.lineTo(rx+20,ry-14);gx.stroke()}
 glow(-44,-218,9,"#ff1f4b",.5);
 gx.fillStyle="#2a6b3a";gx.beginPath();gx.ellipse(-78,-118,46,50,-.3,0,7);gx.fill();giftC(-96,-168,26,"#00f0ff","#ff2a6d");giftC(-62,-172,22,"#fcee09","#ff1f4b");
 gx.fillStyle="#d91a3a";gx.beginPath();gx.moveTo(-34,-70);gx.quadraticCurveTo(-40,-150,0,-152);gx.quadraticCurveTo(40,-150,34,-70);gx.fill();gx.fillStyle="#fff";gx.fillRect(-36,-80,72,12);
 gx.fillStyle="#f2f2f2";gx.beginPath();gx.arc(0,-160,22,0,7);gx.fill();gx.fillStyle="#d91a3a";gx.beginPath();gx.moveTo(-22,-166);gx.quadraticCurveTo(0,-210,30,-196);gx.lineTo(20,-170);gx.fill();gx.fillStyle="#fff";gx.fillRect(-24,-172,48,9);gx.beginPath();gx.arc(32,-196,8,0,7);gx.fill();
 const g2=gx.createLinearGradient(0,-110,0,-20);g2.addColorStop(0,body);g2.addColorStop(1,gold?"#a08300":"#8a0a24");gx.fillStyle=g2;
 gx.beginPath();gx.moveTo(-130,-30);gx.quadraticCurveTo(-140,-96,-112,-104);gx.quadraticCurveTo(-96,-108,-98,-86);gx.lineTo(98,-86);gx.quadraticCurveTo(96,-108,112,-104);gx.quadraticCurveTo(140,-96,130,-30);gx.closePath();gx.fill();
 gx.strokeStyle=trim;gx.lineWidth=4;gx.stroke();gx.beginPath();gx.moveTo(-104,-60);gx.lineTo(104,-60);gx.stroke();
 gx.fillStyle=trim;gx.font='700 18px "Orbitron","Chakra Petch",sans-serif';gx.textAlign="center";gx.fillText("GLORIA",0,-38);
 gx.strokeStyle=trim;gx.lineWidth=5;gx.lineCap="round";for(const s of [-1,1]){gx.beginPath();gx.moveTo(s*112,-24);gx.lineTo(s*112,-6);gx.quadraticCurveTo(s*112,6,s*96,6);gx.lineTo(s*40,6);gx.stroke()}
 if(G.turboOn){for(const s of [-1,1])glow(s*70,8,26+Math.random()*10,"#00f0ff",.3)}
 gx.restore()}
function render(){const sp=G.sp/MAXS,base=segAt(G.pos),bp=(G.pos%SL)/SL,ps=segAt(G.pos+PZ),pp=((G.pos+PZ)%SL)/SL,py=ps.p1.y+(ps.p2.y-ps.p1.y)*pp;
 gx.save();if(G.shake>0)gx.translate((Math.random()-.5)*16*G.shake,(Math.random()-.5)*10*G.shake);
 const sk=gx.createLinearGradient(0,0,0,GH*.62);sk.addColorStop(0,"#050814");sk.addColorStop(.4,"#0d2230");sk.addColorStop(.72,"#163844");sk.addColorStop(1,"#3a2434");gx.fillStyle=sk;gx.fillRect(-20,-20,GW+40,GH*.62);
 gx.fillStyle="#fff";for(let i=0;i<48;i++){const sx=(i*137)%GW,sy=(i*89)%(GH*.4);gx.globalAlpha=i%5===0?.9:.35;gx.fillRect(sx,sy,i%4===0?2:1,i%4===0?2:1)}gx.globalAlpha=1;
 glow(GW*.78,GH*.16,70,"#fcee09",.08);glow(GW*.78,GH*.16,34,"#fff6c2",.2);gx.fillStyle="#fff8d0";gx.beginPath();gx.arc(GW*.78,GH*.16,16,0,7);gx.fill();
 const so=((G.sky%(GW*2))+GW*2)%(GW*2);gx.drawImage(SKYC,-so,GH*.53-260);gx.drawImage(SKYC,GW*2-so,GH*.53-260);
 gx.fillStyle="#0a0706";gx.fillRect(-20,GH*.52,GW+40,GH*.5);
 let maxY=GH,x=0,dx=-(base.curve*bp);
 for(let n=0;n<DD;n++){const sg=TR[(base.i+n)%TR.length],lp=sg.i<base.i,cz=G.pos-(lp?TL:0);sg.clip=maxY;
  proj(sg.p1,G.x*RW-x,py+CH,cz);proj(sg.p2,G.x*RW-x-dx,py+CH,cz);x+=dx;dx+=sg.curve;
  if(sg.p1.cz<=CD||sg.p2.sy>=sg.p1.sy||sg.p2.sy>=maxY)continue;
  const a=sg.p1,b=sg.p2,alt=Math.floor(sg.i/3)%2,fog=Math.min(1,Math.pow(n/DD,1.6));
  gx.fillStyle=alt?"#12181c":"#0d1316";gx.fillRect(0,b.sy,GW,a.sy-b.sy+1);
  poly(a.sx,a.sy,a.sw*1.28,b.sx,b.sy,b.sw*1.28,alt?"#2c383e":"#1a242a");
  poly(a.sx,a.sy,a.sw*1.1,b.sx,b.sy,b.sw*1.1,alt?"#fcee09":"#14120a");
  poly(a.sx,a.sy,a.sw,b.sx,b.sy,b.sw,alt?"#242c32":"#1a2126");
  gx.globalAlpha=.2;poly(a.sx,a.sy,a.sw*.18,b.sx,b.sy,b.sw*.18,"#bff6ff");gx.globalAlpha=1;
  if(alt){const l1=a.sw/42,l2=b.sw/42;poly(a.sx-a.sw/3,a.sy,l1,b.sx-b.sw/3,b.sy,l2,"#9af6ff");poly(a.sx+a.sw/3,a.sy,l1,b.sx+b.sw/3,b.sy,l2,"#9af6ff")}
  if(fog>.04){gx.globalAlpha=fog*.62;gx.fillStyle="#102028";gx.fillRect(0,b.sy,GW,a.sy-b.sy+1);gx.globalAlpha=1}
  maxY=b.sy}
 const by={};for(const c of G.drones){const i=Math.floor(c.z/SL)%TR.length;(by[i]=by[i]||[]).push(c)}
 for(let n=DD-1;n>0;n--){const sg=TR[(base.i+n)%TR.length];if(sg.p1.cz<=CD)continue;const k=sg.p1.sw;if(k<1)continue;
  gx.save();gx.beginPath();gx.rect(0,0,GW,sg.clip);gx.clip();
  for(const o of sg.spr)if(o.road||o.k==="arch"||n>3)dSprite(o,sg.p1.sx+k*o.o,sg.p1.sy,k);
  for(const c of by[sg.i]||[]){const f=(c.z%SL)/SL,kk=k+(sg.p2.sw-k)*f;dDrone(c,sg.p1.sx+(sg.p2.sx-sg.p1.sx)*f+kk*c.o,sg.p1.sy+(sg.p2.sy-sg.p1.sy)*f,kk)}
  gx.restore()}
 dSleigh();
 for(const f of SNW){f.y+=f.v;f.x+=Math.sin(f.y/30)*.4-G.steerV*sp*2;if(f.y>GH){f.y=-5;f.x=Math.random()*GW}if(f.x<0)f.x+=GW;if(f.x>GW)f.x-=GW;gx.globalAlpha=.75;gx.fillStyle="#fff";gx.beginPath();gx.arc(f.x,f.y,f.r*.6,0,7);gx.fill()}gx.globalAlpha=1;
 for(const p of G.pops){gx.globalAlpha=Math.max(0,p.t);gx.fillStyle=p.c;gx.font='700 30px "Chakra Petch",sans-serif';gx.textAlign="center";gx.fillText(p.txt,p.x,p.y)}gx.globalAlpha=1;
 gx.restore();
 const vig=gx.createRadialGradient(GW/2,GH*.55,GH*.2,GW/2,GH*.5,GH*.78);vig.addColorStop(0,"rgba(0,0,0,0)");vig.addColorStop(1,"rgba(0,0,0,.5)");gx.fillStyle=vig;gx.fillRect(0,0,GW,GH);
 const plate=(x,y,w,h)=>{gx.fillStyle="rgba(4,10,14,.72)";gx.fillRect(x,y,w,h);gx.strokeStyle="rgba(0,240,255,.55)";gx.lineWidth=1.5;gx.strokeRect(x+.5,y+.5,w-1,h-1)};
 const left=Math.max(0,G.time);plate(16,16,248,86);gx.textAlign="left";gx.fillStyle="#fcee09";gx.font='700 48px "Rajdhani","Chakra Petch",sans-serif';gx.fillText(`${G.got}/${GOAL}`,28,58);gx.font='600 13px "Chakra Petch",sans-serif';gx.fillStyle="#d7f6ff";gx.fillText("REGALOS DE GLORIA",28,76);
 gx.fillStyle="rgba(255,255,255,.16)";gx.fillRect(28,82,200,7);gx.fillStyle="#fcee09";gx.fillRect(28,82,200*Math.min(1,G.got/GOAL),7);
 plate(GW-250,16,234,78);gx.textAlign="right";gx.fillStyle=left<8&&Math.floor(left*4)%2?"#fff":"#ff5d7a";gx.font='700 48px "Rajdhani","Chakra Petch",sans-serif';gx.fillText(left.toFixed(1)+"s",GW-28,56);gx.font='600 13px "Chakra Petch",sans-serif';gx.fillStyle="#d7f6ff";gx.fillText("PARA NOCHEBUENA",GW-28,74);
 plate(GW-206,GH-124,190,108);gx.fillStyle="#00f0ff";gx.font='900 38px "Orbitron","Chakra Petch",sans-serif';gx.fillText(Math.round(sp*240),GW-28,GH-42);gx.font='600 13px "Chakra Petch",sans-serif';gx.fillText("KM/H",GW-24,GH-20);
 gx.strokeStyle="#00f0ff";gx.lineWidth=2;gx.strokeRect(GW-184,GH-100,160,12);gx.fillStyle=G.turboOn?"#bffcff":"#00f0ff";gx.fillRect(GW-182,GH-98,156*G.turbo,8);gx.font='600 12px "Chakra Petch",sans-serif';gx.fillText("TURBO",GW-24,GH-106)}
function gNew(){buildTrack();if(!SKYC)SKYC=skyline();SNW=Array.from({length:90},()=>({x:Math.random()*GW,y:Math.random()*GH,v:.6+Math.random()*1.6,r:1+Math.random()*2}));
 const drones=[];for(let i=0;i<16;i++)drones.push({o:LN[i%3]+(Math.random()-.5)*.12,z:(70+Math.floor(Math.random()*(TR.length-90)))*SL,sp:MAXS*(.22+Math.random()*.25)});
 return{pos:0,x:0,sp:0,got:0,time:T0,t:0,turbo:1,turboOn:false,keys:{},steerV:0,ptr:null,drones,pops:[],shake:0,sky:0,inv:0,last:performance.now(),gold:true}}
function pop(txt,c){G.pops.push({x:GW/2+(Math.random()-.5)*90,y:GH*.5,t:1.1,txt,c})}
function gUpdate(dt){const ps=segAt(G.pos+PZ),sp=G.sp/MAXS;
 let st=(G.keys.left?-1:0)+(G.keys.right?1:0);if(G.ptr!=null)st=Math.max(-1,Math.min(1,(G.ptr-GW/2)/(GW*.22)));G.steerV+=(st-G.steerV)*Math.min(1,dt*10);
 G.x+=dt*2*sp*G.steerV;G.x-=dt*2*sp*ps.curve*CF;G.sky+=ps.curve*sp*dt*140;
 G.turboOn=!!G.keys.up&&G.turbo>0;G.turbo=G.turboOn?Math.max(0,G.turbo-dt*.4):Math.min(1,G.turbo+dt*.1);
 const top=G.turboOn?MAXS*1.35:MAXS;if(G.keys.down)G.sp-=MAXS*1.2*dt;else G.sp+=(G.sp<top?MAXS/3:-MAXS/2)*dt;
 if(Math.abs(G.x)>1&&G.sp>MAXS/4)G.sp-=MAXS*.9*dt;G.x=Math.max(-2,Math.min(2,G.x));G.sp=Math.max(0,Math.min(MAXS*1.35,G.sp));
 {const np=G.pos+dt*G.sp;if(np>=TL)respawn();G.pos=np%TL}
 for(const c of G.drones){c.z=(c.z+dt*c.sp)%TL;const rel=((c.z-(G.pos+PZ))%TL+TL)%TL;
  if(G.inv<=0&&rel<SL*.9&&G.sp>c.sp&&Math.abs(c.o-G.x)<.36){G.sp=c.sp*.4;G.time-=3;G.shake=.5;G.inv=1.2;pop("¡DRON DEL GRINCH! −3 s","#39ff88");tone(90,0,.3,"sawtooth",.06)}}
 for(const sg of [ps,TR[(ps.i+1)%TR.length]]){
  if(sg.cp){const a=sg.spr.find(o=>o.k==="arch");if(a&&!a.done){a.done=1;G.time+=8;pop("+8 SEGUNDOS","#00f0ff");chime()}}
  sg.spr=sg.spr.filter(o=>{if(!o.road||Math.abs(o.o-G.x)>.3)return true;const v=o.k==="gold"?3:1;G.got+=v;pop(o.k==="gold"?"+3 ¡DORADO!":"+1 regalo",o.k==="gold"?"#fcee09":"#ff2a6d");tone(o.k==="gold"?1568:1046,0,.12,"square",.04);return false})}
 for(const p of G.pops){p.t-=dt;p.y-=50*dt}G.pops=G.pops.filter(p=>p.t>0);G.shake=Math.max(0,G.shake-dt);G.inv-=dt;G.time-=dt;G.t+=dt}
function gLoop(now){if(STEP!=="juego"){gRaf=0;G.paused=true;$("gt").textContent="Carrera en pausa";$("gx").textContent="Gloria, el trineo te espera donde lo dejaste.";$("gstart").textContent="Seguir manejando ▸";$("gov").hidden=false;return}const dt=Math.min(.05,(now-G.last)/1000);G.last=now;gUpdate(dt);render();
 if(G.got>=GOAL||G.time<=0){gEnd(G.got>=GOAL);return}gRaf=requestAnimationFrame(gLoop)}
function gStart(){G=gNew();$("gov").hidden=true;gc.focus({preventScroll:true});cancelAnimationFrame(gRaf);countdown(true)}
/* semáforo de salida estilo carrera de karts: 3 · 2 · 1 · ¡YA! con turbo de salida */
function countdown(fresh){const cd=$("gcd"),n=$("gcdn"),lt=$("glt"),L=lt.children,t0=performance.now();let shown=-1,first=null;
 cd.hidden=false;lt.classList.remove("go");[...L].forEach(i=>i.classList.remove("r"));n.className="";n.textContent="";G.keys={};
 const show=(v,ya)=>{n.textContent=v;n.className="";void n.offsetWidth;n.className=ya?"pop ya":"pop"};
 function step(now){if(STEP!=="juego"){cd.hidden=true;gRaf=0;G.paused=true;$("gt").textContent="Carrera en pausa";$("gx").textContent="Gloria, el trineo te espera en la línea de salida.";$("gstart").textContent="Seguir manejando ▸";$("gov").hidden=false;return}
  const e=(now-t0)/1000,ph=Math.floor(e);if(G.keys.up&&first==null)first=e;
  if(ph!==shown&&ph<=3){shown=ph;
   if(ph<3){L[ph].classList.add("r");show(3-ph);tone(392,0,.16,"square",.05)}
   else{lt.classList.add("go");show("¡YA!",1);tone(784,0,.45,"square",.06);tone(1175,.05,.4,"triangle",.04);
    G.last=now;
    if(fresh&&first!=null){if(first>=1.35&&first<=2.15){G.sp=MAXS*1.25;G.turbo=1;pop("¡TURBO DE SALIDA!","#00f0ff");tone(1568,.1,.25,"square",.04)}
     else if(first<1.35){G.sp=0;G.shake=.4;pop("¡ARRANQUE AHOGADO!","#ff2a6d");tone(110,.05,.35,"sawtooth",.05)}}
    gRaf=requestAnimationFrame(gLoop);setTimeout(()=>{cd.hidden=true},700);return}}
  render();gRaf=requestAnimationFrame(step)}
 render();gRaf=requestAnimationFrame(step)}

function gEnd(win){cancelAnimationFrame(gRaf);gRaf=0;const best=store.get("rg-best",null),left=Math.max(0,G.time);
 let rec=false;if(win&&(!best||!best.win||left>best.left)){store.set("rg-best",{win:1,left:+left.toFixed(1)});rec=true}else if(!win&&(!best||(!best.win&&G.got>best.got))){store.set("rg-best",{win:0,got:G.got});rec=true}
 if(win){WON=true;gate();setTimeout(()=>toast("¡Paso 3 desbloqueado! Tus regalos te esperan →",4200),1500);$("gt").textContent="¡NAVIDAD SALVADA, GLORIA!";$("gx").textContent=`Recogiste tus ${GOAL} regalos con ${left.toFixed(1)} segundos de sobra. San Nicolás dice que le debe una.${rec?" ¡Nuevo récord!":""}`;confetti(innerWidth/2,innerHeight/2,180);chime()}
 else{$("gt").textContent="¡SE ACABÓ EL TIEMPO!";$("gx").textContent=`Llegaste a ${G.got} de ${GOAL} regalos, Gloria. San Nicolás cree en ti: inténtalo otra vez.${rec?" ¡Nuevo récord!":""}`}
 $("gstart").textContent="Otra vuelta ▸";updGold();$("gov").hidden=false}
function updGold(){const b=store.get("rg-best",null),g=store.get("rg-gold",false);$("gsk").textContent=[b?(b.win?`Tu récord: Navidad salvada con ${b.left} s de sobra`:`Tu récord: ${b.got} de ${GOAL} regalos`):"",g?"✦ Trineo dorado desbloqueado":""].filter(Boolean).join("  ·  ")}
updGold();
$("gstart").onclick=()=>{if(G&&G.paused){G.paused=false;$("gov").hidden=true;gc.focus({preventScroll:true});countdown(false)}else gStart()};
const KM={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",Space:"up",ArrowDown:"down",KeyS:"down"};
addEventListener("keydown",e=>{const k=KM[e.code];if(G&&gRaf&&k&&!e.target.closest("input,textarea")){e.preventDefault();G.keys[k]=true}});
addEventListener("keyup",e=>{const k=KM[e.code];if(G&&k)G.keys[k]=false});
const gPt=e=>{const r=gc.getBoundingClientRect();return(e.clientX-r.left)*GW/r.width};
gc.addEventListener("pointerdown",e=>{if(!G||!gRaf)return;gc.setPointerCapture(e.pointerId);G.ptr=gPt(e)});
gc.addEventListener("pointermove",e=>{if(G&&G.ptr!=null)G.ptr=gPt(e)});
const gUp=()=>{if(G)G.ptr=null};gc.addEventListener("pointerup",gUp);gc.addEventListener("pointercancel",gUp);
G=gNew();G.sp=MAXS*.5;render();G.sp=0;

/* ---------- TARJETAS: VISOR, GALERÍA Y DESCARGAS ---------- */
const inClaude=!!(window.claude&&typeof window.claude.use==="function");
const direct={async save({filename,data}){const u=URL.createObjectURL(data),a=document.createElement("a");a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}};
let DL=null;Promise.resolve(inClaude?window.claude.use("downloads"):direct).catch(()=>null).then(d=>{DL=d||direct});
const getBlob=async k=>{const r=await fetch(CIMG(k));if(!r.ok)throw 0;return r.blob()};
async function saveCard(k,m,btn){btn.disabled=true;m.textContent="Preparando tu tarjeta…";
 try{await (DL||direct).save({filename:`tarjeta-${k}-gloria-alcivar.jpg`,data:await getBlob(k)});m.textContent="¡Listo! La tarjeta se descargó.";chime()}
 catch(err){m.textContent=err&&err.code==="declined"?"Descarga cancelada.":"No se pudo descargar. Intenta otra vez."}finally{btn.disabled=false}}
/* ZIP sin compresión (las JPG ya vienen comprimidas) */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=d=>{let c=0xFFFFFFFF;for(let i=0;i<d.length;i++)c=CRC[(c^d[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zip(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
 for(const f of files){const nm=enc.encode(f.name),c=crc32(f.data),h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint32(14,c,true);h.setUint32(18,f.data.length,true);h.setUint32(22,f.data.length,true);h.setUint16(26,nm.length,true);
  parts.push(h,nm,f.data);const d=new DataView(new ArrayBuffer(46));d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint32(16,c,true);d.setUint32(20,f.data.length,true);d.setUint32(24,f.data.length,true);d.setUint16(28,nm.length,true);d.setUint32(42,off,true);
  cen.push(d,nm);off+=30+nm.length+f.data.length}
 const cs=cen.reduce((a,p)=>a+p.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cen,e],{type:"application/zip"})}
/* visor */
const lb=$("lb");let lbK="";
function openCard(ci,kick,title,text){const c=CARDS[ci];lbK=c.k;$("lbimg").src=CIMG(c.k);$("lbimg").alt=`Tarjeta de Navidad cyberpunk «${c.n}», de Daniel Deyan para Gloria Alcivar`;
 $("lbk").textContent=kick;$("lbt").textContent=title;$("lbp").textContent=text;if(!lb.open)lb.showModal();$("lbx").focus()}
$("lbx").onclick=$("lbclose").onclick=()=>lb.close();
lb.addEventListener("click",e=>{if(e.target===lb)lb.close()});
$("gifts").addEventListener("click",e=>{const b=e.target.closest(".see");if(!b)return;const i=+b.dataset.card,ci=GCARD[i];openCard(ci,"TARJETA "+(ci+1)+" DE 6",GIFTS[i].t,GIFTS[i].p)});
/* galería del paso 4 */
let SEL=0;
$("thumbs").innerHTML=CARDS.map((c,i)=>`<button type="button" data-t="${i}" aria-pressed="${i===SEL}" aria-label="Ver tarjeta ${i+1}: ${c.n}"><img src="${CMIN(c.k)}" alt="" width="800" height="450" loading="lazy"></button>`).join("");
function pick(i){SEL=i;const c=CARDS[i];$("pimg").src=CIMG(c.k);$("pimg").alt=`Tarjeta de Navidad cyberpunk «${c.n}», de Daniel Deyan para Gloria Alcivar`;$("pname").textContent=`${i+1} / 6 · ${c.n}`;
 document.querySelectorAll("#thumbs button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.t===i));$("dlmsg").textContent=""}
pick(SEL);
$("thumbs").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b){pick(+b.dataset.t);tone(880,0,.05,"square",.03)}});
$("dl").onclick=()=>saveCard(CARDS[SEL].k,$("dlmsg"),$("dl"));
$("dlall").onclick=async()=>{const b=$("dlall"),m=$("dlmsg");b.disabled=true;m.textContent="Empaquetando tus 6 tarjetas…";
 try{const files=[];for(const [i,c] of CARDS.entries())files.push({name:`${i+1}-tarjeta-${c.k}.jpg`,data:new Uint8Array(await (await getBlob(c.k)).arrayBuffer())});
  await (DL||direct).save({filename:"tarjetas-navidad-gloria-alcivar.zip",data:zip(files)});m.textContent="¡Listo! Tus 6 tarjetas se descargaron.";chime();const q=b.getBoundingClientRect();confetti(q.left+q.width/2,q.top,90)}
 catch(err){m.textContent=err&&err.code==="declined"?"Descarga cancelada.":"No se pudo descargar. Intenta otra vez."}finally{b.disabled=false}};

/* ---------- NAVEGACIÓN POR PASOS ---------- */
const ORDER=["inicio","juego","regalos","tarjeta"],LBL=["Inicio","Juego","Regalos","Tarjetas"];
const ICO=["M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7Z","M4 17h16M6 17l2-6h8l2 6M9 11V7h6v4","M4 9h16v11H4ZM3 6h18v3H3ZM12 6v14","M3 6h18v12H3ZM3 6l9 7 9-7"];
var STEP="inicio";const seen=new Set();
let MAXI=0;
const canNext=ix=>ix===1||(ix===2&&WON)||(ix===3&&opened>=6);
function gate(){$("jueNext").disabled=!WON;$("regNext").disabled=opened<6;$("jstat").textContent=WON?"¡REGALOS DESBLOQUEADOS!":"GANA LA CARRERA PARA DESBLOQUEAR LOS REGALOS"}
const LOCK="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5Z";
function renderSteps(){const ci=ORDER.indexOf(STEP);$("steps").innerHTML=ORDER.map((k,i)=>{const done=i<ci||(i<=MAXI&&i!==ci),cur=i===ci,hid=i>MAXI;
 return `<span class="st${cur?" cur":""}${hid?" lock":""}${done&&!cur?" done":""}" ${cur?'aria-current="step"':""}><b>0${i+1}</b><span>${LBL[i]}</span><svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="${hid?LOCK:ICO[i]}"/></svg>${done&&!cur?"<small>✓</small>":""}</span>`}).join("");
 $("prg").style.width=(ci+1)/4*100+"%"}
function go(k,fromHash){if(!ORDER.includes(k))k="inicio";let ix=ORDER.indexOf(k);if(ix>MAXI&&(fromHash||ix>MAXI+1||!canNext(ix))){ix=MAXI;k=ORDER[ix]}MAXI=Math.max(MAXI,ix);const changed=k!==STEP;STEP=k;seen.add(k);
 document.querySelectorAll(".scr").forEach(s=>{const on=s.id==="s-"+k;if(on&&changed){s.classList.remove("on");void s.offsetWidth}s.classList.toggle("on",on)});renderSteps();
 if(location.hash!=="#"+k){try{history.replaceState(null,"","#"+k)}catch(e){}}
 if(changed)tone(520,0,.05,"square",.025);
 if(k==="juego"&&!gRaf&&G&&!G.paused){G.sp=MAXS*.5;render();G.sp=0}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(b.dataset.go)});
document.querySelectorAll(".pv").forEach(p=>p.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go(p.dataset.go)}}));
addEventListener("hashchange",()=>go(location.hash.slice(1),true));
go("inicio",true);try{history.replaceState(null,"","#inicio")}catch(e){}
(document.fonts?Promise.all([document.fonts.load('700 60px "Chakra Petch"'),document.fonts.load('400 60px "Kaushan Script"'),document.fonts.ready]).catch(()=>{}):Promise.resolve()).then(()=>{if(!gRaf&&G){G.sp=MAXS*.5;render();G.sp=0}});

/* ---------- CIUDAD NOCTURNA (fondo estilo póster) ---------- */
{const c=document.getElementById("city");if(c){const g=c.getContext("2d");let W=0,H=0,bg=null,drops=[],cars=[],blinks=[],t=0,last=0;
const R=(a,b)=>a+Math.random()*(b-a);
function build(){W=c.width=innerWidth;H=c.height=innerHeight;bg=document.createElement("canvas");bg.width=W;bg.height=H;const b=bg.getContext("2d");
 const sk=b.createLinearGradient(0,0,0,H);sk.addColorStop(0,"#06121a");sk.addColorStop(.45,"#11262e");sk.addColorStop(.75,"#0c1a20");sk.addColorStop(1,"#060d11");b.fillStyle=sk;b.fillRect(0,0,W,H);
 const hz=b.createRadialGradient(W/2,H*.62,10,W/2,H*.62,W*.6);hz.addColorStop(0,"rgba(80,200,190,.16)");hz.addColorStop(1,"rgba(0,0,0,0)");b.fillStyle=hz;b.fillRect(0,0,W,H);
 blinks=[];
 const layer=(hMin,hMax,top,bot,win,dens)=>{let x=-20;while(x<W+20){const w=R(38,120)*(W/1440+.42),h=R(hMin,hMax)*H,y=H-h;
  const face=b.createLinearGradient(x,y,x+w,H);face.addColorStop(0,top);face.addColorStop(1,bot);b.fillStyle=face;b.fillRect(x,y,w,h);
  b.fillStyle="rgba(190,220,230,.13)";b.fillRect(x,y,Math.max(1.5,w*.025),h);
  b.fillStyle="rgba(0,0,0,.35)";b.fillRect(x+w-2,y,2,h);
  if(Math.random()<.4){b.fillStyle=bot;b.fillRect(x+w*.38,y-h*.07,w*.22,h*.07);b.fillStyle="rgba(190,220,230,.1)";b.fillRect(x+w*.38,y-h*.07,2,h*.07)}
  const gap=Math.max(5,w/9),rows=7;
  for(let yy=y+10;yy<H-6;yy+=rows)for(let xx=x+5;xx<x+w-5;xx+=gap)if(Math.random()<dens){const lit=win[Math.random()*win.length|0];
   b.fillStyle=lit;b.globalAlpha=.35;b.fillRect(xx-1,yy-1,gap*.62,4.4);b.globalAlpha=1;b.fillStyle=lit;b.fillRect(xx,yy,Math.max(2,gap*.42),2.6)}
  if(Math.random()<.28){const sc=Math.random()<.5?"#ff2a9d":"#00e5ff",sx=x+w*R(.12,.7),sy=y+h*R(.08,.45);b.save();b.shadowColor=sc;b.shadowBlur=18;b.fillStyle=sc;b.globalAlpha=.8;b.fillRect(sx,sy,R(4,8),R(22,64));b.restore()}
  if(Math.random()<.45)blinks.push([x+w/2,y-4-(Math.random()<.3?h*.07:0),R(0,6)]);
  x+=w+R(1,8)}};
 layer(.34,.72,"#1a3038","#070d12",["rgba(255,206,120,.7)","rgba(140,230,255,.55)","rgba(255,130,170,.45)"],.16);
 layer(.16,.46,"#102028","#05090c",["rgba(255,214,140,.95)","rgba(170,245,255,.85)","rgba(255,255,255,.7)"],.28);
 const wet=document.createElement("canvas");wet.width=W;wet.height=H;wet.getContext("2d").drawImage(bg,0,0);
 const road=H*.72;b.save();b.globalAlpha=.34;b.translate(0,road*2);b.scale(1,-1);b.drawImage(wet,0,road*.2,W,H*.42,0,road*.2,W,H*.42);b.restore();
 const fg=b.createLinearGradient(0,road,0,H);fg.addColorStop(0,"rgba(8,14,18,.05)");fg.addColorStop(.35,"rgba(6,10,14,.45)");fg.addColorStop(1,"rgba(4,7,9,.82)");b.fillStyle=fg;b.fillRect(0,road,W,H-road);
 b.strokeStyle="rgba(180,220,230,.08)";b.lineWidth=1;for(let i=0;i<5;i++){const yy=road+18+i*16;b.beginPath();b.moveTo(0,yy);b.lineTo(W,yy+8);b.stroke()}
 drops=Array.from({length:Math.min(260,W*H/7000|0)},()=>({x:R(0,W),y:R(0,H),v:R(9,15),l:R(10,22)}));
 cars=Array.from({length:5},(_,i)=>({y:R(.12,.55)*H,x:R(-200,W),v:R(.6,1.6)*(i%2?1:-1)*(W/1440+.3),s:R(.6,1.1),d:i===4}));
 draw();}
function car(o){g.save();g.translate(o.x,o.y);const dir=Math.sign(o.v);g.scale(o.s*dir,o.s);
 if(o.d){g.strokeStyle="#2a3238";g.lineWidth=3;g.beginPath();g.moveTo(-18,0);g.lineTo(18,0);g.stroke();g.fillStyle="#1a2228";g.fillRect(-7,-3,14,8);g.fillStyle=(t/20|0)%2?"#ff2a4d":"#3a0a12";g.beginPath();g.arc(0,6,2.5,0,7);g.fill();g.restore();return}
 const tr=g.createLinearGradient(-90,0,-26,0);tr.addColorStop(0,"rgba(120,220,255,0)");tr.addColorStop(1,"rgba(150,235,255,.65)");g.fillStyle=tr;g.fillRect(-90,-3,64,6);
 g.fillStyle="#1d252c";g.beginPath();g.moveTo(-28,-6);g.lineTo(10,-10);g.lineTo(30,-2);g.lineTo(28,6);g.lineTo(-28,6);g.closePath();g.fill();
 g.fillStyle="#3b454e";g.fillRect(-4,-9,16,4);g.fillStyle="#ff2a4d";g.shadowColor="#ff2a4d";g.shadowBlur=10;g.fillRect(-30,-4,4,6);g.fillStyle="#cfffff";g.shadowColor="#9ff";g.fillRect(27,-1,4,3);g.restore()}
function draw(){g.drawImage(bg,0,0);
 for(const b of blinks){const on=Math.sin(t/18+b[2])>.2;if(on){g.fillStyle="#ff2a3c";g.shadowColor="#ff2a3c";g.shadowBlur=8;g.fillRect(b[0]-1.5,b[1]-1.5,3,3)}}g.shadowBlur=0;
 for(const o of cars)car(o);
 g.strokeStyle="rgba(170,215,230,.22)";g.lineWidth=1;g.beginPath();for(const d of drops){g.moveTo(d.x,d.y);g.lineTo(d.x-d.l*.25,d.y+d.l)}g.stroke()}
function step(ts){requestAnimationFrame(step);if(document.hidden||ts-last<33)return;last=ts;t++;
 for(const d of drops){d.y+=d.v;d.x-=d.v*.25;if(d.y>H){d.y=-20;d.x=R(0,W+60)}}
 for(const o of cars){o.x+=o.v;if(o.v>0&&o.x>W+120){o.x=-120;o.y=R(.12,.55)*H}if(o.v<0&&o.x<-120){o.x=W+120;o.y=R(.12,.55)*H}}
 draw()}
build();let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(build,150)});
if(!RM)requestAnimationFrame(step)}}
