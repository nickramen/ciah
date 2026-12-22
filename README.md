# CIAH — Maquetación institucional v0.1.0

Prototipo estático de tres páginas: `index.html` (Inicio), `nosotros.html` (Nosotros) y `colegiate.html` (Colegiáte). No necesita compilación, dependencias ni servidor de aplicación. Abre index.html o sirve la carpeta con `python -m http.server 8000`.

## Sistema de diseño
- CSS base derivado del sistema UI de Diarito 2.20.0 con prefijo independiente `ciah-`.
- `tokens.css`: primitivas, roles semánticos, tipografía, escala espacial, radios, bordes, tamaños.
- `base.css`: reset y tipografía.
- `layout.css`: sección → contenedor → composición de contenido; grid, stack, cluster.
- `components.css`: botones, superficies, listas, acordeones y controles de la biblioteca.
- `utilities.css`: utilidades compartidas.
- `site.css`: patrones de composición específicos del sitio, con variables del sistema. Fotografías en escala de grises por CSS, sin modificar los originales.
- `site.js`: comportamiento de navegación móvil y acordeones; HTML accesible sin JS.

## Contenido y alcance
Fuente: respaldo MHTML de ciah.net proporcionado por el propietario, capturado el 21 de diciembre de 2026. Se conservaron los textos institucionales, nombres, fechas y enlaces de documentos; se añadieron encabezados y etiquetas de navegación para organizar el contenido. El área de actualidad usa tres entradas con fotografías disponibles en el respaldo, no necesariamente las tres publicaciones cronológicamente más recientes. Las páginas no incluidas enlazan al sitio actual. Los documentos externos se abren en su origen; este mockup no tramita colegiaciones ni envía formularios. Los documentos gráficos conservan sus importes y fechas originales; se recomienda verificar con Tesorería antes de publicar como información vigente. No incluye newsletter, integración con WordPress/Weebly ni backend. No se modifica ciah.net ni Diarito.

Roboto se incluye localmente para que la previsualización funcione sin red. El diseño utiliza el lenguaje visual neutro y la biblioteca del proyecto Diarito, no sus textos, ilustraciones ni marca.
