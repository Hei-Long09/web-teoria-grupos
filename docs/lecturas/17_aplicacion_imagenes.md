# Aplicación: transforma una imagen con permutaciones

## Una acción de D₄ sobre dieciséis posiciones

Las posiciones se numeran por filas, de izquierda a derecha y de arriba abajo. Son distintas de las cuatro posiciones de vértices del capítulo geométrico. Cada píxel original tiene identidad, color y destino. Los colores repetidos no hacen iguales a dos píxeles.

Con índices de fila y columna entre 0 y 3, ρ₁ envía (r,c) a (3-c,r), μ₁ a (r,3-c), μ₂ a (3-r,c), δ₁ a (c,r) y δ₂ a (3-c,3-r). Los otros giros corresponden a iterar ρ₁. Cada regla es biyectiva y conserva la cuadrícula. Estas son ocho permutaciones de 16 posiciones, no las 16! permutaciones posibles.

La composición aplica primero el factor izquierdo. Para una lista de imágenes p y otra q, la imagen compuesta de a es q(p(a)). Las 64 composiciones corresponden a la misma tabla de D₄ usada con los cuatro vértices. El mapa que asigna a cada simetría su permutación de la cuadrícula preserva productos y distingue las ocho simetrías.

## Igualdad de imágenes y de transformaciones

La igualdad de permutaciones exige los mismos dieciséis destinos. Para refutarla basta una entrada testigo. Dos mosaicos coloreados pueden verse iguales aunque sus píxeles originales tengan destinos distintos. El patrón simétrico permite observar esa diferencia. Las identidades superpuestas son una ayuda de seguimiento.

## Inversos y operaciones permitidas

ρ₁ρ₃ = ρ₃ρ₁ = ρ₀. Cada reflexión al cuadrado es identidad. Se comprueban ambos órdenes con las dieciséis posiciones; la coincidencia de colores por sí sola no basta. Deshacer el último factor aplica su inversa; restablecer es un reinicio de interfaz.

H = {ρ₀,ρ₁,ρ₂,ρ₃} es subgrupo: contiene identidad, suma índices módulo 4 para cierre y usa -k módulo 4 para inversas. La asociatividad se hereda. K = {ρ₀,μ₁,μ₂,δ₁,δ₂} tiene identidad e inversas pero μ₁μ₂ = ρ₂ queda fuera; falla cierre.

## Aplicación y alcance

La actividad modela giros exactos de 90° y reflexiones de una imagen cuadrada. Cada transformación reorganiza las posiciones sin perder información. Un giro de ángulo arbitrario puede requerir interpolación; un recorte puede perder información. La aplicación no usa IA para calcular los resultados.

## Procedencia

Actividad de elaboración propia basada en las definiciones de permutación, composición y subgrupo. Referencia conceptual del proyecto: Fraleigh (1988), capítulos 3–4. Los dibujos, reglas de cuadrícula y pruebas interactivas son adaptaciones propias, no ejemplos atribuidos al libro.
