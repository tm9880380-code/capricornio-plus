'use strict';
const app = document.querySelector('#app');
const key = 'capricornio.talleres.v1';
let done = new Set(), saved = true;
try { done = new Set(JSON.parse(localStorage.getItem(key) || '[]')); }
catch { saved = false; }
const ids = i => Array.from({length:10}, (_,j) => i+'-'+j);
const count = i => ids(i).filter(id=>done.has(id)).length;
const total = () => talleres.reduce((n,_,i)=>n+count(i),0);
const link = i => '#reto/'+i+'/'+Math.max(0,ids(i).findIndex(id=>!done.has(id)));
const back = '<a href="#rutas">← Todas las rutas</a>';
const note = () => saved ? 'El avance se guarda en este navegador.' : 'No se pudo guardar. El avance solo durará esta sesión.';
function cards(library=false){
 return '<div class="grid">'+talleres.map(([name,goal,topic,url,source,path],i)=>
 `<a class="card" href="${library?'#mapa/'+i:destino(i)}">
 <div class="row"><span class="icon"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg></span><span>${library?cursos[i].length+' lecciones':completadas(i)+' / '+cursos[i].length+' prácticas'}</span></div>
 <h3>${name}</h3><p>${library?cursos[i][0][0]:goal}</p><b>${library?'Ver lecciones →':rutas[i]?'Continuar · '+sumaRuta(i)+'/'+(4*cursos[i].length)+' ejercicios →':'Elegir mi nivel →'}</b></a>`).join('')+'</div>';
}
function home(){
 return `<div class="hero"><div><span class="tag">Educación gratuita en español</span>
 <h1>Aprende tecnología<br><em>a tu ritmo.</em></h1>
 <p>Cuéntale a Nana qué sabes. Sigue lecturas y videos gratuitos en español, a tu ritmo. Practica con cuatro ejercicios en cada lección.</p>
 <div class="actions"><a class="btn" href="#rutas">Explorar rutas →</a><a class="btn soft" href="${Object.keys(rutas).length?'#avance':'#nivel/0'}">${Object.keys(rutas).length?'Continuar':'Empezar desde cero'}</a></div></div>
 <div class="art"><span class="star">✦</span><img src="img/gato.webp" alt="Nana, la gata naranja de Capricornio"><button id="nana">¡Hola! Soy Nana ✧</button><span class="star">✦</span></div></div>
 <section id="rutas"><div class="row"><h2>¿Qué quieres aprender?</h2><span>8 rutas · 43 lecciones · 172 ejercicios · 80 retos finales</span></div>${cards()}</section>
 <section><h2>Estudia con pocos datos</h2><p>Los retos funcionan sin videos ni instalaciones. Guarda una copia para practicar cuando no tengas internet. Los enlaces de la biblioteca sí requieren conexión.</p>
 <a class="btn soft" href="capricornio-offline.html" download>Descargar para estudiar sin conexión ↓</a></section>`;
}
function check(value,answer,i,j){
 const tidy = s=>s.trim().replace(/[−–—‐‑]/g,'-'); 
 if(i===0 && j%5===0)return tidy(value).replace(/\s/g,'').toLowerCase()===answer;
 if(i===2 && j%5===0 || i===3 && [1,2].includes(j%5)) return tidy(value)===answer;
 const normalize=s=>tidy(s).toLowerCase().replace(/\s+/g,' ');
 if(i===5){
  const sql=s=>normalize(s).replace(/;$/,'').trim().replace(/\s*([(),=>])\s*/g,'$1');
  return sql(value)===sql(answer);
 }
 if(i===1 && j%5===3) return normalize(value).replace(/\s*(\/\/|%)\s*/,'$1')===answer;
 return normalize(value)===normalize(answer);
}
function practice(i,j){
 const [name,,topic,url,source,,...cases]=talleres[i];
 const [title,hint,...pair]=cases[j%5];
 const [data,answer,why]=pair.slice(j<5?0:3);
 const [sample,question]=data.split('|');
 const id=i+'-'+j;
 app.innerHTML=`<div class="inner"><div class="row">${back}<span>${name}</span></div>
 <div class="steps">${ids(i).map((k,n)=>`<a href="#reto/${i}/${n}" aria-label="Reto ${n+1}${done.has(k)?' resuelto':''}" ${n===j?'aria-current="step"':''} class="${done.has(k)?'yes':''}">${n+1}</a>`).join('')}</div>
 <p><a href="#mapa/${i}">Repasar las lecciones</a></p><form class="panel" novalidate><small>${j<5?'Repaso guiado':'Aplicación'} · Reto final ${j+1} de 10 ${done.has(id)?'· Resuelto':''}</small>
 <h2>${title}</h2><pre></pre><label for="answer">${question}</label>
 <input id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe tu respuesta" required maxlength="300">
 ${i===5?'<span>Práctica de sintaxis según el modelo. Otras consultas equivalentes pueden diferir.</span>':''}
 <details ${j<5?'open':''}><summary>Pista de Nana</summary><p>${hint}</p></details>
 <div class="actions"><button>Comprobar</button><button type="button" class="soft" id="show">Ver solución</button></div>
 <div role="status"><p id="feedback"></p><div id="solucion" hidden><strong>Respuesta para escribir</strong><pre id="respuesta"></pre><p id="explicacion"></p></div></div><div id="next"></div></form>
 <a href="#mapa/${i}">Volver al temario de ${name}</a><p>${note()}</p></div>`;
 app.querySelector('pre').textContent=sample;
 const input=app.querySelector('input'), feedback=app.querySelector('#feedback');
 const explicacion=app.querySelector('#solucion');
 app.querySelector('#respuesta').textContent=answer;
 app.querySelector('#explicacion').textContent=why;
 function avisar(texto,ok=false){
  feedback.className=ok?'good':'';
  feedback.textContent=texto;
  feedback.scrollIntoView?.({block:'nearest'});
 }
 if(i===0&&j%5===0){
  const partes=[sample[0],sample.slice(1,4),sample.slice(4,7),sample.slice(7,10)];
  const pre=app.querySelector('pre');
  pre.innerHTML=partes.map((v,k)=>k===(j?1:2)?'<mark>'+v+'</mark>':v).join(' | ')+'   '+sample.slice(10).trim();
  input.placeholder='Tres signos, por ejemplo rwx';
 }
 app.querySelector('#show').onclick=()=>{
  explicacion.hidden=false;
  avisar('Ver la solución no suma puntos. Escribe solo la respuesta del recuadro.');
  explicacion.scrollIntoView?.({block:'nearest'});
 };
 app.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  explicacion.hidden=true;
  if(!input.value.trim())return avisar('Todavía falta tu respuesta. Puedes abrir la pista de Nana.');
  if(!check(input.value,answer,i,j)){
   let ayuda=hint;
   if(i===0 && j%5===0)ayuda='Lee solo el bloque resaltado de '+(j?'la persona dueña':'grupo')+'. Escribe los tres signos, incluidos los guiones. El primer signo del archivo va aparte.';
   avisar((i===5?'Tu consulta no coincide con el modelo. ':'Aún no es correcto. ')+ayuda);
   return;
  }
  done.add(id);
  try{localStorage.setItem(key,JSON.stringify([...done]));}catch{saved=false;}
  avisar('¡Correcto! '+why+'\n'+count(i)+' de 10 resueltos. '+note(),true);
  app.querySelector('[aria-current]').classList.add('yes');
  const next=ids(i).findIndex((k,n)=>n>j&&!done.has(k));
  const end=count(i)===10;
  app.querySelector('#next').innerHTML=`<a class="btn" href="${end?'#avance':next<0?link(i):'#reto/'+i+'/'+next}">${end?'Retos finales completos · Ver progreso':'Siguiente reto'} →</a>`;
  app.querySelector('#next a').focus();
 };
}
function render(){
 const [page,a,b]=location.hash.slice(1).split('/');
 const inner=content=>app.innerHTML='<div class="inner">'+content+'</div>';
 if(['nivel','clase','mapa'].includes(page)&&/^[0-7]$/.test(a))({nivel,clase,mapa})[page](+a);
 else if(page==='practica'&&/^[0-7]$/.test(a)&&/^[0-7]$/.test(b)&&practicas[a][b])practicar(+a,+b);
 else if(page==='reto'&&/^[0-7]$/.test(a)&&/^[0-9]$/.test(b)) {if(rutas[a]?.final)practice(+a,+b);else if(rutas[a])clase(+a);else nivel(+a);}
 else if(page==='biblioteca') app.innerHTML='<div class="inner"><small>Biblioteca abierta</small><h2>Consulta las fuentes</h2><p>Elige un tema y abre una lección para ver su lectura y los videos disponibles.</p></div>'+cards(true);
 else if(page==='avance') app.innerHTML=`<div class="inner"><small>Mi progreso</small><h2>${sumaPracticas()} de 172 ejercicios</h2><progress aria-label="Ejercicios resueltos" max="172" value="${sumaPracticas()}"></progress><p>${todasCompletadas()} de 43 prácticas completas. Cada práctica requiere cuatro aciertos.</p><h3>${total()} de 80 retos finales</h3><progress aria-label="Retos finales" max="80" value="${total()}"></progress><p>Has marcado ${Object.values(rutas).reduce((sum,r)=>sum+r.leidas.length,0)} de 43 lecciones como estudiadas. Cada acierto cuenta una sola vez. ${note()}</p>${back}</div>${cards()}`;
 else if(page==='privacidad'){
  inner(`<h2>Tu privacidad</h2><p>Esta aula pública guarda tu punto de partida, el resultado de orientación, las lecciones, los ejercicios y los retos resueltos en tu navegador. No pide correo ni contraseña. En un equipo compartido otras personas pueden ver tu avance. Si borras los datos del navegador, perderás el historial local. Cada copia descargada puede tener un historial independiente.</p><p>Los sitios de la biblioteca aplican sus propias políticas al abrirlos.</p><button id="clear">Borrar avance de esta aula</button>`);
  app.querySelector('#clear').onclick=()=>{if(confirm('¿Borrar las lecciones, los ejercicios y los retos resueltos en este navegador?')){try{localStorage.removeItem(key);localStorage.removeItem(rutaKey);}catch{saved=false;}rutas={};done.clear();location.hash='avance';}};
 }
 else if(page==='proyecto') inner(`<small>Proyecto educativo · SENA</small><h2>Que el costo no decida quién aprende.</h2><p>Soy Yésica Chaparro, estudiante de Análisis y Desarrollo de Software. Creé Capricornio para conectar a quienes tienen poco presupuesto o conexión limitada con recursos gratuitos y un espacio donde practicar en español.</p><p>Primero eliges tu nivel y estudias con lecturas y videos. Cada lección incluye cuatro ejercicios con corrección inmediata. Cada ruta termina con diez retos de repaso. Puedes consultar las pistas, volver a intentar y revisar por qué funciona cada solución.</p><div class="actions">${back}<a href="https://github.com/tm9880380-code/capricornio-plus">Ver código en GitHub ↗</a></div>`);
 else{
  app.innerHTML=home();
  app.querySelector('#nana').onclick=()=>location.hash='nivel/0';
 }
 document.title=(app.querySelector('h1,h2')?.innerText.replace(/\n/g,' ')||'Inicio')+' · Capricornio';
 window.scrollTo(0,0);
 const target=page==='rutas'?document.querySelector('#rutas'):app;
 target.tabIndex=-1;
 target.focus({preventScroll:true});
 if(page==='rutas')target.scrollIntoView();
}
window.addEventListener('hashchange',render);
render();
