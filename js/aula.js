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
 `<a class="card" href="${library?url:link(i)}" ${library?'target="_blank" rel="noopener noreferrer"':''}>
 <div class="row"><span class="icon"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg></span><span>${library?'↗':count(i)+' / 10'}</span></div>
 <h3>${name}</h3><p>${library?topic:goal}</p><b>${library?source:count(i)===10?'Repasar →':count(i)?'Continuar →':'Empezar →'}</b></a>`).join('')+'</div>';
}
function home(){
 return `<div class="hero"><div><span class="tag">Educación gratuita en español</span>
 <h1>Aprende tecnología<br><em>a tu ritmo.</em></h1>
 <p>Encuentra recursos gratuitos y practica con casos reales de estudio y trabajo. Nana te da pistas y te explica cada solución.</p>
 <div class="actions"><a class="btn" href="#rutas">Explorar rutas →</a><a class="btn soft" href="${total()?'#avance':'#reto/0/0'}">${total()?'Continuar':'Probar un reto'}</a></div></div>
 <div class="art"><span class="star">✦</span><img src="img/gato.webp" alt="Nana, la gata naranja de Capricornio"><button id="nana">¡Hola! Soy Nana ✧</button><span class="star">✦</span></div></div>
 <section id="rutas"><div class="row"><h2>¿Qué quieres aprender?</h2><span>8 rutas · 10 retos por ruta</span></div>${cards()}</section>
 <section><h2>Estudia con pocos datos</h2><p>Los retos funcionan sin videos ni instalaciones. Guarda una copia para practicar cuando no tengas internet. Los enlaces de la biblioteca sí requieren conexión.</p>
 <a class="btn soft" href="capricornio-offline.html" download>Descargar para estudiar sin conexión ↓</a></section>`;
}
function check(value,answer,i,j){
 const tidy = s=>s.trim().replaceAll('−','-');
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
 <form class="panel"><small>${j<5?'Práctica guiada':'Aplicación'} · Reto ${j+1} de 10 ${done.has(id)?'· Resuelto':''}</small>
 <h2>${title}</h2><pre></pre><label for="answer">${question}</label>
 <input id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe tu respuesta" required maxlength="300">
 ${i===5?'<span>Práctica de sintaxis según el modelo. Otras consultas equivalentes pueden diferir.</span>':''}
 <details ${j<5?'open':''}><summary>Pista de Nana</summary><p>${hint}</p></details>
 <div class="actions"><button>Comprobar</button><button type="button" class="soft" id="show">Ver solución</button></div>
 <div role="status"><p id="feedback"></p></div><div id="next"></div></form>
 <a href="${url}" target="_blank" rel="noopener noreferrer">${topic} · ${source} ↗</a><p>${note()}</p></div>`;
 app.querySelector('pre').textContent=sample;
 const input=app.querySelector('input'), feedback=app.querySelector('#feedback');
 const solution=()=>answer+' — '+why;
 app.querySelector('#show').onclick=()=>{
  feedback.className='';
  feedback.textContent=solution()+' Ver la solución no suma puntos. Intenta reproducirla.';
  input.focus();
 };
 app.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  if(!check(input.value,answer,i,j)){
   feedback.className='';
   feedback.textContent='Revisa tu respuesta. '+hint;
   input.select();
   return;
  }
  done.add(id);
  try{localStorage.setItem(key,JSON.stringify([...done]));}catch{saved=false;}
  feedback.className='good';
  feedback.textContent='¡Correcto! '+why+'\n'+count(i)+' de 10 resueltos. '+note();
  app.querySelector('[aria-current]').classList.add('yes');
  const next=ids(i).findIndex((k,n)=>n>j&&!done.has(k));
  const end=count(i)===10;
  app.querySelector('#next').innerHTML=`<a class="btn" href="${end?'#avance':next<0?link(i):'#reto/'+i+'/'+next}">${end?'Ruta completa · Ver progreso':'Siguiente reto'} →</a>`;
  app.querySelector('#next a').focus();
 };
}
function render(){
 const [page,a,b]=location.hash.slice(1).split('/');
 const inner=content=>app.innerHTML='<div class="inner">'+content+'</div>';
 if(page==='reto'&&/^[0-7]$/.test(a)&&/^[0-9]$/.test(b)) practice(+a,+b);
 else if(page==='biblioteca') app.innerHTML='<div class="inner"><small>Biblioteca abierta</small><h2>Consulta las fuentes</h2><p>Lecturas externas gratuitas por tema. Requieren conexión y se abren en otra pestaña.</p></div>'+cards(true);
 else if(page==='avance') app.innerHTML=`<div class="inner"><small>Mi progreso</small><h2>${total()} de 80 retos resueltos</h2><progress aria-label="Progreso total" max="80" value="${total()}"></progress><p>Cada reto correcto cuenta una sola vez. ${note()}</p>${back}</div>${cards()}`;
 else if(page==='privacidad'){
  inner(`<h2>Tu privacidad</h2><p>Esta aula pública guarda únicamente los identificadores de los retos resueltos en tu navegador. No pide correo ni contraseña. En un equipo compartido otras personas pueden ver tu avance. Si borras los datos del navegador, perderás el historial local. Cada copia descargada puede tener un historial independiente.</p><p>GitHub Pages sirve la página. Los sitios de la biblioteca aplican sus propias políticas al abrirlos.</p><button id="clear">Borrar avance de esta aula</button>`);
  app.querySelector('#clear').onclick=()=>{if(confirm('¿Borrar los retos resueltos en este navegador?')){try{localStorage.removeItem(key);}catch{saved=false;}done.clear();location.hash='avance';}};
 }
 else if(page==='proyecto') inner(`<small>Proyecto educativo · SENA</small><h2>Que el costo no decida quién aprende.</h2><p>Soy Yésica Chaparro, estudiante de Análisis y Desarrollo de Software. Creé Capricornio para conectar a quienes tienen poco presupuesto o conexión limitada con recursos gratuitos y un espacio donde practicar en español.</p><p>En cada ruta resuelves cinco casos guiados y aplicas lo aprendido en otros cinco. Puedes consultar las pistas, volver a intentar y revisar por qué funciona cada solución.</p><div class="actions">${back}<a href="https://github.com/tm9880380-code/capricornio-plus">Ver código en GitHub ↗</a></div>`);
 else{
  app.innerHTML=home();
  app.querySelector('#nana').onclick=()=>location.hash='reto/1/0';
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
