// 10 palabras clave del nacimiento de Jesús.
//  k = palabra clave · a = otras formas aceptadas · s = "La Navidad significa…" (una palabra)
//  v/vr = versículo-pista (con la palabra en blanco) y su cita · q = pregunta de la pista
//  r/d/e = cita, explicación y reflexión adventista que se muestran al acertar
const BLANK='______';
const ITEMS=[
 {id:'p1',k:'Belén',a:['belen','bethlehem'],s:'Promesa',
  v:`“Pero tú, ${BLANK} Efrata, pequeña para estar entre las familias de Judá, de ti me saldrá el que será Señor en Israel.”`,vr:'Miqueas 5:2',q:'¿Qué ciudad?',
  r:'Miqueas 5:2',
  d:'Siete siglos antes, Dios anunció que el Gobernante eterno nacería en la pequeña Belén. Cristo nació en el lugar y tiempo exactos: Dios cumple su palabra.',
  e:'La Navidad nos recuerda que la Biblia es fiel y que sus profecías se cumplen.'},
 {id:'p2',k:'Ángel',a:['angel','angeles','gabriel','arcangel'],s:'Anuncio',
  v:`“Al sexto mes, el ${BLANK} Gabriel fue enviado por Dios a una ciudad de Galilea, llamada Nazaret, a una virgen desposada con un varón…”`,vr:'Lucas 1:26-27',q:'¿Qué mensajero?',
  r:'Lucas 1:26-33',
  d:'Gabriel, el ángel que está en la presencia de Dios, anunció a María que daría a luz al Hijo del Altísimo, y que se llamaría Jesús: “Jehová salva”.',
  e:'El cielo entero participó del plan de salvación; el Hijo de Dios se hizo uno de nosotros.'},
 {id:'p3',k:'María',a:['maria','virgen maria'],s:'Fe',
  v:'“He aquí la sierva del Señor; hágase conmigo conforme a tu palabra.”',vr:'Lucas 1:38',q:'¿Quién lo dijo?',
  r:'Lucas 1:38',
  d:'Una joven humilde respondió con fe y obediencia, y fue instrumento de Dios para traer al Salvador al mundo.',
  e:'Los adventistas honramos su ejemplo de fe, sin darle culto: solo Cristo es el Mediador (1 Timoteo 2:5).'},
 {id:'p4',k:'José',a:['jose','san jose'],s:'Obediencia',
  v:`“Despertando ${BLANK} del sueño, hizo como el ángel del Señor le había mandado, y recibió a su mujer.”`,vr:'Mateo 1:24',q:'¿Quién despertó?',
  r:'Mateo 1:19-24',
  d:'José obedeció al ángel, recibió a María como su esposa y protegió al niño. Por él, Jesús tuvo el linaje real prometido a David.',
  e:'Nos enseña a obedecer a Dios aun cuando no entendemos todo el plan.'},
 {id:'p5',k:'Posada',a:['posada','meson','establo','portal','hospedaje','hostal','albergue'],s:'Humildad',
  v:`“…y lo envolvió en pañales, y lo acostó en [...], porque no había lugar para ellos en el ${BLANK}.”`,vr:'Lucas 2:7',q:'¿Qué lugar?',
  r:'Lucas 2:7',
  d:'No había lugar en el mesón. El Rey del universo nació en un establo sencillo, lejos de palacios y de honores.',
  e:'Jesús escogió la humildad desde su primer día: “siendo rico, se hizo pobre” (2 Corintios 8:9).'},
 {id:'p6',k:'Pesebre',a:['pesebre','pecebre','cuna','comedero'],s:'Provisión',
  v:`“Esto os servirá de señal: Hallaréis al niño envuelto en pañales, acostado en un ${BLANK}.”`,vr:'Lucas 2:12',q:'¿Dónde estaba acostado?',
  r:'Lucas 2:7, 12',
  d:'“Lo envolvió en pañales y lo acostó en un pesebre”. Esa fue la señal para reconocer al Salvador.',
  e:'Un comedero de animales fue la primera cuna del “Pan de vida” (Juan 6:35).'},
 {id:'p7',k:'Jesús',a:['jesus','emmanuel','emanuel','nino jesus','nino','salvador','mesias','cristo'],s:'Amor',
  v:`“Dará a luz un hijo, y llamarás su nombre ${BLANK}, porque él salvará a su pueblo de sus pecados.”`,vr:'Mateo 1:21',q:'¿Qué nombre?',
  r:'Isaías 7:14 · Mateo 1:23 · Lucas 2:11',
  d:'“Os ha nacido hoy un Salvador, que es Cristo el Señor”. Dios se hizo carne y habitó entre nosotros.',
  e:'Vino para vivir la vida que nosotros no pudimos vivir, morir por nuestros pecados y volver por nosotros.'},
 {id:'p8',k:'Estrella',a:['estrella','estrella de oriente','estrella de belen','lucero'],s:'Guía',
  v:`“¿Dónde está el rey de los judíos, que ha nacido? Porque su ${BLANK} hemos visto en el oriente, y venimos a adorarle.”`,vr:'Mateo 2:2',q:'¿Qué vieron en el oriente?',
  r:'Mateo 2:2, 9-10',
  d:'Una estrella guió a los magos hasta Jesús. Dios usa señales para llevar a todos —también a los de lejos— a su Hijo.',
  e:'Hoy la Biblia es la lámpara que nos guía hasta Cristo (Salmo 119:105).'},
 {id:'p9',k:'Pastores',a:['pastores','pastor','pastorcitos','ovejas'],s:'Gozo',
  v:`“Había ${BLANK} en la misma región, que velaban y guardaban las vigilias de la noche sobre su rebaño.”`,vr:'Lucas 2:8',q:'¿Quiénes?',
  r:'Lucas 2:8-20',
  d:'Los primeros en oír las buenas nuevas fueron humildes pastores. Un coro de ángeles cantó: “Gloria a Dios en las alturas, y en la tierra paz”.',
  e:'La buena noticia es para todos; los primeros evangelistas fueron pastores que contaron lo que habían visto.'},
 {id:'p10',k:'Reyes Magos',a:['reyes magos','magos','reyes','sabios','reyes de oriente','magos de oriente','los tres reyes'],s:'Adoración',
  v:'“…y postrándose, lo adoraron; y abriendo sus tesoros, le ofrecieron presentes: oro, incienso y mirra.”',vr:'Mateo 2:11',q:'¿Quiénes lo hicieron?',
  r:'Mateo 2:1-2, 11',
  d:'Sabios de oriente adoraron al niño y le ofrecieron oro, incienso y mirra: realeza, divinidad y sacrificio. Llegaron algún tiempo después, a la casa.',
  e:'El mejor regalo que podemos dar a Jesús es nuestro corazón entregado. Él es digno de adoración.'}
];

