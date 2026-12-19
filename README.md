# Capricornio · Tecnología para todos

[Descargar el aula sin conexión](https://github.com/tm9880380-code/capricornio-plus/raw/refs/heads/main/capricornio-offline.html) · [Explorar los retos](js/talleres.js) · [Ver la lógica de evaluación](js/aula.js)

Creé Capricornio para que una persona con presupuesto limitado pueda encontrar material gratuito, practicar en español y seguir estudiando cuando se quede sin conexión.

**Yésica Chaparro** · Análisis y Desarrollo de Software, SENA

## Prueba el aula

Abre `index.html` o descarga `capricornio-offline.html` y ábrelo en tu navegador. Los retos no requieren una cuenta, instalaciones ni servicios de pago. La biblioteca enlaza a sitios externos que sí requieren internet.

Nana pregunta primero por el nivel. Puedes empezar desde cero o contestar dos preguntas para elegir una primera lectura. Hay 43 lecciones con ejemplos locales y enlaces a lecturas y videos externos. Cada lección incluye cuatro ejercicios con pistas, reintentos y una explicación de la solución. Son 172 ejercicios y 80 retos finales en las ocho rutas. Desde el temario puedes volver a practicar cualquier lección. Puedes revisar permisos de Linux, calcular la asistencia de un aula, escribir una consulta SQL o evaluar un clasificador de mensajes. Nana ofrece una pista y explica la respuesta.

## Decisiones técnicas

- HTML, CSS y JavaScript sin dependencias en el navegador. El contenido se separa de la interfaz en `js/practicas.js`, `js/lecciones.js`, `js/talleres.js` y `js/aula.js`.
- Navegación por fragmentos para compartir un reto directamente en GitHub Pages.
- Un conjunto de identificadores evita sumar el mismo reto dos veces. El avance se guarda en localStorage, sin sincronizar dispositivos ni copias descargadas.
- Corrección formativa mediante respuestas de referencia. SQL compara la sintaxis normalizada sin ejecutar consultas. Esta práctica no certifica competencias.

Para regenerar la copia autónoma desde la raíz, ejecuta `python3 generar-offline.py`. Ejecuta `node validar-aula.cjs` para comprobar la orientación, las 43 lecciones, los 172 ejercicios y los 80 retos finales en ambas versiones con controles y almacenamiento simulados.

## Otras versiones del proyecto

La portada original sigue en `login.html` y el catálogo anterior en `demo.html`. La documentación siguiente describe el prototipo con servidor y sus funciones de cuenta, independientes del aula pública.

## Prototipo con servidor

**Capricornio es una plataforma educativa de conectividad y práctica.** Ayuda a descubrir rutas de aprendizaje, encontrar recursos gratuitos que ya existen en internet, practicar conceptos y conservar el progreso. No pretende reemplazar docentes ni alojar o copiar cursos de terceros.

## Principios
- Acceso abierto y autoalojable.
- Enseñanza guiada y adaptativa, con fuentes externas seleccionadas y aprendizaje comprobable.
- Prioridad a recursos gratuitos y fuentes originales.
- Una ruta adecuada al objetivo y nivel inicial de cada estudiante.
- Aprender, practicar, recibir retroalimentación y volver a intentarlo.
- Privacidad, accesibilidad y costos operativos transparentes.
- Mantener la identidad visual y la paleta del proyecto.

## Ocho áreas
1. Ciberseguridad.
2. Desarrollo frontend.
3. Desarrollo backend.
4. Análisis de datos.
5. Inteligencia artificial y modelos de lenguaje.
6. Bases de datos.
7. Redes y sistemas.
8. Programación y lenguajes.

El estudiante puede elegir una de estas áreas, seleccionar un lenguaje (Python, JavaScript, Go, Java o C++) o solicitar orientación. Las rutas de lenguajes conducen al itinerario general de programación en esta versión.

## Qué incluye el prototipo actual
- Registro, inicio de sesión y sesiones con cookies HttpOnly. El registro exige autorización explícita de tratamiento de datos y aceptación de términos; guarda versión y fecha del consentimiento.
- Orientación inicial para quien no sabe qué área elegir.
- Diagnóstico específico por ruta: seis o siete preguntas por ruta.
- Niveles internos provisionales A1–C2, sin valor de certificación.
- Currículo declarativo con ocho áreas, dos módulos por área y aproximadamente 50 lecciones de muestra.
- Explicaciones, ejemplos, objetivos de aprendizaje y guías de lectura por lección.
- Recorrido de una fuente por vez, español primero, aviso explícito si el recurso está en inglés, instrucciones para localizar conceptos y retorno guiado antes de practicar.
- Explicación contextual de refuerzo basada en la lección; no es todavía un tutor de IA ni califica automáticamente respuestas abiertas.
- Cuatro ejercicios iniciales de Python que se ejecutan en un Web Worker del navegador mediante Pyodide. El código no se envía al backend.
- Seguimiento de lecciones y estimaciones experimentales de competencias.
- Biblioteca filtrable de documentación, cursos, repositorios GitHub y canales educativos de YouTube.
- Editor demostrativo de Python ejecutado en el navegador mediante el Web Worker existente.\n- Centro público de confianza: aviso y política de privacidad, términos, cookies, accesibilidad, uso responsable, seguridad, créditos y mapa del sitio.\n- Pruebas automatizadas de API y comprobación sintáctica de JavaScript.

## Alcance y límites conocidos
Esta versión es un prototipo funcional para revisión y pruebas, no una plataforma certificada ni lista para desplegar a gran escala en colegios.
- Los diagnósticos son breves y sus niveles son orientativos. No han sido validados psicométricamente ni equivalen a certificaciones.
- El motor BKT/IRT es experimental y requiere calibración con datos de aprendizaje y revisión pedagógica.
- Los cuatro ejercicios ejecutables son de Python. Las demás lecciones utilizan preguntas de comprensión; todavía no hay sandbox de ejecución para JavaScript, Go, Java o C++.
- La evaluación de Python compara la salida esperada y muestra errores del intérprete; no es un depurador profesional ni un corrector general de código. El Web Worker no es una sandbox segura para código hostil; no debe exponerse como servicio público para ejecutar código arbitrario.
- La gestión de progreso se realiza por cuenta y ruta; faltan funciones institucionales como panel docente, cohortes, roles, SSO, exportación académica y multi-tenancy.
- El catálogo de recursos se mantiene manualmente. Los enlaces y condiciones de terceros pueden cambiar; las páginas profundas y sus anclas deben verificarse periódicamente.
- La guía de lectura ayuda a localizar conceptos, pero no garantiza que cada proveedor mantenga la misma estructura o traducción.
- Hay límite de intentos de acceso y eliminación de cuenta, pero todavía no hay recuperación de contraseña ni auditoría de seguridad independiente.
- Los ejercicios de Python se califican en el servidor con la salida que reporta el navegador; es una mitigación contra el engaño trivial, no una prueba segura de autoría.
- Para uso con menores se requiere revisión jurídica, de privacidad, seguridad y protección institucional antes de cualquier piloto real.

## Instalación local
Requiere Python 3.10 o superior.

    python3 -m venv .venv
    source .venv/bin/activate
    pip install -r requirements.txt
    uvicorn backend.main:app --reload

Abre http://127.0.0.1:8000. La página pública de bienvenida es la raíz; desde allí puedes crear una cuenta.

Para pruebas:

    pip install -r requirements-dev.txt
    python -m compileall -q backend
    pytest -q

## Datos y despliegue
SQLite se crea en data/capricornio.db. Conserva la carpeta data/ en un volumen persistente. Consulta DEPLOY.md, PRIVACY.md, `privacidad.html`, `aviso-privacidad.html`, `terminos.html`, `cookies.html` y `docs/SECURITY.md`. Antes de recopilar datos reales, el operador debe completar los campos de identificación y contacto del responsable en los documentos legales y revisar su adecuación jurídica.

No se garantiza que un proveedor externo mantenga un plan gratuito permanente. Para una instalación sin pagos de hosting, se puede ejecutar en un equipo o servidor propio; el equipo debe permanecer disponible y administrado.

## Documentación para revisión
- Modelo pedagógico y criterios de curación: docs/LEARNING-MODEL.md
- Arquitectura: docs/ARCHITECTURE.md
- Seguridad: docs/SECURITY.md
- Accesibilidad: docs/ACCESSIBILITY.md
- Privacidad: PRIVACY.md
- Plan de piloto institucional: docs/INSTITUTIONAL-PILOT.md
- Cómo contribuir: CONTRIBUTING.md
- Código de conducta: CODE_OF_CONDUCT.md

## Licencia
El código propio de Capricornio Plus se distribuye bajo MIT. Los componentes adaptativos y materiales de terceros conservan sus licencias y avisos. Los recursos enlazados pertenecen a sus autores y plataformas; consulta sus condiciones antes de reutilizarlos.


