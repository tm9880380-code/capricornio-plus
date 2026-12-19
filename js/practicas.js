// Cuatro actividades por lección. Las opciones se rotan al mostrarlas.
const ejercicio = (pregunta, respuesta, pista, razon, opciones=[], tipo='texto') =>
 ({pregunta,respuesta:String(respuesta),pista,razon,opciones,tipo});
const elegir = (opciones, casos) => casos.map(([q,n,h,r])=>ejercicio(q,opciones[n],h,r,opciones));
const escribir = (pista, casos, tipo) => casos.map(([q,a,r,h])=>ejercicio(q,a,h||pista,r,[],tipo));
const practicas = [
[
 [
 ...elegir(['Confidencialidad','Integridad','Disponibilidad'],[
  ['Una lista de notas se publica por error y cualquiera puede leerla. ¿Qué se perdió?',0,'Las notas siguen correctas. Piensa en quién las puede ver.','La confidencialidad limita quién puede ver los datos. Aquí los vio gente sin permiso.'],
  ['Alguien cambia una nota de 4 a 2 sin autorización. ¿Qué se afectó?',1,'Los datos cambiaron. ¿Siguen siendo fiables?','La integridad consiste en mantener la información correcta y evitar cambios indebidos.'],
  ['Las notas están bien guardadas, pero el portal no abre el día de la entrega. ¿Qué falló?',2,'La profesora tiene permiso, pero no puede consultar los datos a tiempo.','La disponibilidad permite usar la información cuando hace falta.']
 ]),
 ejercicio('Debes enviarle su nota a cada estudiante. ¿Qué opción mantiene privadas las demás notas?','Enviar a cada persona solo su resultado','Piensa en lo que podrá ver cada destinatario.','Cada estudiante recibe solo la información que le corresponde.',['Enviar la lista al grupo','Enviar a cada persona solo su resultado','Poner la lista en un enlace abierto'])
 ],
 [
 ...elegir(['Sistema operativo','Aplicación','Archivo'],[
  ['¿Qué gestiona los usuarios, los programas y los archivos de un computador?',0,'Es la base sobre la que funcionan los programas.','El sistema operativo coordina los recursos del equipo.'],
  ['Abres un documento llamado tarea.txt. ¿Qué es tarea.txt?',2,'Contiene datos guardados.','El documento es un archivo. El editor que lo abre es una aplicación.']
 ]),
 ejercicio('¿Qué tienen en común Ubuntu y Debian?','Usan el núcleo Linux','El núcleo conecta el software con los recursos del equipo.','Son distribuciones distintas que utilizan Linux como núcleo.',['Son dos navegadores','Usan el núcleo Linux','Son formatos de texto']),
 ejercicio('En la biblioteca usas Ubuntu, abres Firefox y lees guia.pdf. ¿Cuál de los tres es la aplicación?','Firefox','Distingue el sistema, el programa que abres y el documento que lees.','Firefox es el programa. Ubuntu es el sistema y guia.pdf es el archivo.',['Ubuntu','Firefox','guia.pdf'])
 ],
 [
 ...elegir(['Una cuenta de usuario','Un grupo','Un archivo','Una carpeta'],[
  ['El colegio reúne las cuentas de seis profesoras bajo el nombre Docentes. ¿Qué es Docentes?',1,'Una regla aplicada a ese conjunto puede servir para varias personas.','Un grupo reúne cuentas para administrar sus permisos en conjunto.'],
  ['Ana entra con su identificador personal. ¿Qué representa ese acceso individual?',0,'La identidad corresponde a una sola persona.','La cuenta permite identificar a Ana de forma individual.'],
  ['En la carpeta Curso hay un documento llamado asistencia.csv. ¿Qué es asistencia.csv?',2,'El documento contiene los registros. Curso los organiza.','El archivo contiene datos. La carpeta puede contener varios archivos.']
 ]),
 ejercicio('Ana debe corregir la lista. El resto de Docentes solo necesita consultarla. Elige la regla adecuada.','Ana edita y Docentes solo lee','Quien consulta no necesita poder cambiar la lista.','Separar los permisos permite corregir sin dar a todo el grupo acceso de edición.',['Todos editan','Ana edita y Docentes solo lee','Solo Ana lee y nadie edita'])
 ],
 escribir('Separa el tipo de archivo. Después van dueño, grupo y otros. Cada bloque tiene tres signos.',[
  ['En «- | rw- | r-- | ---», copia los tres signos del dueño.','rw-','El primer bloque permite leer y escribir. El guion final indica que no se ejecuta.'],
  ['En «- | rwx | r-x | ---», copia los tres signos del grupo.','r-x','El bloque central permite leer y ejecutar, pero no escribir.'],
  ['En «-rw-r-----», ¿qué tres signos corresponden a otros?','---','Los últimos tres guiones indican que otros no reciben permisos.'],
  ['Escribe los tres signos para que un grupo pueda leer un archivo sin escribir ni ejecutar.','r--','Solo la primera posición tiene una letra. Las otras dos llevan guiones.','Las posiciones son r, w, x. Sustituye por guiones los permisos ausentes.']
 ],'permisos'),
 escribir('Suma solo los permisos presentes. r vale 4, w vale 2 y x vale 1.',[
  ['Convierte r-- en una cifra.',4,'Solo aparece r, que vale 4.'],
  ['¿Cuánto vale el bloque -wx?',3,'Escritura más ejecución da 2 + 1.'],
  ['Convierte rwx en una cifra.',7,'4 + 2 + 1 da 7.'],
  ['Convierte el número 6 en tres signos.','rw-','6 se descompone en 4 + 2. No queda valor para la x.']
 ],'permisos'),
 escribir('Escribe tres cifras en orden dueño, grupo y otros. Lectura vale 4, escritura 2 y ejecución 1.',[
  ['Convierte «rwx | r-x | ---» en tres cifras.',750,'Los bloques valen 7, 5 y 0.'],
  ['El dueño lee y escribe. El grupo también lee y escribe. Otros no tienen acceso. ¿Qué código corresponde?',660,'Cada bloque rw- vale 6. El último vale 0.'],
  ['Un guion de automatización solo debe poder leerse y ejecutarse por su dueña. Escribe el código mínimo.',500,'La dueña necesita 4 + 1. Los dos bloques restantes quedan a cero.'],
  ['Un documento tiene 664. Quita la escritura al grupo sin tocar los demás permisos. ¿Qué código queda?',644,'Solo cambia la cifra central, de 6 a 4.']
 ]),
 elegir(['Solo r','Solo x','r y x','Ninguno'],[
  ['En una carpeta, ¿qué permiso basta para listar únicamente los nombres?',0,'No necesitas entrar en los archivos para leer la lista de nombres.','r permite ver los nombres. Consultar detalles puede requerir x.'],
  ['Conoces la ruta exacta. ¿Qué permiso mínimo permite atravesar una carpeta?',1,'Atravesar un directorio y leer su listado son acciones diferentes.','x permite recorrer la ruta. El archivo final tiene sus propios permisos.'],
  ['Quieres listar los nombres y atravesar la carpeta. ¿Qué necesitas?',2,'Combina las dos acciones anteriores.','r sirve para listar y x para atravesar.'],
  ['Una carpeta tiene --- para otros. ¿Qué permisos reciben por ese bloque?',3,'Cada guion representa un permiso ausente.','Los tres permisos están ausentes.']
 ]),
 escribir('Lee cada cifra por separado. Escribe el nuevo código de tres cifras o el nombre pedido.',[
  ['a.csv tiene 600 y b.csv tiene 604. ¿Qué archivo da lectura a otros? Escribe su nombre.','b.csv','El último 4 permite leer a otros.'],
  ['El archivo tiene 646. El grupo conserva lectura y otros deben perder todo acceso. ¿Qué código queda?',640,'Solo se cambia el bloque final de 6 a 0.'],
  ['informe.txt tiene 640 y lista.txt tiene 660. ¿En cuál puede escribir el grupo? Escribe el nombre.','lista.txt','La cifra central 6 incluye el permiso de escritura.'],
  ['Un documento tiene 777. La dueña necesita leer y editar, el grupo solo leer y otras personas solo leer. Nadie debe ejecutar. ¿Qué código eliges?',644,'La dueña recibe 6. Los otros dos bloques reciben 4 cada uno.']
 ])
],
[
 escribir('Sigue las asignaciones en orden. Escribe solo el valor final.',[
  ['x = 7. Después x = x + 4. ¿Cuánto vale x?',11,'El nuevo valor sustituye al anterior.'],
  ['Hay 16 puestos y 5 ocupados. ¿Cuánto vale libres = 16 - 5?',11,'Se restan los ocupados del total.'],
  ['a = 3, b = a y después a = 8. ¿Cuánto vale b?',3,'b recibió el número 3 antes del cambio de a.'],
  ['Hay 9 cupos. Se reservan 4, se libera 1 y se reservan 2. ¿Cuántos quedan?',4,'9 − 4 + 1 − 2 da 4.']
 ]),
 elegir(['<','<=','>','>='],[
  ['Completa «edad __ 18» para admitir personas de 18 años o más.',3,'Incluye los 18 años.','Mayor o igual incluye el valor límite.'],
  ['Completa «peso __ 5» para aceptar únicamente pesos inferiores a 5.',0,'El valor 5 queda fuera.','El signo menor que excluye la igualdad.'],
  ['Completa «gasto __ saldo» para permitir gastar como máximo el saldo disponible.',1,'Se permite gastar exactamente el saldo.','Menor o igual acepta cualquier gasto hasta el saldo.'],
  ['Completa «stock __ 0» para mostrar solo productos con existencias positivas.',2,'Un producto con cero unidades debe quedar fuera.','Mayor que cero excluye los productos agotados.']
 ]),
 escribir('El número final de range queda fuera. Avanza según el paso indicado. Si falta, suma 1.',[
  ['¿Cuál es el primer valor de range(4, 9)?',4,'El recorrido comienza en 4.'],
  ['¿Cuál es el último valor de range(3, 8)?',7,'El 8 queda excluido.'],
  ['¿Cuántos valores genera range(0, 12, 3)?',4,'Son 0, 3, 6 y 9.'],
  ['¿Cuántas vueltas hace range(5, 5)?',0,'El comienzo ya coincide con el límite excluido.']
 ]),
 escribir('El cociente entero // cuenta grupos completos. El residuo % indica cuánto queda.',[
  ['¿Cuánto da 14 // 3?',4,'Cuatro grupos usan 12 elementos.'],
  ['¿Cuánto da 14 % 3?',2,'Sobran dos de los 14 elementos.'],
  ['Tienes 36 fotos y caben 8 por página. ¿Cuántas páginas completas llenas?',4,'Cuatro páginas contienen 32 fotos.'],
  ['Con 36 fotos y 8 por página, ¿cuántas páginas necesitas en total?',5,'Las cuatro fotos sobrantes necesitan otra página.']
 ]),
 escribir('Busca el punto donde cambia la decisión. Usa números enteros.',[
  ['Se admiten edades desde 16 años. ¿Cuál es la edad mínima aceptada?',16,'El límite se incluye.'],
  ['Si la condición es edad > 16, ¿cuál es el primer valor admitido?',17,'El operador estricto excluye 16.'],
  ['Una bolsa admite hasta 10 kg. ¿Qué peso válido rechazaría la condición peso < 10?',10,'El peso exacto de 10 se pierde por usar un operador estricto.'],
  ['El programa acepta cantidades >= 0 y solo debería aceptar cantidades positivas. ¿Qué valor demuestra el fallo?',0,'Cero cumple la condición escrita pero no es positivo.']
 ])
],
[
 escribir('El atributo for de la etiqueta debe coincidir con el id del campo, incluidas las mayúsculas.',[
  ['El campo tiene id="barrio". Escribe el valor de for.','barrio','La etiqueta apunta al identificador del campo.'],
  ['La etiqueta tiene for="miNombre". ¿Qué id debe tener el campo?','miNombre','El identificador conserva la N mayúscula.'],
  ['El campo tiene id="cel" y name="telefono". ¿Qué valor corresponde a for?','cel','El atributo name se usa al enviar el formulario.'],
  ['El campo tiene id="sedeSur". La etiqueta apunta a "sedesur". Escribe el valor corregido de for.','sedeSur','Los identificadores distinguen entre S y s.']
 ],'exacto'),
 elegir(['radio','checkbox'],[
  ['Solo se permite un turno entre mañana, tarde y noche. ¿Qué tipo usas para cada opción con el mismo nombre?',0,'Las opciones se excluyen.','Los botones radio del mismo grupo permiten una elección.'],
  ['Puedes elegir varios talleres al mismo tiempo. ¿Qué tipo sirve?',1,'Cada elección es independiente.','Las casillas se marcan por separado.'],
  ['Quieres una sola casilla opcional para recibir novedades. ¿Qué tipo eliges?',1,'Debe poder desmarcarse.','Una casilla permite activar o desactivar una preferencia.'],
  ['Los usuarios marcan a la vez dos sedes y solo deben elegir una. ¿Qué tipo usarías con el mismo name?',0,'Se necesita exclusión mutua.','Los botones radio con el mismo nombre forman un grupo.']
 ]),
 escribir('required exige un valor. maxlength limita la cantidad de caracteres.',[
  ['El correo no puede quedar vacío. Escribe el atributo que lo exige.','required','required activa la comprobación de presencia.'],
  ['El alias admite hasta 12 caracteres. Escribe el nombre del atributo que lo limita.','maxlength','maxlength establece el máximo para el texto.'],
  ['Si maxlength vale 6 y el texto es Luna, ¿cuántas letras más caben?',2,'Luna tiene cuatro letras y caben seis.'],
  ['Un apodo es opcional y tiene required y maxlength. ¿Qué atributo debes quitar?','required','Así puede quedar vacío y conserva su límite de longitud.']
 ]),
 elegir(['button','submit'],[
  ['¿Qué tipo de botón abre una ayuda dentro de un formulario sin enviarlo?',0,'La ayuda es una acción local.','button evita el envío predeterminado.'],
  ['¿Qué tipo confirma el formulario por la vía normal?',1,'La intención es enviar los datos.','submit inicia la validación y el envío.'],
  ['Mostrar la contraseña no debe enviar el formulario. ¿Qué tipo eliges?',0,'Solo cambia la presentación.','button permite ejecutar una acción local.'],
  ['La vista previa usa submit y envía por accidente. ¿Qué type la corrige?',0,'Evita iniciar un envío.','button deja la vista previa a cargo del código de la interfaz.']
 ]),
 escribir('Resta los márgenes y espacios. Divide el ancho restante entre las columnas. Responde solo con el número de píxeles.',[
  ['Pantalla de 320 px con 10 px a cada lado. ¿Cuánto ancho queda?',300,'320 − 20 = 300.'],
  ['Una fila de 600 px sin márgenes tiene dos columnas iguales sin separación. ¿Qué ancho tiene cada una?',300,'600 dividido entre dos da 300.'],
  ['En 500 px hay dos columnas iguales con 20 px entre ellas. Sin márgenes, ¿cuánto mide cada una?',240,'Se reparten 480 píxeles.'],
  ['Hay 900 px, márgenes de 30 px por lado y tres columnas iguales con dos espacios de 15 px. ¿Cuánto mide cada columna?',270,'900 − 60 − 30 deja 810. Cada columna ocupa 270.']
 ])
],
[
 elegir(['GET','POST'],[
  ['Quieres consultar el horario sin hacer cambios. ¿Qué método eliges?',0,'Solo necesitas leer.','GET solicita información.'],
  ['Vas a enviar una inscripción nueva a /inscripciones. ¿Qué método usas?',1,'La solicitud crea un registro.','POST puede crear un recurso en una colección.'],
  ['Necesitas mostrar el libro 18 sin modificarlo. ¿Qué método usas?',0,'Seleccionar un libro sigue siendo una consulta.','La ruta identifica el libro y GET lo consulta.'],
  ['El botón de confirmar debe crear una reserva. ¿Qué método elegirías entre estos dos?',1,'La operación cambia los registros.','POST procesa los datos de la reserva.']
 ]),
 escribir('Usa /coleccion/id. Conserva la ortografía y las mayúsculas indicadas.',[
  ['Ruta de la colección /sedes. Escribe la ruta de la sede 5.','/sedes/5','El 5 identifica una sede.'],
  ['En /libros/25, ¿cuál es el identificador?',25,'El último segmento identifica el libro.'],
  ['La colección es /usuarios. Consulta el usuario con identificador Ana. Escribe solo la ruta.','/usuarios/Ana','El identificador es Ana y se conserva tal cual.'],
  ['Quieres la reserva 7 del catálogo /reservas. Corrige /7/reservas.','/reservas/7','En este diseño primero va la colección y luego el identificador.']
 ],'exacto'),
 escribir('Usa /coleccion?clave=valor y respeta las mayúsculas.',[
  ['En /cursos?sede=sur, escribe solo el nombre del parámetro.','sede','La clave se encuentra entre ? y =.'],
  ['En /cursos?tema=python, escribe solo el valor.','python','El valor está a la derecha del igual.'],
  ['Filtra /sedes por ciudad con valor Funza. Escribe la ruta y el filtro.','/sedes?ciudad=Funza','El parámetro ciudad toma el valor Funza.'],
  ['Corrige /libros?tema:arte para filtrar por el tema arte.','/libros?tema=arte','El igual separa la clave de su valor.']
 ],'exacto'),
 elegir(['201','204'],[
  ['Se crea una cuenta y se entrega su ficha. ¿Qué código indica creación?',0,'Se añadió un recurso.','201 comunica la creación.'],
  ['La actualización terminó y el servidor indica éxito sin contenido. ¿Qué código corresponde?',1,'No hay cuerpo de respuesta.','204 indica éxito sin contenido.'],
  ['¿Qué código impide incluir un cuerpo en la respuesta?',1,'Piensa en el significado de sin contenido.','204 no lleva cuerpo.'],
  ['Recibes una ficha JSON de un curso recién creado. ¿Qué código de estos dos es compatible?',0,'Hay datos en la respuesta.','201 admite una representación del nuevo recurso.']
 ]),
 elegir(['404','409'],[
  ['El cliente pide un curso inexistente. ¿Qué código describe el problema?',0,'No hay recurso que devolver.','404 indica que el recurso no se encontró.'],
  ['Una segunda reserva choca con otra ya confirmada. ¿Qué código comunica el conflicto?',1,'El recurso existe, pero cambió su estado.','409 permite indicar un conflicto con el estado actual.'],
  ['El enlace a un libro retirado no encuentra el recurso. ¿Qué código de estos dos usarías?',0,'El libro ya no está en esa dirección.','404 expresa que no se encontró.'],
  ['Dos personas guardan versiones incompatibles del mismo registro. ¿Qué código podría señalarlo?',1,'Hay que resolver dos cambios en conflicto.','409 permite indicar que la actualización entra en conflicto con el estado actual.']
 ])
],
[
 escribir('Cada código distinto representa una persona. Separa el total de filas del total de personas.',[
  ['Registros A, A, B. ¿Cuántas filas hay antes de limpiar?',3,'Hay tres entradas aunque una se repita.'],
  ['Registros A, A, B. ¿Cuántas personas hay?',2,'Hay dos identificadores diferentes.'],
  ['Registros X, Y, X, Z, Y. ¿Cuántas filas sobran para dejar una por persona?',2,'Cinco registros menos tres personas dejan dos duplicados.'],
  ['Registros P1, P2, P3, P2, P4, P2. ¿Qué código se repite?', 'P2','P2 aparece tres veces. Hay que conservar una sola fila para contar personas.']
 ]),
 escribir('Divide la parte entre el total y multiplica por 100. Para averiguar la parte, multiplica el total por el porcentaje y divide por 100.',[
  ['¿Qué porcentaje representan 3 de 10?',30,'3 ÷ 10 × 100 = 30 %.'],
  ['De 20 cupos se usaron 15. ¿Qué porcentaje quedó libre?',25,'Quedaron 5 de 20, la cuarta parte.'],
  ['El 50 % de 36 estudiantes asistió. ¿Cuántas personas asistieron?',18,'El 50 % representa la mitad.'],
  ['Se vendieron 18 de 24 entradas. ¿Qué porcentaje se vendió?',75,'18 ÷ 24 equivale a tres cuartas partes.']
 ]),
 escribir('Suma los números y divide por la cantidad de datos presentes. El cero cuenta. El guion es un dato ausente.',[
  ['Calcula la media de 4 y 8.',6,'12 dividido entre dos da 6.'],
  ['Calcula la media de 0, 6 y 9.',5,'15 dividido entre tres da 5.'],
  ['Calcula la media de 0, — y 8.',4,'Hay dos valores registrados. 8 entre dos da 4.'],
  ['La media de tres días fue 10. Los dos primeros fueron 8 y 9. ¿Cuánto registró el último día?',13,'El total de tres días es 30. Al quitar 17 quedan 13.','Multiplica la media por la cantidad de días para recuperar el total.']
 ]),
 escribir('Ordena los números. Elige el central o promedia los dos centrales.',[
  ['Calcula la mediana de 8, 1 y 5.',5,'En orden quedan 1, 5 y 8.'],
  ['Calcula la mediana de 9, 2, 7 y 3.',5,'Los centrales 3 y 7 promedian 5.'],
  ['Calcula la mediana de 3, 4, 400, 4 y 8.',4,'La repetición cuenta. La tercera posición es 4.'],
  ['En 1, 2, 3, 4 y 5, cambia el 5 por 100. ¿Cuánto vale ahora la mediana?',3,'El extremo aumentó, pero el centro sigue siendo 3.']
 ]),
 escribir('Suma las partes y los totales por separado. Usa grupos sin personas repetidas.',[
  ['En A asistieron 3 de 5 y en B asistieron 7 de 15. ¿Cuántas personas asistieron en total?',10,'3 + 7 da 10 asistentes.'],
  ['Grupo A con 5 inscritos y B con 15. ¿Cuál es el total de inscritos?',20,'Ambos grupos suman 20.'],
  ['Con 3 de 5 y 7 de 15, ¿qué porcentaje del total asistió?',50,'10 de 20 representa 50 %.'],
  ['Asisten 10 de 10 y 10 de 40. ¿Cuál es el porcentaje conjunto?',40,'20 de 50 da 40 %. Dar el mismo peso a los dos porcentajes ignoraría el tamaño de cada grupo.']
 ])
],
[
 escribir('Usa SELECT columna FROM tabla. En estos casos escribe solo lo que se pide.',[
  ['En SELECT precio FROM ropa, ¿cuál es la tabla?','ropa','El nombre de la tabla aparece después de FROM.'],
  ['En SELECT ciudad FROM clientes, ¿qué columna se obtiene?','ciudad','El nombre después de SELECT indica qué dato mostrar.'],
  ['En la tabla libros hay columnas id y autor. Escribe la consulta completa para obtener solo autor.','SELECT autor FROM libros','La columna es autor y la tabla es libros.'],
  ['Corrige SELECT sedes FROM barrio para obtener barrio de la tabla sedes.','SELECT barrio FROM sedes','Primero se indica qué mostrar y después el origen.']
 ],'sql'),
 escribir('Usa SELECT columna FROM tabla WHERE condicion. Conserva los nombres y el operador que pide el ejercicio.',[
  ['¿Qué palabra inicia el filtro de filas después del nombre de la tabla?','WHERE','WHERE introduce la condición.'],
  ['En WHERE edad > 18, ¿cuál es la menor edad entera aceptada?',19,'El operador > excluye el valor 18.'],
  ['Tabla libros con titulo y paginas. Devuelve titulo de los libros con más de 100 páginas usando >.','SELECT titulo FROM libros WHERE paginas > 100','Se muestra titulo y se comprueba paginas.'],
  ['Tabla pedidos con id y sede. Devuelve id solo para sede igual a 8 usando =.','SELECT id FROM pedidos WHERE sede = 8','El filtro limita el resultado a la sede 8.']
 ],'sql'),
 escribir('COUNT(*) cuenta todas las filas que pasan el filtro. Usa la sintaxis del ejemplo.',[
  ['Una tabla tiene seis filas y dos nombres repetidos. ¿Cuánto devuelve COUNT(*) sin filtro?',6,'También se cuentan las filas con nombres repetidos.'],
  ['Escribe la consulta para contar todas las filas de libros con COUNT(*).','SELECT COUNT(*) FROM libros','El asterisco indica que se cuentan filas.'],
  ['Valores de stock 0, 2, 3, 0. ¿Cuánto devuelve COUNT(*) con WHERE stock > 0?',2,'Solo 2 y 3 cumplen la condición.'],
  ['Cuenta los registros de pagos con estado igual a 1. Usa COUNT(*) y =.','SELECT COUNT(*) FROM pagos WHERE estado = 1','Se cuentan solo las filas que cumplen el filtro.']
 ],'sql'),
 escribir('Usa ORDER BY columna ASC o DESC. Indica la dirección explícitamente en cada consulta.',[
  ['¿Qué dirección pone el mayor valor primero? Escribe la sigla.','DESC','DESC ordena de mayor a menor.'],
  ['Los precios son 18, 6 y 11. ¿Qué valor aparece primero con precio ASC?',6,'ASC comienza por el menor precio.'],
  ['Devuelve nombre de la tabla productos en orden ascendente de nombre.','SELECT nombre FROM productos ORDER BY nombre ASC','La columna mostrada y la de orden coinciden.'],
  ['Devuelve nombre de productos en orden descendente de precio.','SELECT nombre FROM productos ORDER BY precio DESC','Puedes ordenar por una columna distinta de la que muestras.']
 ],'sql'),
 escribir('Usa SELECT clave, COUNT(*) FROM tabla GROUP BY clave. Se obtiene una fila por grupo.',[
  ['Las sedes son A, B, A y C. Al agrupar por sede, ¿cuántos grupos hay?',3,'A, B y C forman tres grupos.'],
  ['Los turnos son tarde, mañana, tarde y tarde. Al agrupar por turno, ¿qué cantidad tiene tarde?',3,'Hay tres filas del turno tarde.'],
  ['En ventas, muestra sede y la cantidad de filas por sede con COUNT(*).','SELECT sede, COUNT(*) FROM ventas GROUP BY sede','Cada sede produce un recuento.'],
  ['En libros, muestra autor y el número de filas por autor con COUNT(*).','SELECT autor, COUNT(*) FROM libros GROUP BY autor','El campo autor identifica cada grupo.']
 ],'sql')
],
[
 elegir(['Entrenamiento','Prueba','Ambos con el mismo ejemplo'],[
  ['¿Con qué conjunto aprende el modelo a separar mensajes?',0,'Distingue aprender de comprobar el aprendizaje.','El modelo ajusta su comportamiento con los datos de entrenamiento.'],
  ['¿Dónde reservas ejemplos inéditos para la evaluación final?',1,'Busca mensajes que el modelo no haya visto al aprender.','El conjunto de prueba se reserva para evaluar el resultado final.'],
  ['¿Qué opción podría exagerar el resultado por repetir información?',2,'Imagina conocer las preguntas del examen con sus respuestas.','Reutilizar el mismo ejemplo puede medir memoria en vez de generalización.'],
  ['Ya usaste el mensaje 42 para enseñar. Si tienes una segunda copia idéntica, ¿en qué conjunto debe quedarse si la conservas?',0,'Evita que se cuele en la evaluación.','Las dos copias pertenecen al mismo conjunto. Conviene revisar duplicados.']
 ]),
 elegir(['Falso positivo','Falso negativo','Acierto'],[
  ['Se marca como urgente un mensaje rutinario. ¿Qué ocurrió?',0,'Hubo una alerta de más.','El modelo predijo urgencia donde no la había.'],
  ['Un mensaje urgente pasa sin alerta. ¿Qué ocurrió?',1,'La alerta necesaria faltó.','El modelo omitió una urgencia real.'],
  ['El modelo ignora una publicidad que no era urgente. ¿Qué ocurrió?',2,'Compara la predicción con la realidad.','Es un negativo correcto. No se necesitaba alerta.'],
  ['Un caso real necesita atención, pero el modelo lo trata como rutinario. ¿Qué ocurrió?',1,'El caso sí era urgente.','La omisión cuenta como falso negativo.']
 ]),
 escribir('Precisión = alertas correctas ÷ total de alertas × 100.',[
  ['De 8 alertas, 4 fueron correctas. ¿Qué porcentaje de precisión se logró?',50,'4 de 8 es la mitad.'],
  ['De 10 alertas, 2 fueron falsas. ¿Qué porcentaje de precisión se logró?',80,'Ocho de diez acertaron.'],
  ['La precisión fue del 75 % con 20 alertas. ¿Cuántas fueron correctas?',15,'20 × 0,75 da 15.'],
  ['De 50 mensajes se lanzaron 5 alertas y 4 fueron correctas. ¿Qué porcentaje de precisión se logró?',80,'El divisor es 5 alertas, no 50 mensajes.']
 ]),
 escribir('Cobertura = urgencias detectadas ÷ urgencias reales × 100.',[
  ['Hay 12 urgencias y se detectan 6. ¿Cuál es el porcentaje de cobertura?',50,'6 de 12 es la mitad.'],
  ['De 20 urgencias se pierden 3. ¿Cuál es el porcentaje de cobertura?',85,'Se detectaron 17 de 20.'],
  ['Con 10 urgencias y cobertura de 90 %, ¿cuántas se dejaron pasar?',1,'Se detectaron 9 y faltó 1.'],
  ['Hubo 8 alertas, 6 correctas y 10 urgencias reales. ¿Cuál fue el porcentaje de cobertura?',60,'6 dividido entre 10 da 60 %. Las 8 alertas sirven para calcular precisión.']
 ]),
 elegir(['Modelo A','Modelo B','Empate'],[
  ['A omite 4 urgencias y B omite 1. ¿Cuál deja pasar menos urgencias?',1,'Elige la cantidad de omisiones más pequeña.','B omite una frente a cuatro de A.'],
  ['A genera 2 falsas alarmas y B genera 7. ¿Cuál produce menos trabajo innecesario?',0,'Cada falsa alarma exige revisión.','A produce cinco revisiones innecesarias menos.'],
  ['De las mismas 20 urgencias, A y B detectan 18. ¿Cuál tiene mayor cobertura?',2,'Ambos tienen el mismo total real.','Los dos tienen cobertura de 90 %.'],
  ['A acierta 8 de 10 alertas y B acierta 9 de 15. ¿Cuál tiene mayor precisión?',0,'Compara las proporciones de aciertos entre las alertas.','A alcanza 80 % y B 60 %. Acertar más casos no siempre implica mayor precisión.']
 ])
],
[
 escribir('Con /24 se conservan tres bloques. Para la dirección de red, escribe 0 en el último bloque sin añadir /24.',[
  ['En 192.168.2.15/24, ¿cuál es el último número de la dirección antes de la barra?',15,'El bloque 15 identifica la interfaz dentro de la red.'],
  ['¿Cuál es la dirección de red de 10.8.9.31/24?','10.8.9.0','Se conserva 10.8.9 y se termina en cero.'],
  ['¿Cuál es la dirección de red de 172.16.4.190/24?','172.16.4.0','El último bloque se sustituye por 0.'],
  ['¿Qué IP comparte la red de 10.0.8.5/24 entre 10.0.7.5 y 10.0.8.20?','10.0.8.20','Los tres primeros bloques coinciden.']
 ]),
 escribir('Elige la dirección del router que comparte los tres primeros bloques con el equipo /24.',[
  ['Equipo 192.168.4.8/24. Routers 192.168.4.1 y 192.168.5.1. Escribe la puerta local.','192.168.4.1','Ambos están en la red 192.168.4.0.'],
  ['Equipo 10.8.0.5/24. Routers 10.0.8.1 y 10.8.0.254. ¿Cuál es local?','10.8.0.254','El router local no tiene que terminar en 1.'],
  ['Router 172.16.1.1/24. ¿Qué equipo es local entre 172.16.2.4 y 172.16.1.4?','172.16.1.4','Router y equipo comparten 172.16.1.'],
  ['El aula usa 10.3.4.0/24. El router local usa el último bloque 99. Escribe su IP.','10.3.4.99','La parte de red se mantiene y se añade 99.']
 ]),
 elegir(['DNS','DHCP'],[
  ['¿Qué servicio traduce un nombre de dominio a una dirección IP?',0,'El servicio trabaja con nombres.','DNS permite localizar una dirección por su nombre.'],
  ['¿Quién asigna automáticamente la dirección IP al conectar un equipo?',1,'Piensa en la configuración inicial de la red.','DHCP entrega parámetros de configuración.'],
  ['La IP funciona pero el nombre no se resuelve. ¿Qué revisarías primero?',0,'La conexión por dirección sí funciona.','El síntoma apunta a la resolución de nombres.'],
  ['Un portátil no recibe dirección ni puerta de enlace automáticas. ¿Qué servicio revisarías?',1,'Faltan varios parámetros a la vez.','Conviene revisar DHCP y la conexión con ese servicio.']
 ]),
 escribir('Resta el prefijo a 32 para hallar los bits de equipo. Calcula 2 elevado a esos bits y resta dos para equipos en estas redes.',[
  ['¿Cuántos bits de equipo quedan con /25?',7,'32 − 25 da 7.'],
  ['Con /30 quedan 2 bits de equipo. ¿Cuántas direcciones hay en total antes de reservar?',4,'2 elevado a 2 da 4.'],
  ['En /29 hay 8 direcciones totales. ¿Cuántas quedan para equipos?',6,'Se reservan la dirección de red y la de difusión.'],
  ['En una red /25, ¿cuántas direcciones quedan para equipos?',126,'2 elevado a 7 da 128. Tras reservar dos quedan 126.']
 ]),
 escribir('Multiplica MB por 8 para obtener megabits. Divide los megabits entre los Mb/s para hallar segundos ideales.',[
  ['Convierte 3 MB a megabits.',24,'3 × 8 da 24 megabits.'],
  ['¿Cuántos segundos tarda una guía de 2 MB a 4 Mb/s?',4,'16 megabits entre 4 da 4 segundos.'],
  ['¿Cuántos segundos tarda un archivo de 12 MB a 8 Mb/s?',12,'96 megabits entre 8 da 12 segundos.'],
  ['Un video pesa 20 MB y una guía 2 MB. A 2 Mb/s, ¿cuántos segundos ahorras al descargar solo la guía en lugar del video?',72,'La diferencia de 18 MB equivale a 144 megabits. A 2 Mb/s son 72 segundos.']
 ])
]
];