const $=id=>document.getElementById(id);
const found=new Set();   // índices descubiertos
const order=[];          // orden en que se descubrieron
let hintsUsed=0, hintIdx=null, hintLevel=0;

/* ---------- Comparación tolerante ---------- */
// minúsculas, sin tildes, sin artículos ni signos
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[^a-z0-9ñ ]/g,' ').split(/\s+/)
  .filter(w=>w&&!['el','la','los','las','un','una','de','del','al'].includes(w)).join(' ');
function lev(a,b){ // distancia de Levenshtein
  const d=Array.from({length:a.length+1},(_,i)=>[i]);
  for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[a.length][b.length];
}
function match(q){
  if(!q)return -1;
  // 1) exacto (ya sin tildes ni artículos)
  let i=ITEMS.findIndex(it=>it.a.some(x=>norm(x)===q));
  if(i>=0)return i;
  // 2) tolerante a errores de tecleo (1 letra en palabras de 5+, 2 en palabras de 9+)
  const tol=q.length>=9?2:q.length>=5?1:0;
  if(tol){
    let best=-1,bd=99;
    ITEMS.forEach((it,n)=>it.a.forEach(x=>{
      const t=norm(x);if(Math.abs(t.length-q.length)>tol)return;
      const dd=lev(q,t);if(dd<=tol&&dd<bd){bd=dd;best=n}
    }));
    return best;
  }
  return -1;
}

/* ---------- Pantalla ---------- */
// panel "La Navidad significa…"
const meanings=$('meanings');
ITEMS.forEach((it,i)=>{
  const d=document.createElement('div');d.className='m';d.id='m'+i;
  d.innerHTML='<b>?</b><small>·</small>';meanings.appendChild(d);
});

