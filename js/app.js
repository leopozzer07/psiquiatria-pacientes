/* Psiquiatría by Corina · lógica de la app (SPA con rutas por hash) */
(function(){
'use strict';
const VERSION = '1.2.0';
// Versión solo pacientes: se activa con js/config.js (window.APP_MODO = 'pacientes')
const SOLO_PAC = window.APP_MODO === 'pacientes';
const $ = s => document.querySelector(s);
const view = $('#view');
let cleanup = null; // función para detener timers al cambiar de pantalla

/* ---------- Íconos (trazos propios, 24x24) ---------- */
const P = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
 home:P('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'),
 heart:P('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
 steth:P('<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v2a5 5 0 0 0 10 0v-1"/><circle cx="20" cy="12" r="2"/>'),
 phone:P('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
 alert:P('<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><path d="M12 18v.01"/>'),
 wind:P('<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h16a3 3 0 1 1-3 3"/><path d="M3 16h7"/>'),
 book:P('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'),
 pill:P('<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.3 8.6l5.2 6.9"/>'),
 chart:P('<path d="M4 20V11"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M2 20h20"/>'),
 flow:P('<rect x="8" y="2" width="8" height="5" rx="1"/><rect x="2" y="17" width="8" height="5" rx="1"/><rect x="14" y="17" width="8" height="5" rx="1"/><path d="M12 7v5"/><path d="M6 17v-3h12v3"/>'),
 chat:P('<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.6A8 8 0 1 1 21 12z"/>'),
 shield:P('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
 law:P('<path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/>'),
 info:P('<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.01"/>'),
 back:P('<path d="M15 18l-6-6 6-6"/>'),
 chev:P('<path d="M9 6l6 6-6 6"/>'),
 search:P('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
 plan:P('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 10h6"/><path d="M9 14h6"/><path d="M9 18h3"/>'),
 lotus:P('<circle cx="12" cy="5.5" r="2.5"/><path d="M5 20c1-5 4-8 7-8s6 3 7 8"/><path d="M3 20h18"/><path d="M8.5 15.5l3.5 2 3.5-2"/>'),
 plant:P('<path d="M12 21v-9"/><path d="M12 12c0-4 3-7 7-7 0 4-3 7-7 7z"/><path d="M12 14c0-3-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5z"/>'),
 buoy:P('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M4.9 4.9l4.3 4.3"/><path d="M14.8 14.8l4.3 4.3"/><path d="M14.8 9.2l4.3-4.3"/><path d="M4.9 19.1l4.3-4.3"/>'),
 eye:P('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
 timer:P('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M9 2h6"/>'),
 muscle:P('<path d="M4 15c2-6 6-9 10-9 2 0 3 1 3 2.5S15.5 11 14 11c3 0 6 2 6 5s-3 5-8 5c-4 0-7-2-8-6z"/>'),
 wave:P('<path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 7c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>')
};
const LOGO = `<svg class="logo" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="rgba(255,255,255,.16)"/><path d="M32 13c5 6 7.5 12 7.5 18.5S36.5 43 32 45.5c-4.5-2.5-7.5-7.5-7.5-14S27 19 32 13z" fill="#fff"/><path d="M13 25.5c7.5 0 12.5 3.2 15.5 8.2 2 3.6 3.2 7.6 3.5 11.8-6.5 0-11.5-2.3-14.6-6.3S13 30 13 25.5z" fill="#FFCB98"/><path d="M51 25.5c-7.5 0-12.5 3.2-15.5 8.2-2 3.6-3.2 7.6-3.5 11.8 6.5 0 11.5-2.3 14.6-6.3S51 30 51 25.5z" fill="#FFCB98"/><path d="M13 49.5c6.5 2.2 12.8 2 19-1 6.2 3 12.5 3.2 19 1" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;

/* ---------- Utilidades ---------- */
const store = {
 get(k,d){ try{ const v=localStorage.getItem(k); return v===null?d:JSON.parse(v);}catch(e){return d;} },
 set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};
function toast(msg){ const t=document.createElement('div'); t.className='toast'; t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),1800); }
const fillNota = h => h.replace(/{{NOTA}}/g, window.TRAT_NOTA).replace(/{{DSM}}/g, window.DSM_NOTA);
const li = (href, title, sub, icon, cls) => `<a class="li" href="${href}"><div class="lic ${cls||''}">${icon||''}</div><div class="lt"><b>${title}</b>${sub?`<small class="muted">${sub}</small>`:''}</div><span class="chev">${I.chev}</span></a>`;
const tile = (href, title, sub, icon, cls) => `<a class="tile ${cls||''}" href="${href}"><div class="ti">${icon}</div><b>${title}</b><span>${sub}</span></a>`;
const acc = (t, h, open) => `<details class="acc"${open?' open':''}><summary><span class="dot"></span>${t}</summary><div class="acc-b">${h}</div></details>`;
const initials = s => s.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ ]/g,'').split(' ').filter(w=>w.length>2).slice(0,2).map(w=>w[0].toUpperCase()).join('') || s.slice(0,2).toUpperCase();

function setTop(title, sub, showBack){
 $('#tbTitle').textContent = title;
 $('#tbSub').textContent = sub || '';
 $('#tbBack').style.visibility = showBack ? 'visible' : 'hidden';
}
function setNav(sec){
 if(SOLO_PAC){ const h=location.hash; sec = (!h||h==='#/'||h==='#')?'home':(h==='#/p/t'||h.startsWith('#/p/t/'))?'temas':h.startsWith('#/p/calma')?'calma':h.startsWith('#/sos')?'sos':''; }
 document.querySelectorAll('.bnav a').forEach(a=>a.classList.toggle('on', a.dataset.sec===sec));
}
function render(html){ view.innerHTML = html; view.style.animation='none'; void view.offsetWidth; view.style.animation=''; window.scrollTo(0,0); }
function searchBox(ph){ return `<div class="search">${I.search}<input id="q" type="search" placeholder="${ph}" autocomplete="off"></div>`; }
function bindSearch(){ const q=$('#q'); if(!q) return; q.addEventListener('input',()=>{ const v=q.value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''); document.querySelectorAll('[data-s]').forEach(el=>{ el.style.display = el.dataset.s.includes(v)?'':'none'; }); }); }
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');

/* ---------- Pantallas ---------- */
function home(){
 if(SOLO_PAC) return homePac();
 setTop('Psiquiatría by Corina','Salud mental basada en evidencia',false); setNav('home');
 render(`
 <div class="hero">${LOGO}<h1>Psiquiatría<br>by Corina</h1><p>Información clara y confiable sobre salud mental para pacientes, familias y profesionales.</p></div>
 <a class="role pac" href="#/p"><div class="ri">${I.heart}</div><div><h3>Pacientes y familias</h3><p>Entender lo que pasa, calmarse, saber cuándo pedir ayuda.</p></div><span class="chev">${I.chev}</span></a>
 <a class="role med" href="#/m"><div class="ri">${I.steth}</div><div><h3>Profesionales de la salud</h3><p>DSM-5-TR, escalas, algoritmos y comunicación clínica.</p></div><span class="chev">${I.chev}</span></a>
 <div class="section-label">Acceso rápido</div>
 <div class="tiles">
 ${tile('#/p/calma','Calmarte ahora','Respiración guiada y anclaje',I.wind,'o')}
 ${tile('#/sos','Ayuda urgente','Teléfonos 24 h y guardias',I.buoy,'r')}
 </div>
 <div class="callout info" style="margin-top:16px"><div class="ct">${I.info} Información educativa</div>Esta app no reemplaza la consulta con un profesional. Si estás en riesgo, llamá al <b>107</b> o al <b>911</b>, o andá a la guardia más cercana.</div>
 <p class="footer-note"><a href="#/acerca">Acerca de la app y fuentes</a> · v${VERSION}</p>`);
}

/* Inicio de la versión solo pacientes */
function homePac(){
 setTop('Psiquiatría by Corina','Salud mental para pacientes y familias',false); setNav('home');
 render(`
 <div class="hero">${LOGO}<h1>Psiquiatría<br>by Corina</h1><p>Información clara y confiable sobre salud mental, para vos y tu familia.</p></div>
 <div class="dh"><span class="tag">Bienvenida/o</span><h2>Estás en un lugar seguro</h2><p>Pedir ayuda es una forma de cuidarte. Acá vas a encontrar información para entender lo que te pasa (o le pasa a alguien que querés) y herramientas para los momentos difíciles.</p></div>
 <div class="tiles">
 ${tile('#/p/t','Entender los trastornos','Explicados en lenguaje simple',I.book)}
 ${tile('#/p/calma','Calmarte ahora','Ansiedad y ataques de pánico',I.wind,'o')}
 ${tile('#/p/alarma','¿Cuándo ir a la guardia?','Señales de alarma',I.alert,'r')}
 ${tile('#/p/tratamiento','Sobre el tratamiento','Qué esperar y tus derechos',I.plant,'g')}
 ${tile('#/p/plan','Mi plan de seguridad','Para tener a mano en una crisis',I.plan)}
 ${tile('#/sos','Líneas de ayuda','Teléfonos gratuitos',I.phone,'r')}
 </div>
 <div class="callout info" style="margin-top:16px"><div class="ct">${I.info} Información educativa</div>Esta app no reemplaza la consulta con un profesional. Si estás en riesgo, llamá al <b>107</b> o al <b>911</b>, o andá a la guardia más cercana.</div>
 <p class="footer-note"><a href="#/acerca">Acerca de la app y fuentes</a> · v${VERSION}</p>`);
}

/* ===== PACIENTES ===== */
function pacHome(){
 setTop('Pacientes y familias','Para entender y cuidarse',true); setNav('p');
 render(`
 <div class="dh"><span class="tag">Bienvenida/o</span><h2>Estás en un lugar seguro</h2><p>Pedir ayuda es una forma de cuidarte. Acá vas a encontrar información para entender lo que te pasa (o le pasa a alguien que querés) y herramientas para los momentos difíciles.</p></div>
 <div class="tiles">
 ${tile('#/p/t','Entender los trastornos','Explicados en lenguaje simple',I.book)}
 ${tile('#/p/calma','Calmarte ahora','Ansiedad y ataques de pánico',I.wind,'o')}
 ${tile('#/p/alarma','¿Cuándo ir a la guardia?','Señales de alarma',I.alert,'r')}
 ${tile('#/p/tratamiento','Sobre el tratamiento','Qué esperar y tus derechos',I.plant,'g')}
 ${tile('#/p/plan','Mi plan de seguridad','Para tener a mano en una crisis',I.plan)}
 ${tile('#/sos','Líneas de ayuda','Teléfonos gratuitos',I.phone,'r')}
 </div>`);
}
function pacTrastornos(){
 setTop('Entender los trastornos','Según DSM-5-TR, en lenguaje claro',true); setNav('p');
 render(searchBox('Buscar (ej: ansiedad, sueño)…') + `<div class="list">${window.PAC_TRASTORNOS.map(t=>`<div data-s="${norm(t.nombre+' '+t.sub+' '+t.resumen)}">${li('#/p/t/'+t.id,t.nombre,t.resumen,initials(t.nombre))}</div>`).join('')}</div>
 <p class="footer-note">La información es educativa y no permite hacer un autodiagnóstico.</p>`);
 bindSearch();
}
function pacTrastorno(id){
 const t = window.PAC_TRASTORNOS.find(x=>x.id===id); if(!t) return notFound();
 setTop(t.nombre, t.sub, true); setNav('p');
 render(`<div class="dh"><span class="tag">${t.sub}</span><h2>${t.nombre}</h2><p>${t.resumen}</p></div>
 ${t.secciones.map((s,i)=>acc(s.t, fillNota(s.h), i<2)).join('')}
 <div class="callout orange"><div class="ct">${I.heart} Si algo de esto te resuena</div>Consultá con tu médico de cabecera o con un psiquiatra. Con un diagnóstico adecuado, la mayoría de estos cuadros mejora.</div>`);
}

/* --- Calma --- */
function calmaHome(){
 setTop('Calmarte ahora','Herramientas para la ansiedad',true); setNav('p');
 render(`<div class="dh"><span class="tag">Respirá</span><h2>Estás a salvo en este momento</h2><p>Elegí una herramienta. Ninguna es mágica, pero practicarlas seguido hace que funcionen mejor cuando más las necesitás.</p></div>
 <div class="list">
 ${li('#/p/calma/panico','Tengo un ataque de pánico ahora','Guía paso a paso',I.alert,'o')}
 ${li('#/p/calma/respiracion','Respiración guiada','Con círculo animado',I.wind)}
 ${li('#/p/calma/anclaje','Anclaje 5-4-3-2-1','Volver al presente con los sentidos',I.eye)}
 ${li('#/p/calma/meditacion','Meditación de 3 minutos','Espacio de respiración guiado',I.lotus)}
 ${li('#/p/calma/relajacion','Relajación muscular breve','Tensar y soltar',I.muscle)}
 ${li('#/p/calma/ola','Surfear la ola','Para emociones intensas o impulsos',I.wave)}
 </div>
 <div class="callout warn"><div class="ct">${I.alert} Si los síntomas son nuevos</div>Un primer episodio de dolor de pecho, falta de aire o palpitaciones requiere consulta médica para descartar otras causas.</div>`);
}
function calmaPanico(){
 setTop('Ataque de pánico','Guía paso a paso',true); setNav('p');
 render(`<div class="hero" style="padding:18px"><h2 style="color:#fff;margin:0 0 6px">Esto es un ataque de pánico.</h2><p>Es muy incómodo, pero <b style="color:#fff">no es peligroso</b>. Tu cuerpo activó una falsa alarma. Va a bajar, como siempre baja.</p></div>
 <ol class="steps">
 <li><b>No luches contra las sensaciones.</b> Dejalas estar. Decite: "Es solo ansiedad, puedo dejar que esté".</li>
 <li><b>Hacé que la exhalación dure más que la inhalación.</b> Inhalá por la nariz contando hasta 4, exhalá por la boca, lento, contando hasta 6.<br><a class="btn ghost" style="margin-top:8px" href="#/p/calma/respiracion">Abrir respiración guiada</a></li>
 <li><b>Apoyá los pies en el piso</b> y sentí el peso de tu cuerpo en la silla o el suelo.</li>
 <li><b>Nombrá</b> 5 cosas que ves, 4 que podés tocar, 3 que escuchás, 2 que olés y 1 que saboreás.</li>
 <li><b>Si estás en un lugar seguro, quedate.</b> Escapar alivia en el momento pero le enseña al cerebro que había peligro.</li>
 <li><b>Observá la ola</b>: los síntomas suben, llegan a un pico y bajan, en general en 10 a 30 minutos.</li>
 <li><b>Cuando pase, reconocé lo que hiciste:</b> atravesaste una crisis.</li>
 </ol>
 <div class="callout danger"><div class="ct">${I.alert} Consultá a la guardia si</div>Es la primera vez, el dolor de pecho es intenso o distinto, hay desmayo, falta de aire que no mejora, o pensamientos de hacerte daño.</div>
 <a class="btn danger block" href="#/sos">Ver teléfonos de ayuda</a>`);
}
function calmaRespiracion(){
 setTop('Respiración guiada','Seguí el círculo',true); setNav('p');
 const MODES = {
  calma:{n:'Calma 4-6',d:'Exhalación más larga que la inhalación: activa el sistema de "freno" del cuerpo.',ph:[['Inhalá',4,1],['Exhalá',6,.55]]},
  cuadrada:{n:'Cuadrada',d:'4 tiempos en cada fase. Útil para concentrarse y ordenar la respiración.',ph:[['Inhalá',4,1],['Sostené',4,1],['Exhalá',4,.55],['Sostené',4,.55]]},
  suspiro:{n:'Suspiro',d:'Dos inhalaciones por la nariz y una exhalación larga por la boca (suspiro cíclico).',ph:[['Inhalá',2,.9],['Un poco más',1,1],['Exhalá lento',6,.55]]}
 };
 let mode='calma', running=false, tmo=[], tick=null, elapsed=0;
 render(`<div class="seg" id="seg">${Object.entries(MODES).map(([k,m])=>`<button data-m="${k}" class="${k===mode?'on':''}">${m.n}</button>`).join('')}</div>
 <p class="muted" id="mdesc" style="text-align:center;margin:0 6px">${MODES[mode].d}</p>
 <div class="breath-wrap"><div class="breath"><div class="halo"></div><div class="ring" id="ring"></div><div class="lbl" id="blbl">Listo/a<small>tocá Comenzar</small></div></div>
 <div class="muted" id="belapsed">00:00</div>
 <div class="btn-row" style="justify-content:center;width:100%"><button class="btn primary" id="bstart" style="min-width:180px">Comenzar</button></div></div>
 <div class="callout info"><div class="ct">Consejo</div>Practicá 3 a 5 minutos, dos veces por día, aunque estés bien. Así el cuerpo aprende a usarlo en la crisis. Si te mareás, respirá más suave.</div>`);
 const ring=$('#ring'), lbl=$('#blbl');
 function clear(){ tmo.forEach(clearTimeout); tmo=[]; clearInterval(tick); }
 function stop(){ running=false; clear(); ring.style.transition='transform 1s ease'; ring.style.transform='scale(.55)'; lbl.innerHTML='En pausa<small>tocá Comenzar</small>'; $('#bstart').textContent='Comenzar'; }
 function run(i){
  if(!running) return;
  const ph = MODES[mode].ph[i % MODES[mode].ph.length];
  const [txt,sec,sc] = ph;
  ring.style.transition = `transform ${sec}s ease-in-out`;
  ring.style.transform = `scale(${sc})`;
  let left = sec;
  lbl.innerHTML = `${txt}<small>${left}</small>`;
  for(let s=1;s<sec;s++) tmo.push(setTimeout(()=>{ if(running) lbl.innerHTML=`${txt}<small>${sec-s}</small>`; }, s*1000));
  tmo.push(setTimeout(()=>run(i+1), sec*1000));
 }
 $('#bstart').onclick = ()=>{ if(running){ stop(); return; } running=true; $('#bstart').textContent='Detener'; tick=setInterval(()=>{ elapsed++; const m=String(Math.floor(elapsed/60)).padStart(2,'0'), s=String(elapsed%60).padStart(2,'0'); $('#belapsed').textContent=m+':'+s; },1000); run(0); };
 $('#seg').onclick = e=>{ const b=e.target.closest('button'); if(!b) return; mode=b.dataset.m; document.querySelectorAll('#seg button').forEach(x=>x.classList.toggle('on',x===b)); $('#mdesc').textContent=MODES[mode].d; if(running){ clear(); tick=setInterval(()=>{ elapsed++; const m=String(Math.floor(elapsed/60)).padStart(2,'0'), s=String(elapsed%60).padStart(2,'0'); $('#belapsed').textContent=m+':'+s; },1000); run(0);} };
 cleanup = ()=>{ running=false; clear(); };
}
function calmaAnclaje(){
 setTop('Anclaje 5-4-3-2-1','Volver al presente',true); setNav('p');
 render(`<div class="dh"><span class="tag">Grounding</span><h2>Usá tus sentidos</h2><p>Cuando la mente se acelera o te sentís desconectado/a, los sentidos te traen de vuelta al aquí y ahora. Hacelo despacio, nombrando cada cosa en voz baja.</p></div>
 <ol class="steps">
 <li><b>5 cosas que podés VER.</b> Fijate en detalles: colores, formas, sombras.</li>
 <li><b>4 cosas que podés TOCAR.</b> La textura de tu ropa, la mesa, tus manos.</li>
 <li><b>3 cosas que podés ESCUCHAR.</b> Sonidos cercanos y lejanos.</li>
 <li><b>2 cosas que podés OLER.</b> Si no hay olores, recordá dos que te gusten.</li>
 <li><b>1 cosa que podés SABOREAR.</b> O un sorbo de agua, prestando atención.</li>
 </ol>
 <div class="callout ok"><div class="ct">Extra</div>Decí en voz alta dónde estás, qué día es y qué estás haciendo: "Estoy en mi casa, es sábado, estoy sentado/a en el sillón".</div>`);
}
function calmaMeditacion(){
 setTop('Meditación de 3 minutos','Espacio de respiración',true); setNav('p');
 const PH = [
  ['1. Darte cuenta','Sentate con la espalda erguida y cerrá los ojos si querés. Preguntate: ¿qué pensamientos aparecen? ¿qué emociones? ¿qué sensaciones en el cuerpo? No cambies nada, solo observá.'],
  ['2. Reunir la atención','Llevá toda la atención a la respiración, en el abdomen. Sentí cómo entra y sale el aire. Si la mente se va, volvé con amabilidad a la próxima respiración.'],
  ['3. Expandir','Ampliá la atención a todo el cuerpo: postura, cara, hombros, manos. Si hay tensión, respirá hacia esa zona. Antes de terminar, preparate para seguir con tu día.']
 ];
 let t=0, run=false, it=null;
 render(`<div class="card" style="text-align:center"><div class="muted" id="mstep">Basado en el "espacio de respiración de 3 minutos" (terapia cognitiva basada en mindfulness).</div><h3 id="mtit" style="margin:12px 0 6px">Listo/a para empezar</h3><p id="mtxt" style="min-height:120px">Buscá una postura cómoda. Cuando estés listo/a, tocá Comenzar. Vas a pasar por tres etapas de 1 minuto.</p>
 <div class="progress"><i id="mbar"></i></div><div class="muted" id="mtime">03:00</div>
 <div class="btn-row" style="justify-content:center"><button class="btn primary" id="mgo" style="min-width:180px">Comenzar</button></div></div>`);
 function upd(){ const i=Math.min(2,Math.floor(t/60)); $('#mtit').textContent=PH[i][0]; $('#mtxt').textContent=PH[i][1]; $('#mbar').style.width=(t/180*100)+'%'; const r=180-t; $('#mtime').textContent=String(Math.floor(r/60)).padStart(2,'0')+':'+String(r%60).padStart(2,'0'); }
 $('#mgo').onclick=()=>{ if(run){ run=false; clearInterval(it); $('#mgo').textContent='Continuar'; return; } run=true; $('#mgo').textContent='Pausa'; upd(); it=setInterval(()=>{ t++; if(t>=180){ clearInterval(it); run=false; $('#mtit').textContent='Terminaste'; $('#mtxt').textContent='Tomate un momento antes de moverte. Podés repetirlo cuantas veces quieras durante el día.'; $('#mbar').style.width='100%'; $('#mtime').textContent='00:00'; $('#mgo').textContent='Repetir'; t=0; return;} upd(); },1000); };
 cleanup=()=>{ clearInterval(it); };
}
function calmaRelajacion(){
 setTop('Relajación muscular','Tensar y soltar',true); setNav('p');
 render(`<div class="dh"><span class="tag">Relajación progresiva</span><h2>Tensar 5 segundos, soltar 10</h2><p>Basada en la técnica de Jacobson. Tensá cada grupo muscular sin llegar al dolor y soltá de golpe, notando la diferencia.</p></div>
 <ol class="steps">
 <li><b>Manos:</b> cerrá los puños fuerte… soltá.</li>
 <li><b>Brazos:</b> doblá los codos y tensá los bíceps… soltá.</li>
 <li><b>Hombros:</b> subilos hacia las orejas… soltá.</li>
 <li><b>Cara:</b> apretá ojos y mandíbula… soltá.</li>
 <li><b>Abdomen:</b> tensá la panza como para recibir un golpe… soltá.</li>
 <li><b>Piernas:</b> estirá las piernas y apuntá los pies hacia vos… soltá.</li>
 <li><b>Todo el cuerpo:</b> respirá lento 3 veces sintiendo la pesadez y el calor de la relajación.</li>
 </ol>
 <div class="callout info"><div class="ct">Tip</div>Si tenés alguna lesión o dolor, salteá esa zona.</div>`);
}
function calmaOla(){
 setTop('Surfear la ola','Emociones intensas e impulsos',true); setNav('p');
 render(`<div class="dh"><span class="tag">Tolerancia al malestar</span><h2>Las emociones son como olas</h2><p>Suben, llegan a un pico y bajan. Si no actuamos el impulso, la ola pasa sola.</p></div>
 <ol class="steps">
 <li><b>Nombrá</b> lo que sentís: "Esto es enojo / angustia / ganas de…".</li>
 <li><b>Ubicalo en el cuerpo:</b> ¿dónde lo sentís? ¿pecho, garganta, panza?</li>
 <li><b>Puntuá</b> la intensidad de 0 a 10.</li>
 <li><b>Respirá</b> lento y observá cómo cambia, sin hacer nada más.</li>
 <li><b>Esperá</b> 10 a 20 minutos antes de decidir. Volvé a puntuar.</li>
 </ol>
 <h3>Si la emoción está muy alta (habilidades TIP de DBT)</h3>
 <ul><li><b>Temperatura:</b> mojá la cara con agua fría durante 30 segundos.</li><li><b>Intenso ejercicio breve:</b> saltar, subir escaleras, correr en el lugar unos minutos.</li><li><b>Pausar la respiración:</b> exhalación más larga que la inhalación.</li></ul>
 <div class="callout warn"><div class="ct">${I.alert} Si el impulso es de hacerte daño</div>Abrí tu <a href="#/p/plan">plan de seguridad</a>, alejate de los medios para hacerte daño, buscá compañía y llamá a una línea de ayuda.</div>
 <a class="btn danger block" href="#/sos">Ver teléfonos de ayuda</a>`);
}

/* --- Plan de seguridad --- */
const PLAN = [
 ['senales','1. Mis señales de alerta','Pensamientos, emociones o situaciones que me avisan que se acerca una crisis.'],
 ['propias','2. Lo que puedo hacer solo/a para calmarme','Actividades que me ayudan: caminar, música, ducha, respiración.'],
 ['distraer','3. Personas y lugares que me distraen','Con quién puedo estar o adónde puedo ir para no estar solo/a con lo que siento.'],
 ['ayuda','4. Personas a quienes puedo pedir ayuda','Nombres y teléfonos de gente de confianza.'],
 ['prof','5. Profesionales y servicios','Mi psiquiatra, psicólogo/a, guardia cercana. Línea 0800-999-0091 (24 h).'],
 ['entorno','6. Hacer mi entorno seguro','Qué puedo alejar o pedir que guarden (medicamentos acumulados, objetos peligrosos).'],
 ['razones','7. Mis razones para vivir','Lo que más me importa y quiero proteger.']
];
function pacPlan(){
 setTop('Mi plan de seguridad','Se guarda solo en este teléfono',true); setNav('p');
 const d = store.get('plan_seguridad',{});
 render(`<div class="dh"><span class="tag">Modelo Stanley-Brown</span><h2>Un plan para los momentos difíciles</h2><p>Completalo con calma, idealmente junto a tu terapeuta. En una crisis, leelo de arriba hacia abajo hasta sentirte más seguro/a.</p></div>
 ${PLAN.map(([k,l,h])=>`<div class="field"><label for="f_${k}">${l}</label><div class="hint">${h}</div><textarea id="f_${k}" data-k="${k}">${(d[k]||'').replace(/</g,'&lt;')}</textarea></div>`).join('')}
 <div class="btn-row"><button class="btn primary" id="psave" style="flex:1">Guardar</button><button class="btn ghost" id="pclear">Borrar</button></div>
 <p class="footer-note">Tus respuestas quedan guardadas únicamente en este dispositivo. No se envían a ningún servidor.</p>`);
 $('#psave').onclick=()=>{ const o={}; document.querySelectorAll('textarea[data-k]').forEach(t=>o[t.dataset.k]=t.value); store.set('plan_seguridad',o); toast('Plan guardado'); };
 $('#pclear').onclick=()=>{ modal(`<h2>¿Borrar el plan?</h2><p>Se eliminará lo que escribiste en este dispositivo.</p><div class="btn-row"><button class="btn danger" id="mok" style="flex:1">Borrar</button><button class="btn ghost" id="mno" style="flex:1">Cancelar</button></div>`, m=>{ m.querySelector('#mok').onclick=()=>{ store.set('plan_seguridad',{}); closeModal(); pacPlan(); toast('Plan borrado'); }; m.querySelector('#mno').onclick=closeModal; }); };
}

function pacStatic(title, sub, html){ setTop(title, sub, true); setNav('p'); render(fillNota(html)); }

/* ===== SOS ===== */
function sos(){
 setTop('Ayuda urgente','Argentina',true); setNav('sos');
 const ph = (n, tel, d, urgent) => `<a class="phone ${urgent?'urgent':''}" href="tel:${tel}"><div><div class="pn">${n}</div><div class="pd">${d}</div></div><span class="pc">${I.phone}</span></a>`;
 render(`<div class="callout danger"><div class="ct">${I.alert} Si hay riesgo inmediato para tu vida o la de otra persona</div>Llamá a emergencias o andá a la guardia del hospital más cercano. No te quedes solo/a.</div>
 ${ph('107','107','Emergencias médicas (SAME en CABA; emergencias sanitarias en muchas provincias)',true)}
 ${ph('911','911','Emergencias',true)}
 <div class="section-label">Líneas de salud mental</div>
 ${ph('0800-999-0091','08009990091','Línea Nacional de Orientación y Apoyo en la Urgencia de Salud Mental (Ministerio de Salud). Gratuita, confidencial, 24 h, todo el país.')}
 ${ph('135','135','Centro de Asistencia al Suicida. Gratuita desde CABA y GBA. Atención de 8 a 24 h.')}
 ${ph('(011) 5275-1135','01152751135','Centro de Asistencia al Suicida, desde todo el país.')}
 ${ph('0800-345-1435','08003451435','Centro de Asistencia al Suicida, línea gratuita nacional.')}
 ${ph('0800-333-1665','08003331665','Salud Mental Responde, Ciudad de Buenos Aires.')}
 <div class="callout info"><div class="ct">Mientras tanto</div><ul><li>Alejate de medicamentos, armas u objetos con los que puedas hacerte daño.</li><li>Buscá compañía: llamá o escribile a alguien de confianza.</li><li>Abrí tu <a href="#/p/plan">plan de seguridad</a> o una <a href="#/p/calma/respiracion">respiración guiada</a>.</li></ul></div>
 <a class="btn ghost block" href="#/p/alarma">¿Cuándo ir a la guardia?</a>
 <p class="footer-note">Fuera de Argentina, llamá al número de emergencias local. Los horarios y números pueden cambiar: verificá en fuentes oficiales.</p>`);
}

/* ===== MÉDICOS ===== */
function profGate(next){
 if(store.get('prof_ok',false)) return next();
 setTop('Profesionales','',true); setNav('m'); render('');
 modal(`<h2>Sección para profesionales</h2><p>Este contenido está dirigido a médicos y otros profesionales de la salud. Incluye criterios diagnósticos, psicofármacos y algoritmos que requieren formación clínica para su interpretación.</p><div class="callout warn">Si sos paciente o familiar, te recomendamos la sección <b>Pacientes y familias</b>.</div><div class="btn-row"><button class="btn primary" id="gok" style="flex:1">Soy profesional de la salud</button></div><button class="btn ghost block" id="gno">Ir a Pacientes</button>`, m=>{
  m.querySelector('#gok').onclick=()=>{ store.set('prof_ok',true); closeModal(); next(); };
  m.querySelector('#gno').onclick=()=>{ closeModal(); location.hash='#/p'; };
 }, true);
}
function medHome(){
 setTop('Profesionales','Psiquiatría de adultos · DSM-5-TR',true); setNav('m');
 render(`<div class="dh"><span class="tag">Herramientas clínicas</span><h2>Psiquiatría de adultos</h2><p>Criterios DSM-5-TR resumidos, escalas validadas, algoritmos según guías vigentes y comunicación clínica.</p></div>
 <div class="tiles">
 ${tile('#/m/t','Patologías','Criterios DSM-5-TR y tratamiento',I.book)}
 ${tile('#/m/e','Escalas','Interactivas y de referencia',I.chart,'o')}
 ${tile('#/m/a','Algoritmos','Diagnóstico y tratamiento',I.flow,'g')}
 ${tile('#/m/c','Situaciones difíciles','Comunicación clínica',I.chat)}
 ${tile('#/m/f','Psicofármacos','Monitoreo y alertas',I.pill,'o')}
 ${tile('#/m/legal','Marco legal','Ley 26.657 y 26.529',I.law,'g')}
 </div>
 <div class="section-label">Urgencias</div>
 <div class="list">
 ${li('#/m/a/suicidio','Riesgo suicida','Evaluación, estratificación y plan',I.alert,'o')}
 ${li('#/m/a/agitacion','Agitación psicomotriz','Desescalada y manejo farmacológico',I.shield,'o')}
 ${li('#/m/e/cssrs','C-SSRS screener','Triage de riesgo suicida',I.chart,'o')}
 ${li('#/m/e/ciwa','CIWA-Ar','Abstinencia alcohólica',I.chart,'o')}
 </div>`);
}
function medTrastornos(){
 setTop('Patologías','DSM-5-TR · adultos',true); setNav('m');
 render(searchBox('Buscar patología o código…') + `<div class="list">${window.MED_TRASTORNOS.map(t=>`<div data-s="${norm(t.nombre+' '+t.cod+' '+t.resumen)}">${li('#/m/t/'+t.id,t.nombre,t.cod+' · '+t.resumen,initials(t.nombre))}</div>`).join('')}</div>`);
 bindSearch();
}
function medTrastorno(id){
 const t = window.MED_TRASTORNOS.find(x=>x.id===id); if(!t) return notFound();
 setTop(t.nombre, 'CIE-10 '+t.cod, true); setNav('m');
 const links = [];
 (t.escalas||[]).forEach(e=>{ const s=window.ESCALAS.find(x=>x.id===e); if(s) links.push(li('#/m/e/'+s.id,'Escala: '+s.nombre,s.area,I.chart,'o')); });
 if(t.algo){ const a=window.MED_ALGORITMOS.find(x=>x.id===t.algo); if(a) links.push(li('#/m/a/'+a.id,'Algoritmo: '+a.titulo,a.sub,I.flow,'o')); }
 render(`<div class="dh"><span class="tag">CIE-10 ${t.cod}</span><h2>${t.nombre}</h2><p>${t.resumen}</p></div>
 ${t.secciones.map((s,i)=>acc(s.t, fillNota(s.h), i===0)).join('')}
 ${links.length?`<div class="section-label">Herramientas relacionadas</div><div class="list">${links.join('')}</div>`:''}`);
}
const GRUPOS = [
 ['Depresión',['phq9','hamd','madrs','qids']],
 ['Bipolaridad y manía',['mdq','hcl32','ymrs']],
 ['Ansiedad y pánico',['gad7','hama','pdss']],
 ['TOC',['ybocs']],
 ['Estrés postraumático',['pcl5','caps5']],
 ['Psicosis y movimientos anormales',['panss','bprs','aims']],
 ['Riesgo suicida',['cssrs']],
 ['Alcohol y otras sustancias',['audit','ciwa','dast10']],
 ['TDAH',['asrs']],
 ['Sueño',['isi']],
 ['Conducta alimentaria',['scoff']],
 ['Duelo',['pg13']],
 ['Cognición',['moca']],
 ['Evaluación global',['cgi']]
];
function medEscalas(){
 setTop('Escalas','Interactivas y validadas',true); setNav('m');
 const byId = id => window.ESCALAS.find(x=>x.id===id);
 const used = new Set(GRUPOS.flatMap(g=>g[1]));
 const extra = window.ESCALAS.filter(e=>!used.has(e.id)).map(e=>e.id);
 const grupos = extra.length ? GRUPOS.concat([['Otras',extra]]) : GRUPOS;
 render(searchBox('Buscar escala (ej: Hamilton, manía, sueño)…') + grupos.map(([g,ids])=>{
  const items = ids.map(byId).filter(Boolean);
  return `<div data-s="${norm(g+' '+items.map(e=>e.nombre+' '+e.full+' '+e.area).join(' '))}"><div class="section-label">${g}</div><div class="list">${items.map(e=>`<div data-s="${norm(g+' '+e.nombre+' '+e.full+' '+e.area)}">${li('#/m/e/'+e.id,e.nombre,e.full,I.chart)}</div>`).join('')}</div></div>`;
 }).join('') + `<p class="footer-note">${window.ESCALAS.length} escalas. Herramientas de apoyo: varias tienen derechos de autor y su aplicación formal requiere la versión oficial validada al español.</p>`);
 bindSearch();
}
function medEscala(id){
 const e = window.ESCALAS.find(x=>x.id===id); if(!e) return notFound();
 setTop(e.nombre, e.area, true); setNav('m');
 const A = {};
 const visible = i => !e.items[i].if || e.items[i].if(A);
 function itemsHtml(){
  return e.items.map((it,i)=>{
   if(!visible(i)) return '';
   let opts;
   if(it.n){
    opts = `<input class="numin" type="number" inputmode="numeric" min="${it.min||0}" max="${it.max}" data-i="${i}" value="${A[i]!==undefined?A[i]:''}" placeholder="${it.min||0} a ${it.max}">`;
   } else if(it.r!==undefined){
    const mn = it.mn||0;
    opts = `<div class="opts row">${Array.from({length:it.r-mn+1},(_,k)=>k+mn).map(v=>`<button class="opt ${A[i]===v?'on':''}" data-i="${i}" data-v="${v}">${v}</button>`).join('')}</div>${it.an&&Object.keys(it.an).length?`<div class="anch">${Object.entries(it.an).map(([k,v])=>`<div><b>${k}</b>: ${v}</div>`).join('')}</div>`:''}`;
   } else {
    opts = `<div class="opts">${it.o.map(o=>`<button class="opt ${A[i]===o.v?'on':''}" data-i="${i}" data-v="${o.v}"><span>${o.t}</span><span class="ov">${o.v}</span></button>`).join('')}</div>`;
   }
   return `${it.h?`<div class="section-label">${it.h}</div>`:''}<div class="q"><div class="qn">${it.lbl?it.lbl:'ÍTEM '+(i+1)}</div><div class="qt">${it.q}</div>${opts}</div>`;
  }).join('');
 }
 function resultHtml(){
  const vis = e.items.map((_,i)=>i).filter(visible);
  const done = vis.filter(i=>A[i]!==undefined).length;
  $('#pbar').style.width = (done/vis.length*100)+'%';
  if(done===0) return `<div class="result"><div class="rs">-</div><div class="rt"><b>Sin respuestas</b>Completá los ítems para ver el resultado.</div></div>`;
  const r = e.calc(A);
  const partial = done<vis.length ? ` <i>(parcial: ${done}/${vis.length} ítems)</i>` : '';
  return `<div class="result lv${r.lv}"><div class="rs">${r.s}${r.max?`<small>/ ${r.max}</small>`:''}</div><div class="rt"><b>${r.title}</b>${r.text}${partial}</div></div>`;
 }
 render(`<div class="dh"><span class="tag">${e.area}</span><h2>${e.nombre}</h2><p>${e.full}</p></div>
 <div class="callout info">${e.intro}</div>
 <div class="progress"><i id="pbar"></i></div>
 <div id="items">${itemsHtml()}</div>
 <div id="res"></div>
 <div class="btn-row"><button class="btn ghost" id="sreset" style="flex:1">Reiniciar</button></div>
 <div class="src"><b>Referencia:</b> ${e.ref}<br>Herramienta de apoyo: no establece diagnóstico por sí sola.</div>`);
 $('#res').innerHTML = resultHtml();
 $('#items').addEventListener('click', ev=>{
  const b = ev.target.closest('.opt'); if(!b) return;
  const i = +b.dataset.i, v = +b.dataset.v;
  A[i] = v;
  if(e.items.some(it=>it.if)){
   e.items.forEach((it,k)=>{ if(it.if && !it.if(A)) delete A[k]; });
   const y = window.scrollY; $('#items').innerHTML = itemsHtml(); window.scrollTo(0,y);
  } else {
   b.parentElement.querySelectorAll('.opt').forEach(x=>x.classList.toggle('on', x===b));
  }
  $('#res').innerHTML = resultHtml();
 });
 $('#items').addEventListener('input', ev=>{
  const n = ev.target.closest('.numin'); if(!n) return;
  const i = +n.dataset.i; const it = e.items[i];
  if(n.value===''){ delete A[i]; } else { let v=Math.round(+n.value); v=Math.max(it.min||0,Math.min(it.max,v)); A[i]=v; }
  $('#res').innerHTML = resultHtml();
 });
 $('#sreset').onclick = ()=>{ Object.keys(A).forEach(k=>delete A[k]); $('#items').innerHTML=itemsHtml(); $('#res').innerHTML=resultHtml(); window.scrollTo(0,0); };
}
function medAlgoritmos(){
 setTop('Algoritmos','Según guías vigentes',true); setNav('m');
 render(`<div class="list">${window.MED_ALGORITMOS.map(a=>li('#/m/a/'+a.id,a.titulo,a.sub,I.flow)).join('')}</div>`);
}
function medAlgoritmo(id){
 const a = window.MED_ALGORITMOS.find(x=>x.id===id); if(!a) return notFound();
 setTop(a.titulo, a.sub, true); setNav('m');
 const LBL = {start:'Inicio',step:'Paso',decision:'Decisión',alert:'Atención',end:'Continuidad'};
 const nodes = a.flow.map(n=>{
  let h = `<div class="node ${n.k}"><div class="nt">${n.t||LBL[n.k]}</div>${n.x||''}`;
  if(n.k==='decision' && (n.y||n.n)) h += `<div class="branches"><div class="branch"><span class="bl">SÍ</span><div>${n.y}</div></div><div class="branch no"><span class="bl">NO</span><div>${n.n}</div></div></div>`;
  return h + '</div>';
 }).join('<div class="arrow"></div>');
 render(`<div class="dh"><span class="tag">Algoritmo</span><h2>${a.titulo}</h2><p>${a.sub}</p></div>${a.pre||''}<div class="flow">${nodes}</div><div class="src"><b>Fuentes:</b> ${a.src}<br>Simplificación docente: adaptar al paciente, la disponibilidad local y la ficha técnica.</div>`);
}
function medComunicacion(){
 setTop('Situaciones difíciles','Comunicación clínica',true); setNav('m');
 render(`<div class="dh"><span class="tag">Habilidades</span><h2>Abordaje de situaciones difíciles</h2><p>Herramientas prácticas y frases modelo para la consulta.</p></div><div class="list">${window.MED_COMUNICACION.map(c=>li('#/m/c/'+c.id,c.titulo,c.sub,I.chat)).join('')}</div>`);
}
function medComTema(id){
 const c = window.MED_COMUNICACION.find(x=>x.id===id); if(!c) return notFound();
 setTop(c.titulo, c.sub, true); setNav('m');
 render(`<div class="dh"><span class="tag">Comunicación</span><h2>${c.titulo}</h2><p>${c.sub}</p></div><div class="card">${c.h}</div>`);
}
function medStatic(title, sub, html){ setTop(title, sub, true); setNav('m'); render(html); }

/* ===== Acerca ===== */
function acerca(){
 setTop('Acerca de','Fuentes y créditos',true); setNav('home');
 render(`<div class="hero" style="text-align:center">${LOGO}<h1 style="font-size:1.4rem">Psiquiatría by Corina</h1><p>Versión ${VERSION}</p></div>
 <div class="card"><h3>Propósito</h3><p>${SOLO_PAC?'Herramienta educativa de salud mental de adultos para pacientes y sus familias.':'Herramienta educativa de psiquiatría de adultos con dos niveles de contenido: pacientes y familias, y profesionales de la salud.'} Los criterios diagnósticos siguen el DSM-5-TR (American Psychiatric Association, 2022). Contenido actualizado a noviembre de 2026.</p>
 <div class="callout warn">Esta aplicación no reemplaza la consulta médica ni la evaluación psiquiátrica. Las decisiones terapéuticas deben ser individualizadas.</div>
 <p class="muted">Desarrollado por Leandro Pozzer.</p></div>
 <div class="card"><h3>Referencias principales</h3><ol style="font-size:.84rem">
 <li>American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition, Text Revision (DSM-5-TR). Washington, DC: APA; 2022.</li>
 <li>Lam RW, Kennedy SH, Adams C, et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) 2023 update on clinical guidelines for management of major depressive disorder in adults. Can J Psychiatry. 2024;69(9):641-87.</li>
 <li>Yatham LN, Kennedy SH, Parikh SV, et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) and International Society for Bipolar Disorders (ISBD) 2018 guidelines for the management of patients with bipolar disorder. Bipolar Disord. 2018;20(2):97-170.</li>
 <li>Yatham LN, Chakrabarty T, Bond DJ, et al. CANMAT and ISBD recommendations for the management of patients with bipolar disorder with mixed presentations. Bipolar Disord. 2021;23(8):767-88.</li>
 <li>Keramatian K, Chithra NK, Yatham LN. The CANMAT and ISBD guidelines for the treatment of bipolar disorder: summary and a 2023 update of evidence. Focus (Am Psychiatr Publ). 2023;21(4):344-53.</li>
 <li>Katzman MA, Bleau P, Blier P, et al. Canadian clinical practice guidelines for the management of anxiety, posttraumatic stress and obsessive-compulsive disorders. BMC Psychiatry. 2014;14 Suppl 1:S1.</li>
 <li>National Institute for Health and Care Excellence. Generalised anxiety disorder and panic disorder in adults: management (CG113). London: NICE; 2011 (actualizada 2020).</li>
 <li>CANMAT, International College of Obsessive Compulsive Spectrum Disorders. 2025 CANMAT/ICOCS guidelines for the treatment of obsessive-compulsive disorder. J Psychiatr Res. 2025-2026.</li>
 <li>Department of Veterans Affairs, Department of Defense. VA/DoD Clinical Practice Guideline for the Management of Posttraumatic Stress Disorder and Acute Stress Disorder. Washington, DC; 2023.</li>
 <li>Department of Veterans Affairs, Department of Defense. VA/DoD Clinical Practice Guideline for the Assessment and Management of Patients at Risk for Suicide. Washington, DC; 2024.</li>
 <li>National Institute for Health and Care Excellence. Self-harm: assessment, management and preventing recurrence (NG225). London: NICE; 2022.</li>
 <li>Keepers GA, Fochtmann LJ, Anzia JM, et al. The American Psychiatric Association practice guideline for the treatment of patients with schizophrenia. Am J Psychiatry. 2020;177(9):868-72.</li>
 <li>Reus VI, Fochtmann LJ, Bukstein O, et al. The American Psychiatric Association practice guideline for the pharmacological treatment of patients with alcohol use disorder. Am J Psychiatry. 2018;175(1):86-90.</li>
 <li>American Psychiatric Association. Practice guideline for the treatment of patients with borderline personality disorder. 2nd ed. Washington, DC: APA; 2024.</li>
 <li>Crone C, Fochtmann LJ, Attia E, et al. The American Psychiatric Association practice guideline for the treatment of patients with eating disorders. Am J Psychiatry. 2023;180(2):167-71.</li>
 <li>National Institute for Health and Care Excellence. Attention deficit hyperactivity disorder: diagnosis and management (NG87). London: NICE; 2018 (actualizada 2019).</li>
 <li>Sateia MJ, Buysse DJ, Krystal AD, et al. Clinical practice guideline for the pharmacologic treatment of chronic insomnia in adults: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med. 2017;13(2):307-49.</li>
 <li>Richmond JS, Berlin JS, Fishkind AB, et al. Verbal de-escalation of the agitated patient: consensus statement of the American Association for Emergency Psychiatry Project BETA De-escalation Workgroup. West J Emerg Med. 2012;13(1):17-25.</li>
 <li>Baile WF, Buckman R, Lenzi R, et al. SPIKES: a six-step protocol for delivering bad news. Oncologist. 2000;5(4):302-11.</li>
 <li>Stanley B, Brown GK. Safety planning intervention: a brief intervention to mitigate suicide risk. Cogn Behav Pract. 2012;19(2):256-64.</li>
 <li>Ley Nacional de Salud Mental N.° 26.657. Boletín Oficial de la República Argentina; 2010.</li>
 <li>Ley de Derechos del Paciente N.° 26.529. Boletín Oficial de la República Argentina; 2009.</li>
 </ol></div>`);
}
function notFound(){ setTop('No encontrado','',true); render(`<div class="card"><h3>Página no encontrada</h3><a class="btn primary" href="#/">Volver al inicio</a></div>`); }

/* ---------- Modal ---------- */
function modal(html, bind, noClose){
 closeModal();
 const bg = document.createElement('div'); bg.className='modal-bg'; bg.id='modal';
 bg.innerHTML = `<div class="modal">${html}</div>`;
 if(!noClose) bg.addEventListener('click', e=>{ if(e.target===bg) closeModal(); });
 document.body.appendChild(bg);
 if(bind) bind(bg);
}
function closeModal(){ const m=$('#modal'); if(m) m.remove(); }

function disclaimer(){
 if(store.get('disc_ok',false)) return;
 modal(`<div style="text-align:center;margin-bottom:6px"><div style="width:70px;height:70px;margin:0 auto;border-radius:22px;background:var(--grad);display:grid;place-items:center">${LOGO.replace('class="logo"','style="width:56px;height:56px"')}</div></div>
 <h2 style="text-align:center">Bienvenida/o</h2>
 <p>Esta app brinda <b>información educativa</b> sobre salud mental basada en el DSM-5-TR y en guías clínicas actuales.</p>
 <ul><li>No reemplaza la consulta con un profesional.</li><li>No sirve para autodiagnosticarse ni para cambiar un tratamiento.</li><li>Si estás en riesgo, llamá al <b>107</b>, al <b>911</b> o a la línea <b>0800-999-0091</b> (24 h).</li></ul>
 <button class="btn primary block" id="dok">Entendido</button>`, m=>{ m.querySelector('#dok').onclick=()=>{ store.set('disc_ok',true); closeModal(); }; }, true);
}

/* ---------- Router ---------- */
function route(){
 if(cleanup){ try{cleanup();}catch(e){} cleanup=null; }
 closeModal();
 const parts = (location.hash.replace(/^#\/?/,'')||'').split('/').filter(Boolean);
 const [a,b,c] = parts;
 if(!a) return home();
 if(a==='sos') return sos();
 if(a==='acerca') return acerca();
 if(a==='p'){
  if(!b) return SOLO_PAC ? home() : pacHome();
  if(b==='t') return c ? pacTrastorno(c) : pacTrastornos();
  if(b==='calma'){
   const M={panico:calmaPanico,respiracion:calmaRespiracion,anclaje:calmaAnclaje,meditacion:calmaMeditacion,relajacion:calmaRelajacion,ola:calmaOla};
   return c ? (M[c]||notFound)() : calmaHome();
  }
  if(b==='alarma') return pacStatic('¿Cuándo ir a la guardia?','Señales de alarma',window.PAC_ALARMA);
  if(b==='tratamiento') return pacStatic('Sobre el tratamiento','Qué esperar',window.PAC_TRATAMIENTO);
  if(b==='plan') return pacPlan();
  return notFound();
 }
 if(a==='m' && SOLO_PAC){ location.replace('#/'); return home(); }
 if(a==='m'){
  return profGate(()=>{
   if(!b) return medHome();
   if(b==='t') return c ? medTrastorno(c) : medTrastornos();
   if(b==='e') return c ? medEscala(c) : medEscalas();
   if(b==='a') return c ? medAlgoritmo(c) : medAlgoritmos();
   if(b==='c') return c ? medComTema(c) : medComunicacion();
   if(b==='f') return medStatic('Psicofármacos','Monitoreo y seguridad',window.MED_FARMACOS);
   if(b==='legal') return medStatic('Marco legal','Argentina',window.MED_LEGAL);
   return notFound();
  });
 }
 notFound();
}

/* ---------- Init ---------- */
$('#tbBack').innerHTML = I.back;
$('#tbBack').onclick = ()=>{ if(history.length>1) history.back(); else location.hash='#/'; };
$('#tbSos').innerHTML = I.buoy + 'SOS';
$('#tbSos').onclick = ()=>{ location.hash='#/sos'; };
document.querySelector('.bnav').innerHTML = SOLO_PAC ? `
 <a href="#/" data-sec="home">${I.home}Inicio</a>
 <a href="#/p/t" data-sec="temas">${I.book}Temas</a>
 <a href="#/p/calma" data-sec="calma">${I.wind}Calmarte</a>
 <a href="#/sos" data-sec="sos" class="sos">${I.buoy}Ayuda</a>` : `
 <a href="#/" data-sec="home">${I.home}Inicio</a>
 <a href="#/p" data-sec="p">${I.heart}Pacientes</a>
 <a href="#/m" data-sec="m">${I.steth}Profesionales</a>
 <a href="#/sos" data-sec="sos" class="sos">${I.buoy}Ayuda</a>`;
window.addEventListener('hashchange', route);
route();
disclaimer();
})();
