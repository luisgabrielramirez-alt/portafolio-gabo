# Portafolio de Gabo Ramírez

Sitio estático (HTML, CSS y JavaScript sin dependencias) para GitHub Pages.

## Estructura
- `index.html`: estructura de la página
- `css/styles.css`: estilos y paleta
- `js/data.js`: **todo el contenido** (textos, contacto, proyectos y rutas de imagen)
- `js/app.js`: recorrido, secciones y detalle de proyecto
- `assets/img/`: avatar y, en `proyectos/`, las imágenes de cada trabajo

## Cómo poner tus imágenes
1. Copia cada imagen a `assets/img/proyectos/`.
2. En `js/data.js`, escribe su ruta en `img` (por ejemplo `"assets/img/proyectos/tigres-nola.jpg"`).
3. Cambia `DESC` por la descripción real de cada proyecto.

## Publicar en GitHub Pages
1. Crea un repositorio y sube todos los archivos de esta carpeta.
2. En Settings > Pages, elige la rama `main` y la carpeta `/ (root)`.
3. En unos minutos el sitio queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
