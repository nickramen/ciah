# CIAH — Maquetación institucional v0.2.0

Prototipo estático de tres páginas: `index.html` (Inicio), `nosotros.html` (Nosotros) y `colegiate.html` (Colegiáte). No necesita compilación, dependencias ni servidor de aplicación. Abre index.html o sirve la carpeta con `python -m http.server 8000`.

## Sistema de diseño
- CSS base derivado del sistema UI de Diarito 2.20.0 con prefijo independiente `ciah-`.
- `tokens.css`: primitivas y roles semánticos, tipografía Quattrocento Sans, espaciado, radios, bordes, tamaños, animaciones y paleta provisional (verde #56A446, gris #3C3C38). Variantes de verde oscuro y gris sobre verde para contraste de controles y textos pequeños.
- `base.css`: fuentes locales (Quattrocento Sans 400 y 700 con licencia OFL), reset y tipografía.
- `layout.css`: sección → contenedor → composición de contenido; grid, stack, cluster.
- `components.css`: botones, superficies, listas, acordeones y controles compartidos.
- `site.css`: patrones de composición específicos del sitio con variables del sistema.
- `site.js`: navegación móvil, acordeones animados y exclusivos, ticker de alianzas con pausa y contador de evento. Se respeta la preferencia de movimiento reducido. Los acordeones conservan el elemento HTML nativo.

## Cambios v0.2.0
- Portada con titular de afiliación, columnas asimétricas y divisores de hitos completos.
- El antiguo bloque de documentación de la portada se reemplaza por un ticker de alianzas con dos logos oficiales. La documentación permanece en Nosotros.
- Los contenidos de servicios se mantienen en Colegiáte; el bloque de servicios de Inicio se reemplaza por un encuentro de demostración con contador.
- El banner superior aparece en las tres páginas y enlaza al evento de demostración.
- Historia y FAQ con expansión y contracción suaves, FAQ con tarjetas y controles +/−.
- Fotografías y logos a color; se conserva la foto original del Cerro de Hula en el hero.

## Contenido y alcance
Fuente principal: respaldo MHTML de ciah.net proporcionado por el propietario, capturado el 21 de diciembre de 2026. Se conservaron los textos institucionales, nombres, fechas y enlaces de documentos; se añadieron encabezados y etiquetas de navegación. La actualidad utiliza fotografías disponibles en el respaldo. El evento del 15 de enero de 2027 a las 6:00 p. m. (UTC−06:00) es exclusivamente una simulación; no es una convocatoria oficial ni tiene registro de participantes. Su fecha puede ajustarse en el elemento time y atributo data-countdown del index.html. El CTA consulta la página oficial de actividades.

Las páginas no incluidas enlazan al sitio actual. Los documentos externos se abren en su origen; este mockup no tramita colegiaciones ni envía formularios. Los documentos gráficos conservan sus importes y fechas originales; verificar con Tesorería antes de publicar como información vigente. No incluye newsletter, integración con WordPress/Weebly ni backend. No se modifica ciah.net ni Diarito.

## Recursos externos incorporados
- Consultores VIB: https://consultoresvib.com/wp-content/themes/consultoresvib/assets/img/logo-consultores-vib.png (copia local redimensionada sin alterar la marca)
- Academia VIB: https://academiavib.com/images/public/academiavib-logosvg.svg (copia local)
- Foto de Roatán: Manuel Chinchilla / Unsplash, licencia Unsplash: https://unsplash.com/photos/aerial-view-of-a-lush-tropical-island-fFaitzC4cUo
- Fuente Quattrocento Sans: Google Fonts; se adjunta licencia OFL en assets/fonts.

## Validación
`node --check assets/js/site.js` verifica sintaxis. `node --test tests/site.test.cjs` ejecuta pruebas unitarias sin dependencias de la lógica de interacción. Los recursos esenciales (CSS, logos, fotos, fuentes y JS) están incluidos localmente.
