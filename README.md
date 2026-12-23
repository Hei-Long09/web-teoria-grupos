# Simetría · Álgebra en movimiento

Web educativa interactiva sobre permutaciones y simetrías del cuadrado.

## Visitar

https://Hei-Long09.github.io/web-teoria-grupos/

## Desarrollo

El sitio estático completo está en `dist/`. Abre `dist/index.html` o ejecuta `npm start`.

Para validar: `npm ci` y `npm test` (24 pruebas de álgebra e interfaz).

## Publicación

GitHub Pages publica la carpeta `docs/` de la rama `main`. Es una copia de `dist/`; después de editar el sitio, actualiza también `docs/`.

`prepare-content.cjs` requiere los documentos originales de la planificación académica, conservados fuera de este repositorio. El contenido generado ya está incluido en `dist/content.js`.

Las lecturas incluidas son documentos propios. No se distribuyen PDF bibliográficos.

## Nueva sección: aplicación a imágenes

El recorrido tiene 14 secciones, numeradas 00–13. Abre la aplicación de imágenes en:

https://Hei-Long09.github.io/web-teoria-grupos/#aplicacion-imagenes

El mosaico de 4×4 permite dibujar, aplicar las ocho simetrías, seguir cada píxel, comparar secuencias, probar inversos y estudiar los conjuntos H y K. Distingue igualdad de colores de igualdad de las dieciséis imágenes. Los cambios de dibujo requieren confirmación para reiniciar experimentos.

Las pruebas verifican las 64 composiciones de D₄ sobre el mosaico, las 512 ternas, inversos bilaterales, patrones simétricos y los estados de la interfaz. Las lecturas propias incluyen la explicación de esta aplicación. Funciona sin conexión y sin dependencias nuevas en ejecución.