function aciertos(i,j){
 return practicas[i][j].map((_,k)=>rutas[i]?.resueltos?.[j]?.includes(k)??false);
}
const cantidad=(i,j)=>aciertos(i,j).filter(Boolean).length;
const sumaRuta=i=>cursos[i].reduce((n,_,j)=>n+cantidad(i,j),0);
const sumaPracticas=()=>cursos.reduce((n,_,i)=>n+sumaRuta(i),0);
const completadas=i=>cursos[i].filter((_,j)=>aciertos(i,j).every(Boolean)).length;
const todasCompletadas=()=>cursos.reduce((n,_,i)=>n+completadas(i),0);
const urlPractica=(i,j)=>'#practica/'+i+'/'+j;
const escapar=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function coincide(item,valor){
 const t=valor.trim();
 if(item.tipo==='exacto')return t===item.respuesta;
 if(item.tipo==='sql')return check(t,item.respuesta,5,0);
 if(item.tipo==='permisos')return check(t,item.respuesta,0,0);
 const limpiar=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
 const sinUnidad=/porcentaje|precisión|cobertura/i.test(item.pregunta)&&!item.pregunta.includes('%')?t.replace(/\s*%$/,''):t;
 return limpiar(sinUnidad)===limpiar(item.respuesta);
}
function practicar(i,j,pregunta){
 const lista=practicas[i][j],pendiente=aciertos(i,j).indexOf(false);
 const k=pregunta??(pendiente===-1?0:pendiente);
 const item=lista[k],tema=cursos[i][j][0];
 const r=rutas[i]??={leidas:[],inicio:j};
 r.paso=j;
 r.fase='practica';
 guardar();
 const volver=()=>{r.fase='clase';guardar();location.hash='clase/'+i;};
 const giro=(i+j+(i===0&&j===0?2*k:k))%Math.max(1,item.opciones.length);
 const opciones=item.opciones.slice(giro).concat(item.opciones.slice(0,giro));
 app.innerHTML=`<div class="inner">${titulo(i)}
 <div class="panel serie">
 <div class="row"><small>Lección ${j+1} · Práctica</small><a href="#mapa/${i}">Ver temario</a></div>
 <h2>${tema}</h2>
 <div class="puntos" aria-hidden="true">${aciertos(i,j).map((ok,n)=>`<span class="${ok?'hecho':n===k?'actual':''}"></span>`).join('')}</div>
 <div class="row"><strong>Ejercicio ${k+1} de ${lista.length}</strong><span id="recuento">${cantidad(i,j)} de 4 resueltos</span></div>
 <h3 id="consigna" tabindex="-1">${escapar(item.pregunta)}</h3>
 ${opciones.length?`<div class="choices" role="group" aria-labelledby="consigna">${opciones.map((o,n)=>`<button class="soft opcion" id="alt${n}"><span>${'ABCD'[n]}</span>${escapar(o)}</button>`).join('')}</div>`:
 `<form id="envio" novalidate><label for="intento">${item.tipo==='sql'?'Usa la sintaxis del ejemplo de la lección.':'Tu respuesta'}</label>
 <input id="intento" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="300" placeholder="${item.tipo==='permisos'&&item.respuesta.length===3?'Escribe tres signos':'Escribe aquí'}">
 <button id="corregir">Comprobar</button></form>`}
 <details id="ayuda"><summary>Pista de Nana</summary><p>${escapar(item.pista)}</p></details>
 <div role="status" aria-live="polite"><p id="feedback"></p></div>
 <div id="salida"></div>
 <div class="row finalPractica"><button id="volver" class="soft">← Repasar lección</button>
 <button id="revelar" class="texto">Ver solución</button></div></div>
 <p>${note()}</p></div>`;
 const $=s=>app.querySelector(s);
 $('#volver').onclick=volver;
 const aviso=(texto,bien=false)=>{
  const f=$('#feedback');f.className=bien?'good':'';f.textContent=texto;
  f.scrollIntoView({block:'nearest'});
 };
 $('#revelar').onclick=()=>aviso('Solución: '+item.respuesta+'\n'+item.razon+'\nVer la solución no suma aciertos. Inténtalo ahora.');
 let confirmado=false;
 function corregir(valor,boton){
  if(confirmado)return;
  if(!valor.trim())return aviso('Escribe tu respuesta o abre la pista de Nana.');
  if(!coincide(item,valor)){
   if(boton)boton.className='soft opcion fallo';
   aviso((item.tipo==='sql'?'Tu respuesta no coincide con el modelo. ':'Aún no. ')+item.pista+'\nPuedes volver a intentarlo.');
   return;
  }
  confirmado=true;
  r.resueltos??={};r.resueltos[j]??=[];
  if(!r.resueltos[j].includes(k))r.resueltos[j].push(k);
  guardar();
  if(boton)boton.className='soft opcion acierto';
  opciones.forEach((_,n)=>$('#alt'+n).disabled=true);
  if(!opciones.length){$('#intento').readOnly=true;$('#corregir').disabled=true;}
  $('#revelar').hidden=true;
  $('#recuento').textContent=cantidad(i,j)+' de '+lista.length+' resueltos';
  $('.puntos').innerHTML=aciertos(i,j).map(ok=>'<span class="'+(ok?'hecho':'')+'"></span>').join('');
  const fin=k===lista.length-1,ultima=j===cursos[i].length-1;
  if(fin){r.fase='clase';guardar();}
  aviso('¡Correcto! '+item.razon+(fin?'\nCompletaste la práctica de esta lección.':''),true);
  $('#salida').innerHTML='<button id="avanzar">'+(!fin?'Siguiente ejercicio':ultima?'Ir a los retos finales':'Siguiente lección')+' →</button>';
  $('#avanzar').onclick=()=>{
   if(!fin)return practicar(i,j,k+1);
   if(!ultima){r.paso=j+1;volver();return;}
   r.fase='retos';r.final=true;guardar();location.hash=link(i);
  };
  $('#avanzar').focus({preventScroll:true});
  $('#avanzar').scrollIntoView({block:'nearest'});
 }
 opciones.forEach((o,n)=>$('#alt'+n).onclick=()=>corregir(o,$('#alt'+n)));
 if(!opciones.length){$('#intento').readOnly=false;$('#corregir').disabled=false;}
 if(!opciones.length)$('#envio').onsubmit=e=>{e.preventDefault();corregir($('#intento').value);};
 if(pregunta!==undefined){window.scrollTo(0,0);$('#consigna').focus({preventScroll:true});}
}