function render(){
  const n=found.size;
  $('n').textContent=n;
  $('fill').style.width=n*10+'%';
  ITEMS.forEach((it,i)=>{
    const on=found.has(i);
    $(it.id).classList.toggle('show',on);
    const m=$('m'+i);m.classList.toggle('on',on);
    m.innerHTML=on?`<b>${it.s}</b><small>${it.k}</small>`:'<b>?</b><small>·</small>';
  });
  $('final').classList.toggle('on',n===10);
  $('form').style.display=n===10?'none':'block';
  meanings.parentElement.style.display=n===10?'none':'';
  if(n===10){
    $('finalWords').textContent=ITEMS.map(it=>it.s).join(' · ');
    $('finalHints').textContent=hintsUsed===0?'¡Sin usar ninguna pista!':`Pistas usadas: ${hintsUsed}`;
  }
}
function showCard(i){
  const it=ITEMS[i];
  $('cardBox').innerHTML=`<div class="card"><div class="sig">La Navidad significa… <b>${it.s}</b></div><h3>${found.size}. ${it.k}</h3><div class="ref">📖 ${it.r}</div><p>${it.d}</p><p class="egw">✦ ${it.e}</p></div>`;
}

/* ---------- Botón de pista ---------- */
const unfound=()=>ITEMS.map((_,i)=>i).filter(i=>!found.has(i));
function giveHint(){
  const left=unfound();if(!left.length)return;
  if(hintIdx===null||found.has(hintIdx)){hintIdx=left[0];hintLevel=1}
  else if(hintLevel===1){hintLevel=2}
  else{hintIdx=left[(left.indexOf(hintIdx)+1)%left.length];hintLevel=1}
  hintsUsed++;
  const it=ITEMS[hintIdx];
  const extra=hintLevel===2?`<div class="letter">Empieza con la letra «${it.k[0]}» · ${it.k.replace(/\s/g,'').length} letras</div>`:'';
  $('cardBox').innerHTML=`<div class="card hint"><div class="sig">💡 Pista ${hintsUsed}</div><p class="verse">${it.v}</p><div class="ref">📖 ${it.vr} — ${it.q}</div>${extra}</div>`;
  $('msg').textContent='';
  $('word').focus();
}
$('hintBtn').addEventListener('click',giveHint);

/* ---------- Enviar palabra ---------- */
$('form').addEventListener('submit',e=>{
  e.preventDefault();
  const msg=$('msg');msg.textContent='';
  const q=norm($('word').value);
  if(!q){msg.textContent='Escribe una palabra clave o pulsa 💡 Pista.';return}
  const i=match(q);
  if(i<0){msg.textContent='Esa no es… ¡inténtalo de nuevo o pide una pista!';shake();return}
  if(found.has(i)){msg.textContent=`“${ITEMS[i].k}” ya está en el pesebre. Busca otra.`;return}
  found.add(i);order.push(i);
  if(hintIdx===i){hintIdx=null;hintLevel=0}
  $('word').value='';
  render();showCard(i);
  if(found.size===10)burst();
  $('word').focus();
});
function shake(){const w=$('word');w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake')}
$('reset').onclick=()=>{found.clear();order.length=0;hintsUsed=0;hintIdx=null;hintLevel=0;$('cardBox').innerHTML='';$('msg').textContent='';render();$('word').focus()};
render();

/* ---------- Nieve y confeti ---------- */
const cv=$('snow'),cx=cv.getContext('2d');let flakes=[];
function size(){cv.width=innerWidth;cv.height=innerHeight}
addEventListener('resize',size);size();
for(let i=0;i<110;i++)flakes.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.6+.8,s:Math.random()*.8+.3,d:Math.random()*6});
let parts=[];
function burst(){for(let i=0;i<160;i++)parts.push({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*14,vy:Math.random()*-12-2,c:['#f7c948','#c0392b','#1e6b46','#fff'][i%4],l:120})}
function tick(t){
  cx.clearRect(0,0,cv.width,cv.height);
  cx.fillStyle='rgba(255,255,255,.85)';
  flakes.forEach(f=>{f.y+=f.s;f.x+=Math.sin(t/1000+f.d)*.4;if(f.y>cv.height){f.y=-5;f.x=Math.random()*cv.width}
    cx.beginPath();cx.arc(f.x,f.y,f.r,0,7);cx.fill()});
  parts=parts.filter(p=>p.l-->0);
  parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;cx.fillStyle=p.c;cx.fillRect(p.x,p.y,6,9)});
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
