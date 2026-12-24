# La gran batalla familiar

Juego navideño por equipos para jugar en una tablet, con pingüinos y ChicoRat de presentador.

## Publicarlo en GitHub Pages

1. Sube a la raíz del repositorio todo el contenido de esta carpeta, con `index.html` a la vista.
2. Entra a **Settings > Pages**.
3. En **Source** elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`. Guarda.
4. Espera un par de minutos. El enlace será `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.

## Instalarlo en la tablet

Abre el enlace en Chrome y en el menú de tres puntos elige **Agregar a la pantalla principal** o **Instalar**.
Después de abrirlo una vez con internet, funciona sin conexión.

## Archivos

- `index.html`: el juego completo
- `audio/`: canción y maullidos
- `fonts/`: Titan One y Baloo 2 (licencia SIL OFL)
- `icons/`: íconos de la app
- `qrcode.js`: genera el QR con la dirección del sitio (licencia MIT)
- `manifest.webmanifest` y `sw.js`: instalación y uso sin internet

Para probarlo en un computador hay que usar un servidor local (`python3 -m http.server`), no abrir `index.html` con doble clic.
