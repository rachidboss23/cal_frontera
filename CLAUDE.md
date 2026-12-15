# Cal Frontera · instrucciones para Claude Code

Sitio estático de una empresa de enmiendas agrícolas (Chile). Idioma de los textos: español de Chile.

## Reglas
- **No cambiar el diseño**: colores, tipografías, estilos de botones, textos y espaciados están aprobados. Cualquier cambio visual debe ser pedido explícitamente.
- Sin frameworks ni paso de compilación. Solo `index.html`, `css/styles.css`, `js/main.js`.
- Navegación por hash: cada vista es un `<main id="view-NOMBRE" class="view">` y se abre con `#NOMBRE`. Las anclas internas (`#carbonato-spec`, `#guia-ph`, etc.) abren su vista automáticamente.
- Al agregar una vista: añadir `<main id="view-x" class="view" data-title="Título">` y enlazarla; `data-title` define el título de la pestaña.
- Los botones `data-quote="Producto"` preseleccionan el producto en el formulario de cotización.
- Número de WhatsApp: `56941298583` (aparece en varios enlaces `wa.me`; cambiarlos todos juntos). Correo: `contacto@calfrontera.cl`.
- Formulario: `js/main.js` arma el mensaje de WhatsApp; "Enviar por correo" hace POST a `enviar.php` y, si falla, abre `mailto:`.
- Las cifras de laboratorio (VN, CaO, MgO, SO₃, humedad, granulometría) vienen de los informes N° 995444/5/6 (Rev. 1, 29/09/2026). "Pasa malla" = 100 − retención acumulada.
- No agregar PDFs de informes al repositorio (contienen datos de un tercero).
- Publicación: push a `main` → GitHub Actions sube por FTP a `public_html`. `.htaccess` tiene la redirección HTTPS comentada hasta que el SSL esté activo.

## Verificar antes de cada push
Revisar a 390, 768 y 1280 px que no haya scroll horizontal y que el menú móvil abra y cierre.
