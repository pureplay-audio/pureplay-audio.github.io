# Web de PurePlay Audio

Sitio estático, sin dependencias ni paso de compilación. Se publica la carpeta tal como está, con GitHub Pages, en
https://pureplay-audio.github.io/ (repositorio `pureplay-audio.github.io`).

- `index.html` (español) y `en/index.html` (inglés): los textos. Todo cambio va en los dos.
- `assets/site.css`: el estilo. `assets/demo.js`: la demo interactiva, con sus textos en los dos idiomas.
- `assets/compartir.png` y `assets/share.png`: la imagen que aparece al compartir el enlace.
- `.nojekyll`: le indica a GitHub Pages que publique los archivos sin procesarlos.

Cada página lleva una política de seguridad (`Content-Security-Policy`) que bloquea todo lo que no venga del propio sitio.

Para verla en tu PC: `python -m http.server` en esta carpeta y abrir http://localhost:8000.

## Si algún día cambia la dirección

Reemplazar `https://pureplay-audio.github.io/` en los dos `index.html`, `sitemap.xml` y `robots.txt`.
