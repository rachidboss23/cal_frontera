# Cal Frontera · sitio web

Sitio estático (HTML + CSS + JS) con navegación por `#hash`. Se publica en hosting cPanel (BoxHosting, plan Web Hosting Básico 1, servidor Box19).

## Estructura
```
index.html          Todas las vistas (inicio, productos, fichas, cotizar, soluciones, calidad, conocimiento, nosotros)
css/styles.css      Estilos (no cambiar el diseño sin aprobación)
js/main.js          Navegación, menú móvil y formulario de cotización
img/                Fotos, logo, favicons e imagen para compartir (og-image.jpg)
enviar.php          Envía el formulario a contacto@calfrontera.cl (corre en el hosting)
.htaccess           HTTPS, compresión, caché (ver paso 7)
robots.txt / sitemap.xml
.github/workflows/deploy.yml   Publica en el hosting al hacer push a main
_referencia/        Archivo original (no se publica)
```

## Probar en tu computador
1. Abre la carpeta en VS Code y haz doble clic en `index.html` (o usa la extensión *Live Server*).
2. El formulario por WhatsApp funciona igual. "Enviar por correo" necesita PHP: sin él, abre tu programa de correo como respaldo.
   Para probar PHP localmente (opcional): `php -S localhost:8000` y abre http://localhost:8000.

## Lanzamiento, paso a paso

### 1. Apuntar el dominio al hosting (hazlo primero: es lo que más demora, 24–48 h)
1. Entra a **nic.cl** con la cuenta dueña de `calfrontera.cl`.
2. Busca el dominio → *Modificar servidores de nombre (DNS)*.
3. Reemplaza los servidores por:
   - `ns1.midnsbox.net`
   - `ns2.midnsbox.net`
   - `ns3.midnsbox.net`
4. Guarda. Hasta que propague, prueba el sitio en `http://186.64.114.215/~calfront/`.

### 2. Preparar el hosting (cPanel → `calfrontera.cl/cpanel` o `186.64.114.215/cpanel`)
1. **Cambiar la contraseña de cPanel** (la original circuló por chat/correo).
2. **Cuentas de correo** → crear `contacto@calfrontera.cl`.
3. **Cuentas FTP** → crear una cuenta nueva (ej. `deploy@calfrontera.cl`) con *Directorio* = `public_html`. Guarda usuario y contraseña.

### 3. Primera subida manual (para verificar que todo carga)
cPanel → **Administrador de archivos** → `public_html` → *Cargar* → sube el contenido de esta carpeta (o el zip y *Extraer*). `index.html` debe quedar directamente en `public_html/`. Revisa `http://186.64.114.215/~calfront/`.

### 4. GitHub (publicación automática)
1. Crea un repositorio **privado** en github.com (ej. `cal-frontera-web`).
2. En la carpeta del proyecto:
   ```
   git init
   git add .
   git commit -m "Versión inicial"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/cal-frontera-web.git
   git push -u origin main
   ```
3. En GitHub: *Settings → Secrets and variables → Actions → New repository secret*. Crea 4:
   | Nombre | Valor |
   |---|---|
   | `FTP_SERVER` | `calfrontera.cl` (o `186.64.114.215` mientras no propague el DNS) |
   | `FTP_USERNAME` | usuario FTP del paso 2.3 |
   | `FTP_PASSWORD` | su contraseña |
   | `FTP_DIR` | `./` si la cuenta FTP apunta a `public_html`; `public_html/` si usas la cuenta principal |
4. Pestaña *Actions* → "Deploy a hosting" → *Run workflow*. Desde ahora cada `git push` a `main` publica solo.
   - Si falla la conexión, en `deploy.yml` cambia `protocol: ftps` por `protocol: ftp`.

> Alternativa: si en cPanel aparece **Git™ Version Control**, puedes clonar el repo desde ahí. Con repo privado requiere configurar una llave SSH; el método FTP de arriba es más simple.

### 5. Correo
- cPanel → **Email Deliverability** → revisar el dominio y usar *Reparar* si marca SPF/DKIM.
- Probar: enviar el formulario ("Enviar por correo") y confirmar que llega a `contacto@calfrontera.cl` (revisar también spam).
- Si no llega: en `enviar.php` revisa `DESTINO`/`REMITENTE`. Si el hosting bloquea `mail()`, pedir a soporte@boxhosting.host.

### 6. HTTPS
Cuando el dominio ya cargue el sitio: cPanel → **SSL/TLS Status** → *Run AutoSSL*. Espera a que `https://calfrontera.cl` muestre candado.

### 7. Redirecciones
Solo cuando el paso 6 funcione: en `.htaccess` quita el `#` de las 4 líneas de la sección "Redirección a HTTPS", haz commit y push. Prueba `http://`, `https://`, y `www.`.

### 8. Verificación final
- [ ] Celular real (iPhone y Android): menú, scroll, formulario, botón de WhatsApp.
- [ ] Compartir `https://calfrontera.cl` por WhatsApp: debe verse la imagen y el título.
- [ ] Las 6 fichas/vistas abren desde el menú y desde los botones.
- [ ] https://pagespeed.web.dev con la URL.
- [ ] Alta en Google Search Console (enviar `sitemap.xml`) y ficha de Google Business.

### Renovaciones
Hosting: 19/06/2027 (anual, $14.900). Dominio .cl: renovar en nic.cl.

## Pendientes de contenido (confirmar con la clienta)
- Carbonato de calcio: el informe muestra 11,0 % de SO₃ y 6,8 % de MgO, pero la web lo presenta como calcítico sin azufre.
- Sulfato de calcio: sin ficha ni informe (hoy aparece como "en preparación").
- Ficha técnica y hoja de seguridad no existen aún; los informes de laboratorio están a nombre de un tercero y requieren autorización del laboratorio para publicarse. No subir los PDF al repositorio.
- Afirmaciones: "análisis por lote", "planta propia", "azufre en forma de sulfato" (Calmix), direcciones, misión y visión.
