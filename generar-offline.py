from pathlib import Path
from base64 import b64encode
import re
html=Path('index.html').read_text()
for img in ['img/logo.webp','img/gato.webp']:
 html=html.replace(img,'data:image/webp;base64,'+b64encode(Path(img).read_bytes()).decode())
for js in ['js/talleres.js','js/lecciones.js','js/practicas.js','js/aula.js']:
 html=html.replace(f'<script src="{js}?v=3"></script>','<script>'+Path(js).read_text()+'</script>')
html=re.sub('<section><h2>Estudia con pocos datos.*?</section>','<section>Versión sin conexión · Las lecturas externas requieren internet.</section>',html,flags=re.S)
Path('capricornio-offline.html').write_text(html)
