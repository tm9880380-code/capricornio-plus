// Una lectura por paso. El vídeo es opcional y solo se carga en YouTube.
const mdn='https://developer.mozilla.org/es/docs/', py='https://docs.python.org/es/3/tutorial/',
 ms='https://learn.microsoft.com/es-es/', excel='https://support.microsoft.com/es-es/excel/',
 sql=ms+'sql/t-sql/queries/', ml='https://developers.google.com/machine-learning/crash-course/',
 cf='https://www.cloudflare.com/es-es/learning/', linux='https://www.debian.org/doc/manuals/debian-handbook/sect.rights-management.es.html',
 metrics=ml+'classification/accuracy-precision-recall?hl=es-419',
 red=cf+'network-layer/what-is-a-subnet/', html=mdn+'Web/HTML/Reference/Elements/';
// Tema, punto de atención, lectura, video y ejemplo local.
const cursos=[
[
['¿Qué protege la ciberseguridad?','Busca qué significa proteger la información. Piensa en las notas de una clase. ¿Quién debería verlas y quién podría cambiarlas?',cf+'security/what-is-cyber-security/','TM-OT1U3P0k','Las notas deben ser privadas, mantenerse correctas y estar disponibles cuando se necesiten. La confidencialidad protege quién puede verlas. La integridad evita cambios indebidos. La disponibilidad permite consultarlas a tiempo.'],
['¿Qué es Linux?','Lee el inicio de la página sobre Debian. Identifica qué hace un sistema operativo y cómo se relacionan Debian y Linux.','https://www.debian.org/intro/about.es.html','__y5MBJKrEY','El sistema operativo gestiona programas, archivos y usuarios. Un navegador es una aplicación y un documento guardado es un archivo. Ubuntu y Debian son distribuciones que usan el núcleo Linux. Aquí basta con leer ejemplos. No necesitas instalar nada.'],
['Personas, grupos y archivos','Busca la diferencia entre un usuario y un grupo. Imagina una carpeta para docentes y otra para estudiantes.',ms+'windows/security/identity-protection/access-control/access-control','dGKj6_6WzDk','Un archivo guarda información. Una carpeta organiza archivos. Ana es una usuaria y Docentes es un grupo. Se puede permitir que Ana edite un archivo y que el grupo solo lo lea.'],
['Cómo leer los permisos de un archivo','En la sección sobre permisos, identifica los tres bloques. Aprende primero a leerlos, sin ejecutar comandos.',linux,'ac9RIrRn5uU','En «- | rw- | r-x | ---», el primer signo indica el tipo de archivo. Luego vienen dueño, grupo y otros. r permite leer, w escribir y x ejecutar. Un guion indica que falta ese permiso. El grupo tiene r-x.'],
['De letras a números','Busca la representación octal. Trabaja con un bloque de tres signos a la vez.',linux,'JryvrTazILQ','Leer vale 4, escribir vale 2 y ejecutar vale 1. La suma de r-x es 4 + 1 = 5. Ningún permiso vale 0.'],
['Dar solo el acceso necesario','Fíjate en el orden de las tres cifras. Compara los permisos del dueño con los de otras personas.',linux,'','En 740, el dueño tiene 7 (rwx), el grupo tiene 4 (r--) y otros tienen 0 (---). Cada cifra corresponde a un bloque.'],
['Carpetas y archivos','Busca qué cambia cuando el permiso x se aplica a un directorio.',linux,'','En una carpeta, r permite listar nombres y x atravesarla. Poder atravesar una carpeta no garantiza poder leer el archivo que contiene.'],
['Revisar quién tiene acceso','Revisa los ejemplos de permisos y localiza qué bloque cambiarías si el problema afecta a personas ajenas al grupo.',linux,'','Si un archivo tiene 604, el último 4 da lectura a otros. Para que solo su dueña pueda leerlo y editarlo, el ejemplo quedaría en 600.']
],
[
['Variables en Python','Identifica dónde se guarda un valor y qué sucede cuando cambia.',py+'introduction.html#using-python-as-a-calculator','Kp4Mvapo5kc&t=2937s','Una variable guarda un valor. Si libres vale 8 y reservas 3 lugares, libres pasa a valer 5.'],
['Comparar dos cantidades','Busca la instrucción if y las condiciones que deciden qué se hace.',py+'controlflow.html#if-statements','Kp4Mvapo5kc&t=21441s','3 < 3 es falso. En cambio, 3 <= 3 es verdadero porque acepta igualdad.'],
['Contar repeticiones','Busca la función range y observa dónde termina.',py+'controlflow.html#the-range-function','Kp4Mvapo5kc&t=23822s','range(1, 7, 2) produce 1, 3 y 5. El límite final queda fuera.'],
['Dividir en grupos','Localiza // y % en los ejemplos con números.',py+'introduction.html#numbers','','17 // 5 da 3 grupos completos y 17 % 5 da 2 personas restantes.'],
['Probar el límite','Vuelve a las condiciones. Prueba mentalmente un valor menor, uno igual y otro mayor.',py+'controlflow.html#if-statements','','Si hay 4 puestos, verifica qué sucede con 3, 4 y 5 inscritos antes de admitir a alguien más.']
],
[
['Etiquetas que identifican campos','Busca cómo vincular una etiqueta y su campo mediante for e id.',html+'label','SVbMMJ7vT3I','Si el campo tiene id="ciudad", la etiqueta lleva for="ciudad". Al pulsarla se activa el campo.'],
['Una opción o varias','Compara radio y checkbox en la lista de tipos de entrada.',html+'input','SOCQHj4LA_w','Usa radio con el mismo nombre para elegir un turno. Usa checkbox para marcar varios intereses.'],
['Requisitos de un formulario','Localiza required y maxlength.',mdn+'Learn_web_development/Extensions/Forms/Form_validation','','required pide un valor y maxlength limita el largo de un texto.'],
['Botones y envíos','Mira el atributo type y qué hace cada valor.',html+'button','','Dentro de un formulario, un botón de tipo button sirve para acciones locales y submit inicia el envío.'],
['Espacio en una pantalla','Identifica el margen, el borde y el interior de una caja.',mdn+'Learn_web_development/Core/Styling_basics/Box_model','','En 400 píxeles con márgenes de 10 a ambos lados quedan 380. Para dos columnas resta también el espacio entre ellas antes de dividir.']
],
[
['Cómo se comunican dos aplicaciones','Identifica quién envía la petición y quién contesta.',mdn+'Web/HTTP/Guides/Overview','PuumW1r7ij0','Una API permite que dos programas intercambien información. GET consulta un recurso. POST puede crear uno nuevo.'],
['Rutas y recursos','Ubica la ruta en las partes de una URL.',mdn+'Learn_web_development/Howto/Web_mechanics/What_is_a_URL','','En /cursos/12, cursos es la colección y 12 identifica un elemento.'],
['Aplicar filtros','Busca los parámetros que aparecen después del signo de interrogación.',mdn+'Learn_web_development/Howto/Web_mechanics/What_is_a_URL','','En /cursos?tema=redes se filtra la colección por el campo tema.'],
['Respuestas exitosas','En las respuestas satisfactorias busca 201 y 204.',mdn+'Web/HTTP/Reference/Status','','201 indica que se creó un recurso. 204 significa que la acción tuvo éxito sin devolver contenido.'],
['Interpretar un problema','Busca los códigos 404 y 409 y compara el motivo.',mdn+'Web/HTTP/Reference/Status','','404 indica que no se encontró el recurso. 409 avisa de un conflicto con su estado actual.']
],
[
['Filas y registros repetidos','Identifica qué columna distingue a una persona de otra. No necesitas Excel para practicar.',excel+'find-and-remove-duplicates','','Si cada código representa una persona, A, A y B son tres registros de dos personas.'],
['Qué significa un porcentaje','Identifica la parte y el total antes de dividir.',excel+'calculate-percentages','Bmt1vmdT844','Si asisten 8 de 10, el porcentaje es 8 ÷ 10 × 100 = 80 %.'],
['Calcular la media','Busca cómo se tratan los ceros y las celdas vacías.',excel+'functions/average-function','dfxCsCZ1c3A','En 6, 0 y un dato ausente, solo hay dos valores registrados. La media es 3.'],
['Encontrar la mediana','Compara los ejemplos con cantidad par e impar de valores.',excel+'functions/median-function','','Ordena primero. En 1, 3, 7 y 21 los dos centrales son 3 y 7. Su media es 5.'],
['Resumir grupos de distinto tamaño','Busca cómo calcular una parte de un total. Combina las cantidades antes de obtener el porcentaje.',excel+'calculate-percentages','','Con 1 de 2 y 3 de 8, en conjunto asistieron 4 de 10. Eso equivale a 40 %.']
],
[
['Tablas y columnas','Busca el primer ejemplo de SELECT. Identifica de qué tabla vienen los datos.',sql+'select-examples-transact-sql?view=sql-server-ver17','IkWjLBIolso','Cada fila representa un registro y cada columna un dato. SELECT ciudad FROM sedes devuelve la columna ciudad.'],
['Filtrar con WHERE','Busca el ejemplo que selecciona filas según una condición.',sql+'where-transact-sql','','SELECT nombre FROM sedes WHERE aulas > 1 devuelve las sedes con más de un aula.'],
['Contar filas','Busca COUNT(*) y comprueba qué cuenta.',ms+'sql/t-sql/functions/count-transact-sql?view=sql-server-ver17','','SELECT COUNT(*) FROM sedes devuelve cuántas filas tiene la tabla.'],
['Ordenar una consulta','Compara ASC y DESC.',sql+'select-order-by-clause-transact-sql','','SELECT ciudad FROM sedes ORDER BY ciudad ASC ordena las ciudades de forma ascendente.'],
['Agrupar resultados','Localiza el uso de GROUP BY con una función de agregación.',sql+'select-group-by-transact-sql','','SELECT ciudad, COUNT(*) FROM sedes GROUP BY ciudad cuenta las sedes de cada ciudad.']
],
[
['Cómo aprende un modelo','Identifica para qué se reservan datos de prueba.',ml+'overfitting/dividing-datasets?hl=es-419','','Un clasificador separa mensajes en categorías. Aprende con unos ejemplos y se evalúa con otros para saber si funciona con casos nuevos.'],
['Distinguir dos tipos de error','En la matriz de confusión compara la predicción y el resultado real.',ml+'classification/thresholding?hl=es-419','uaGMk43XTOw','Un falso positivo es una alarma injustificada. Un falso negativo es una urgencia que pasó inadvertida.'],
['Calcular la precisión','Busca el apartado de precisión y mira qué cantidad se usa como divisor.',metrics,'','De 10 alertas, 8 acertadas dan una precisión del 80 %.'],
['Calcular la cobertura','Busca la métrica recall o sensibilidad. El divisor cambia.',metrics,'','De 10 urgencias reales, detectar 7 significa una cobertura del 70 %.'],
['Comparar clasificadores','Lee cómo elegir una métrica según el coste del error.',metrics,'','Si omitir un caso es muy costoso, busca menos falsos negativos. Si hay pocas personas revisando alertas, considera también los falsos positivos.']
],
[
['Direcciones IP y redes','Ubica las partes de una dirección IPv4. Fíjate en la máscara de red.',red,'csKXjZRz1aY','Una IP identifica una conexión de red. En 10.1.2.9/24 los tres primeros números identifican la red 10.1.2.0.'],
['La salida de una red','Busca cómo un router conecta redes. En estos ejemplos la puerta de enlace pertenece a la red local.',red,'','Un equipo 10.1.2.8/24 puede usar 10.1.2.1 como puerta de enlace si esa es la dirección local del router.'],
['Nombres y configuración automática','Lee qué datos proporciona DHCP y distingue ese trabajo del de DNS.',ms+'windows-server/troubleshoot/dynamic-host-configuration-protocol-basics','','DHCP entrega la configuración de red. DNS permite resolver un nombre de dominio a una dirección.'],
['Capacidad de una subred','Fíjate en cuántos bits quedan para equipos después del prefijo.',red,'LGAMisvrnlw','IPv4 usa 32 bits. Con /26 quedan 6. En esta red clásica hay 64 direcciones y se reservan dos, lo que deja 62.'],
['Tiempo de descarga','Identifica la diferencia entre bits y bytes. Compara las unidades antes de dividir.','https://es.wikipedia.org/wiki/Megabit','','1 MB son 8 megabits. Con 4 megabits por segundo, un archivo de 5 MB tarda como mínimo 40 ÷ 4 = 10 segundos.']
]];
const preguntas=[
 [['¿Qué acción protege la privacidad de las notas?','Dar acceso solo a las personas autorizadas','Compartir el archivo con cualquiera',0],['En Linux, ¿qué representa la w en un permiso?','Leer','Escribir',1]],
 [['¿Qué guarda una variable?','Un valor','Una pantalla',0],['¿Cuántos valores produce range(3)?','Cuatro','Tres',1]],
 [['¿Qué permite introducir texto?','Un título','Un campo de entrada',1],['¿Qué atributo de label enlaza con el id del campo?','for','name',0]],
 [['¿Quién responde a la petición del navegador?','El servidor','El teclado',0],['¿Qué método consulta un recurso?','POST','GET',1]],
 [['¿Cuántas personas distintas representan A, B, A?','Tres','Dos',1],['¿Qué porcentaje es 1 de 4?','25 %','40 %',0]],
 [['En una tabla de estudiantes, ¿qué representa cada estudiante?','Una fila','El nombre de la tabla',0],['¿Qué cláusula filtra filas?','ORDER BY','WHERE',1]],
 [['¿Para qué sirve un clasificador?','Para borrar mensajes','Para asignar categorías',1],['¿Qué es un falso positivo?','Una alerta equivocada','Una urgencia sin detectar',0]],
 [['¿Qué identifica una dirección IP en una red?','Una interfaz conectada','Una contraseña',0],['¿Qué servicio traduce nombres a direcciones?','DHCP','DNS',1]]
];
const rutaKey='capricornio.lecciones.v1';
let rutas={};
try{rutas=JSON.parse(localStorage.getItem(rutaKey)||'{}')||{};}catch{rutas={};}
function guardar(){
 try{localStorage.setItem(rutaKey,JSON.stringify(rutas));}catch{saved=false;}
}
function empezar(i,n,resultado){
 rutas[i]={leidas:[],...rutas[i],inicio:n,paso:n,fase:'clase',resultado};
 guardar();
 location.hash='clase/'+i;
}
function destino(i){
 const r=rutas[i];
 if(!r)return '#nivel/'+i;
 if(r.fase==='practica')return urlPractica(i,r.paso);
 if(r.fase==='clase')return '#clase/'+i;
 return count(i)===10?'#mapa/'+i:link(i);
}
const titulo=i=>'<div class="row">'+back+'<span>'+talleres[i][0]+'</span></div>';
function nivel(i){
 app.innerHTML=`<div class="inner">${titulo(i)}<div class="panel">
 <small>Nana · Antes de empezar</small><h2>¿Qué tanto sabes de ${talleres[i][0].toLowerCase()}?</h2>
 <p>Elige por dónde comenzar. Puedes cambiar de nivel en cualquier momento sin perder tu avance.</p>
 <div class="choices"><button id="cero">Empiezo desde cero →</button><button class="soft" id="nivel">Ya sé algo · Ubícame con dos preguntas</button><a class="btn soft" href="#mapa/${i}">Quiero elegir una lección</a></div></div></div>`;
 app.querySelector('#cero').onclick=()=>empezar(i,0,'Vamos paso a paso desde el principio.');
 app.querySelector('#nivel').onclick=()=>prueba(i,0,0);
}
function prueba(i,n,puntos){
 const [q,a,b,correcta]=preguntas[i][n];
 app.innerHTML=`<div class="inner">${titulo(i)}<div class="panel"><small>Orientación · ${n+1} de 2</small><h2>${q}</h2>
 <p>Esto solo sirve para sugerirte una primera lectura.</p><div class="choices">${[a,b,'Todavía no lo sé'].map((s,k)=>`<button class="soft" id="op${k}">${s}</button>`).join('')}</div></div></div>`;
 for(let k=0;k<3;k++)app.querySelector('#op'+k).onclick=()=>{
  const aciertos=puntos+Number(k===correcta);
  if(!n)return prueba(i,1,aciertos);
  const desde=aciertos===2?(i===0?4:2):aciertos;
  empezar(i,desde,aciertos+' de 2 respuestas correctas. Te sugiero empezar aquí. Puedes repasar las anteriores en el temario.');
 };
 app.querySelector('button').focus();
}
function mapa(i){
 const r=rutas[i];
 app.innerHTML=`<div class="inner">${titulo(i)}<h2>Temario de ${talleres[i][0].toLowerCase()}</h2>
 <p>${completadas(i)} de ${cursos[i].length} prácticas completas · ${count(i)} de 10 retos finales resueltos</p>
 <div class="choices">${cursos[i].map(([t],j)=>`<div class="row modulo">
 <div class="nombre"><strong>${j+1}. ${t}</strong><span>${r?.leidas.includes(j)?'Lectura marcada · ':''}${cantidad(i,j)} de 4 ejercicios</span></div>
 <div class="actions"><button class="soft" id="leccion${j}">Estudiar</button><a class="btn" href="${urlPractica(i,j)}">${cantidad(i,j)===4?'Repetir':cantidad(i,j)?'Continuar':'Practicar'} →</a></div></div>`).join('')}</div>
 <p><a href="#nivel/${i}">Volver a elegir mi nivel</a></p>${r?.final?'<a class="btn" href="'+link(i)+'">Retos finales →</a>':''}</div>`;
 cursos[i].forEach((_,j)=>app.querySelector('#leccion'+j).onclick=()=>empezar(i,j,'Lección elegida en el temario.'));
}
function clase(i){
 const r=rutas[i],lista=cursos[i];
 if(!r||!lista[r.paso])return nivel(i);
 if(r.fase!=='clase'){r.fase='clase';guardar();}
 const j=r.paso,[tema,objetivo,url,video,ejemplo]=lista[j],fin=j===lista.length-1;
 const fuente=new URL(url).hostname.replace(/^www\./,'');
 app.innerHTML=`<div class="inner">${titulo(i)}
 <div class="panel"><div class="row"><small>Lección ${j+1} de ${lista.length}</small><a href="#mapa/${i}">Ver temario</a></div>
 <progress aria-label="Prácticas completas" max="${lista.length}" value="${completadas(i)}"></progress>
 <div class="row"><strong>Práctica de la lección · ${cantidad(i,j)} de 4</strong><a href="${urlPractica(i,j)}">${cantidad(i,j)===4?'Repetir':'Practicar ahora'} →</a></div>
 ${r.resultado&&j===r.inicio?'<p>'+r.resultado+'</p>':''}
 <h2>${tema}</h2><p>${objetivo}</p>
 <div class="guide"><img src="img/gato.webp" alt="" width="60"><div><strong>Nana te explica</strong><br>${ejemplo}</div></div>
 <h3>Para aprender</h3>
 <div class="choices"><a class="btn soft" href="${url}" target="_blank" rel="noopener noreferrer">Leer en ${fuente} ↗</a>
 ${video?'<a class="btn soft" href="https://www.youtube.com/watch?v='+video+'" target="_blank" rel="noopener noreferrer">Ver tutorial en YouTube ↗</a>':''}</div>
 <p>Se abre otra pestaña. Regresa aquí para continuar. Si tienes pocos datos, puedes estudiar con el ejemplo de Nana.</p>
 <div class="actions"><button id="seguir">${cantidad(i,j)===4?(fin?'Ir a retos finales →':'Siguiente lección →'):'Ya estudié · Practicar esta lección →'}</button>
 ${j?'<button class="soft" id="anterior">← Anterior</button>':''}</div>
 </div><a href="#nivel/${i}">Cambiar mi punto de partida</a><p>${note()}</p></div>`;
 const mover=n=>{r.paso=n;r.fase='clase';guardar();clase(i);window.scrollTo(0,0);app.focus({preventScroll:true});};
 if(j)app.querySelector('#anterior').onclick=()=>mover(j-1);
 app.querySelector('#seguir').onclick=()=>{
  if(!r.leidas.includes(j))r.leidas.push(j);
  if(cantidad(i,j)<4){r.fase='practica';guardar();location.hash=urlPractica(i,j);return;}
  if(!fin)return mover(j+1);
  r.fase='retos';r.final=true;guardar();location.hash=link(i);
 };
}
