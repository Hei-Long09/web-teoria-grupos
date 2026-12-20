# Contenido académico completo

## Cómo leer este documento

F = Fraleigh español, 1988. Las páginas son impresas salvo indicación PDF. FA = fuente académica parafraseada; AD = adaptación didáctica; AV = adaptación visual; EP = elaboración propia. Los localizadores completos están en [13](13_matriz_de_trazabilidad_academica.md). No se reproducen extensamente los textos originales. Notación obligatoria: [14](14_registro_de_notaciones.md), composición **de izquierda a derecha**. Las formalizaciones aparecen aquí completas; los modos de uso solo cambian cuánto texto se revela.

## M00 · Una pregunta para comenzar

**Bienvenida — AD.** «Vas a mover un cuadrado sin cambiar su forma. Sus cuatro etiquetas nos permitirán ver algo que la silueta oculta: dónde termina cada vértice».

**Curiosidad.** ¿Puede cambiar el resultado de una operación si cambiamos el orden? **Exploración:** aplicar giro 90° y reflexión vertical; después reiniciar y aplicar reflexión y giro. **Intuición:** misma figura final no significa misma transformación de etiquetas. **Patrón:** seguir el vértice 1 en ambas secuencias. **Formalización diferida:** estas operaciones son permutaciones y su producto será aplicación sucesiva. **Justificación inicial:** no basta que coincidan las siluetas; dos funciones son iguales cuando coinciden sus imágenes para todas las entradas. **Experimento:** repetir destacando otro vértice. **Evaluación:** «¿Qué evidencia demostraría que las dos transformaciones son diferentes?». Respuesta: una entrada con imágenes distintas.

Entrada visual: cuadrado estático con etiquetas 1 abajo izquierda, 2 abajo derecha, 3 arriba derecha y 4 arriba izquierda; aparece el control «Probar giro». No hay animación automática. Transición: «Describir el destino de cada etiqueta nos lleva al concepto de permutación». Base AV: F figura 4.6, p. 43; secuencia EP.

## M01 · ¿Qué es una permutación?

### Tres niveles de explicación

**Intuición — AD.** Cuatro tarjetas ocupan cuatro lugares. Cambiar su distribución sin perder ni duplicar ninguna tarjeta produce un nuevo arreglo. «¿Puede haber dos tarjetas en un lugar y ninguno en otro?». Eso rompe la correspondencia que buscamos.

**Formalización — FA, F §4.1, pp. 38–40.** Una función φ: A → B asigna a cada a ∈ A exactamente una imagen aφ ∈ B. Es inyectiva si aφ = bφ implica a = b. Es sobreyectiva si para cada y ∈ B existe a ∈ A con aφ = y. Una permutación de A es una función de A sobre sí mismo que es inyectiva y sobreyectiva.

**Interpretación — AD.** A es el dominio y también el codominio en una permutación; no son necesariamente iguales para una función general. «Exactamente una» asegura que cada entrada tiene salida determinada. Inyectividad impide colisiones; sobreyectividad impide destinos vacíos. Para A finito con igual dominio/codominio cualquiera de las dos últimas condiciones implica la otra, pero se presentan ambas para conservar la definición general. Una función A → A puede existir sin ser permutación: 1 → 1, 2 → 1, 3 → 3, 4 → 4 no es biyectiva.

### Representaciones

Para σ con imágenes (2,3,4,1),

\[
\sigma=\begin{pmatrix}1&2&3&4\\2&3&4&1\end{pmatrix}=(1,2,3,4).
\]

Cada columna dice «entrada arriba, imagen abajo». El ciclo indica 1 → 2 → 3 → 4 → 1. Un punto fijo a satisface aσ = a. Si una letra no aparece en los ciclos mostrados se entiende fija, con A explícito. Ejemplo EP: (1,3) intercambia 1 y 3 y fija 2 y 4.

**Ciclo formal — FA, F §5.1, p. 49.** Para a₁,…,aₖ distintos, (a₁,…,aₖ) envía aⱼ a aⱼ₊₁ para j < k, aₖ a a₁ y fija los demás elementos. Los ciclos son ajenos cuando sus conjuntos de letras movidas no se intersectan. «Distintos» evita asignar imágenes incompatibles. Los ciclos (1,2,3,4) y (2,3,4,1) son la misma permutación; invertir el recorrido generalmente da otra.

**Ejemplo bibliográfico B01 — F ejemplo 5.1, p. 49.** A = {1,2,3,4,5}; (1,3,5,4) tiene imágenes (3,2,5,1,4). Desarrollo: seguir 1 → 3 → 5 → 4 → 1 y dejar 2 fijo. No se renumera ni se adapta falsamente a cuatro elementos; se abre un panel de cinco tarjetas con la advertencia «Ejemplo original en S₅». Animación: revelar una flecha por paso. Pregunta: ¿dónde va 2? A 2.

**Ejemplo bibliográfico B02 — F ejemplo 5.3, p. 50.** En A = {1,2,3,4,5,6}, imágenes (6,5,2,4,3,1): empezar en 1 produce (1,6); empezar en el menor no visitado, 2, produce (2,5,3); 4 queda fijo. Resultado (1,6)(2,5,3). Se conserva el conjunto de seis elementos en el panel auxiliar.

**Teorema 5.1 — FA, F pp. 50–51.** Toda permutación de un conjunto finito es producto de ciclos ajenos. Intuición: seguir destinos termina cerrando una vuelta. Prueba constructiva: en la sucesión a,aσ,aσ²,… hay repetición por finitud. La primera repetición vuelve a a: una repetición anterior entre aσʳ y aσˢ, 0 < s < r, permitiría cancelar σˢ y obtener un retorno anterior. Se obtiene un ciclo. Repetir con un elemento no visitado; dos ciclos construidos no pueden compartir una letra sin ser el mismo recorrido. La finitud garantiza que se agota A. El producto coincide con σ en cada elemento. Los ciclos ajenos conmutan porque cada letra es movida por a lo sumo uno de ellos.

Laboratorio: tarjetas intercambiables mediante arrastre o selección origen/destino por teclado; siempre hay un ocupante por lugar. Un modo separado de «función candidata» permite duplicar destinos y explica por qué deja de ser permutación. Evaluación: convertir (1,3)(2,4) a dos filas y reconocer sus puntos fijos: (3,4,1,2), ninguno.

## M02 · El grupo simétrico S₄

**Intuición — AD.** Reunamos todas las formas de distribuir cuatro etiquetas. Encadenar dos distribuciones sigue siendo una distribución sin pérdidas.

**Definición — FA, F §4.2, p. 42.** Sₙ es el grupo de todas las permutaciones de {1,…,n}, bajo multiplicación de permutaciones. Así S₄ tiene A = {1,2,3,4} como conjunto permutado; sus elementos son funciones, no vértices. Contar imágenes da 4 opciones para 1, 3 para 2, 2 para 3 y 1 para 4: |S₄| = 4! = 24. No se usa 4⁴ porque se prohíbe repetir imagen.

**Grupo — FA, F §2.2, pp. 19–20.** Un conjunto G con operación binaria * es grupo cuando * es asociativa, existe e ∈ G con e*x = x*e = x para todo x ∈ G y cada a ∈ G tiene a⁻¹ con aa⁻¹ = a⁻¹a = e. En F el cierre forma parte de «operación binaria en G»; se comprueba explícitamente sin inventar un cuarto axioma independiente en su formulación.

**Teorema 4.1 especializado — FA/AD, F pp. 40–42.** S₄ es grupo. Cierre: si a(στ) = b(στ), la inyectividad sucesiva de τ y σ da a = b. Para una salida y, tomar preimagen z por τ y luego x por σ; x(στ) = y. Asociatividad: para todo a,

\[
a[(\sigma\tau)\nu]=[(a\sigma)\tau]\nu
=(a\sigma)(\tau\nu)=a[\sigma(\tau\nu)].
\]

Las funciones coinciden en todas las entradas. La identidad i satisface ai = a. La inversa σ⁻¹ lleva cada imagen a su entrada única; ambas composiciones son i. Se conserva la estrategia del libro: biyecciones, igualdad punto a punto y reversión de imágenes.

**Galería completa — AD calculada para S₄.** La primera fila siempre es (1,2,3,4); cada lista de la primera columna es su segunda fila. El orden es lexicográfico para poder verificar que no hay omisiones. «Sí» significa que preserva el cuadrado de la figura 4.6, no que sea la única clase de permutación válida.

| Imágenes | Ciclos | Simetría |
|---|---|---|
| 1234 | i | ρ₀ |
| 1243 | (3,4) | No |
| 1324 | (2,3) | No |
| 1342 | (2,3,4) | No |
| 1423 | (2,4,3) | No |
| 1432 | (2,4) | δ₂ |
| 2134 | (1,2) | No |
| 2143 | (1,2)(3,4) | μ₁ |
| 2314 | (1,2,3) | No |
| 2341 | (1,2,3,4) | ρ₁ |
| 2413 | (1,2,4,3) | No |
| 2431 | (1,2,4) | No |
| 3124 | (1,3,2) | No |
| 3142 | (1,3,4,2) | No |
| 3214 | (1,3) | δ₁ |
| 3241 | (1,3,4) | No |
| 3412 | (1,3)(2,4) | ρ₂ |
| 3421 | (1,3,2,4) | No |
| 4123 | (1,4,3,2) | ρ₃ |
| 4132 | (1,4,2) | No |
| 4213 | (1,4,3) | No |
| 4231 | (1,4) | No |
| 4312 | (1,4,2,3) | No |
| 4321 | (1,4)(2,3) | μ₂ |

Interacción: seleccionar una tarjeta, inspeccionar flechas y clasificar si conserva distancias. En una permutación arbitraria se mueven fichas sobre posiciones; no se dibuja un cuadrado deformado como si fuese una isometría. Evaluación: ¿por qué 24 permutaciones no significan 24 simetrías? Porque la biyección no exige preservar distancias.

## M03 · Las ocho simetrías del cuadrado

**Intuición — AD.** Una simetría mueve todo el cuadrado rígidamente y lo hace coincidir con el original. **Definición — FA, F §10.1, p. 98:** una isometría es una transformación biyectiva que preserva distancias. Una simetría del cuadrado es una isometría del plano que lleva ese cuadrado sobre sí mismo; esta especialización es AD. **Interpretación:** preservar distancias conserva lados y diagonales. Preservar solo los cuatro nombres no basta. Se distingue la transformación del plano de la permutación que induce.

El catálogo completo de imágenes, ciclos, inversos y órdenes es la tabla de [14](14_registro_de_notaciones.md), parte normativa de este módulo. Para cada tarjeta se muestra nombre, descripción «girar» o «reflejar», eje o ángulo fijo y esa fila completa; no son datos por desarrollar. ρ₀ deja todo fijo; ρ₁/ρ₃ recorren el borde en sentidos inversos; ρ₂ intercambia los dos pares opuestos. μ₁/μ₂ no fijan vértices; δ₁ fija 2 y 4, δ₂ fija 1 y 3. Toda reflexión fija su eje punto a punto, aunque no siempre haya vértices en él.

**Proposición EP basada en F ejemplo 4.2 y ejercicio 4.9, pp. 44–46: hay exactamente ocho.** La imagen de 1 tiene cuatro opciones. La imagen del vecino 2 debe ser uno de los dos vecinos de esa imagen, por conservación de distancia de lado. Una vez fijadas ambas, la imagen de 3 debe ser el otro vecino de la imagen de 2, distinto de la imagen de 1; y la de 4 queda determinada. Por tanto hay como máximo ocho permutaciones inducidas. Las cuatro rotaciones y cuatro reflexiones del registro son ocho isometrías diferentes, por sus imágenes distintas. No hay isometrías adicionales con las mismas imágenes: una isometría del plano que fija tres puntos no colineales es identidad, pues un punto queda determinado por sus distancias a esos tres puntos (restar las ecuaciones de distancias cuadradas da dos ecuaciones lineales independientes). Así el conteo de permutaciones también cuenta las isometrías. Esta argumentación desarrollada es propia; no se atribuye a una demostración impresa literal.

**Contraejemplo bibliográfico B03 — F p. 100/PDF 113.** La permutación con imágenes (1,3,4,2), ciclo (2,3,4), es válida en S₄, pero el lado entre 1 y 2 pasa a la diagonal entre 1 y 3. Para lado de longitud 2 en las coordenadas del registro, la distancia pasa de 2 a 2√2. Se conserva el ejemplo, el conjunto y la numeración de figura 10.3. Interacción: resaltar el segmento antes/después, no exigir al estudiante medir píxeles.

Evaluación: «Una transformación conserva los lados pero cambia una diagonal por un lado, ¿puede ser simetría?». No: falla preservación de distancias; en una biyección del cuadrado que preserve todas las adyacencias tal cambio no puede suceder.

## M04 · D₄ como grupo de permutaciones

**Intuición:** de las 24 distribuciones elegimos las ocho realizables con simetrías. **Definición — FA, F ejemplo 4.2, p. 44:** D₄ es el grupo de simetrías del cuadrado, representado mediante las ocho permutaciones de sus vértices. **Interpretación:** D₄ ≤ S₄; su operación es exactamente la misma composición, restringida.

**Prueba AD.** La composición de dos isometrías que conservan el cuadrado vuelve a conservarlo, así que el catálogo de ocho es cerrado. La identidad es ρ₀ y el inverso de cada simetría está en el catálogo; la asociatividad se hereda de S₄. Aplicar el criterio de subgrupo 3.1. La correspondencia entre isometrías y permutaciones respeta el producto cuando ambas se aplican de izquierda a derecha; es inyectiva por los tres vértices no colineales y sobre las ocho permutaciones por construcción. No se identifica una transformación con una lista sin explicar esta correspondencia.

**Alias EP, no sustitución de F.** r = ρ₁ y s = μ₁. Entonces

\[
D_4=\{e,r,r^2,r^3,s,rs,r^2s,r^3s\},\quad r^4=e,\ s^2=e,\ srs=r^{-1}.
\]

Cuatro giros de 90° devuelven cada vértice; reflejar dos veces también. Para srs, las cuatro trayectorias son 1 → 2 → 3 → 4; 2 → 1 → 2 → 1; 3 → 4 → 1 → 2; 4 → 3 → 4 → 3. El resultado tiene imágenes (4,1,2,3) = ρ₃ = r⁻¹. Por tanto sr = r⁻¹s y el producto de formas rᵏsᵋ es

\[
(r^ks^\varepsilon)(r^\ell s^\delta)
=r^{k+(-1)^\varepsilon\ell}s^{\varepsilon+\delta},
\]

con exponentes de r módulo 4 y de s módulo 2. No es un producto directo; el signo depende del primer factor. Se justifica moviendo s a través de rˡ mediante srˡ = r⁻ˡs. Cada forma del listado corresponde a una permutación distinta según [14](14_registro_de_notaciones.md).

Experimento: escribir srs, predecir, ejecutar en tres pasos y comparar con ρ₃. Evaluación: r⁴ = e no significa que r sea identidad, sino que cuatro aplicaciones lo son.

## M05 · Composición: núcleo de la exposición

**Pregunta:** ¿qué sucede al aplicar dos transformaciones consecutivamente? **Intuición:** la segunda recibe el resultado de la primera. **Definición — FA, F pp. 39–41:** a(στ) = (aσ)τ. **Interpretación:** σ y τ tienen dominio y codominio A; si fueran funciones entre conjuntos diferentes, el codominio de la primera tendría que permitir la segunda. Aquí «primera» corresponde al factor escrito a la izquierda. La conmutación del orden no es un cambio de paréntesis.

**Ejemplo EP principal: ρ₁μ₁.**

| Entrada a | Después de ρ₁ | Después de μ₁ |
|---:|---:|---:|
| 1 | 2 | 1 |
| 2 | 3 | 4 |
| 3 | 4 | 3 |
| 4 | 1 | 2 |

Resultado: imágenes (1,4,3,2), ciclo (2,4), es decir δ₂. En ciclos: (1,2,3,4)(1,2)(3,4) = (2,4), evaluando cada entrada de izquierda a derecha.

**Ejemplo EP inverso del orden: μ₁ρ₁.**

| Entrada a | Después de μ₁ | Después de ρ₁ |
|---:|---:|---:|
| 1 | 2 | 3 |
| 2 | 1 | 2 |
| 3 | 4 | 1 |
| 4 | 3 | 4 |

Resultado: (3,2,1,4), ciclo (1,3), igual a δ₁.

**Ejemplo bibliográfico B04 — F p. 41.** Mantener A = {1,2,3,4,5}, σ con imágenes (4,2,5,3,1) y τ con imágenes (3,5,4,2,1). Las trayectorias son 1 → 4 → 2; 2 → 2 → 5; 3 → 5 → 1; 4 → 3 → 4; 5 → 1 → 3. Así στ tiene imágenes (2,5,1,4,3), ciclos (1,2,5,3), con 4 fijo. Su panel auxiliar de cinco elementos conserva el ejemplo y demuestra que el método no depende del cuadrado.

Laboratorio: escoger factores, predecir, ver tres estados sincronizados, pausar, avanzar, cambiar velocidad o intercambiar. Predicción nunca se reemplaza silenciosamente por la solución. El primer cálculo guiado sigue solo 1, luego repite para 2,3,4. El resultado se justifica por las cuatro imágenes, no por similitud visual. Evaluación: ρ₁ρ₂ = ρ₃; 1 → 2 → 4 y análogamente para las demás entradas.

## M06 · No conmutatividad

**Descubrimiento:** dos cuadrados parten de la misma configuración. El izquierdo ejecuta ρ₁ y μ₁; el derecho μ₁ y ρ₁. Antes de revelar fórmulas se pide seguir 1. Termina en 1 a la izquierda y en 3 a la derecha.

**Definición — FA, F p. 21:** un grupo es abeliano cuando su operación es conmutativa, es decir στ = τσ para todas sus parejas. **Interpretación:** para negar «todas» basta una pareja; no significa que ninguna pareja conmute.

**Proposición EP: D₄ no es abeliano.** Por los cálculos de M05, ρ₁μ₁ = δ₂ y μ₁ρ₁ = δ₁. Como 1δ₂ = 1 y 1δ₁ = 3, son funciones diferentes; por tanto existe una pareja que no conmuta. En alias, rs ≠ sr. Las cuatro etiquetas terminan en posiciones diferentes en esta comparación, aunque una sola bastaba para probar desigualdad.

**Casos que sí conmutan:** ρ₁ρ₂ = ρ₂ρ₁ = ρ₃; ρ₂μ₁ = μ₁ρ₂ = μ₂; ρ₀ conmuta con todo elemento. Las potencias de una misma rotación conmutan porque suman exponentes. Asociatividad compara (στ)ν con σ(τν), conserva el orden σ,τ,ν y siempre vale en el grupo; conmutatividad intercambia factores y puede fallar. No se afirma que una comparación de dos factores pruebe o refute asociatividad.

Evaluación: «Si δ₁δ₂ = δ₂δ₁ = ρ₂, ¿D₄ se vuelve abeliano?». No: una pareja conmutante no satisface el cuantificador universal para todas las parejas.

## M07 · Identidad e inversos

**Intuición:** identidad = no cambiar ningún destino; inverso = deshacer exactamente lo hecho. **Formal — FA, F pp. 19,22,30,42:** iσ = σi = σ y σσ⁻¹ = σ⁻¹σ = i para todo σ. En D₄, i = ρ₀. **Interpretación:** fijar un vértice no basta para ser identidad; un inverso debe recuperar todas las entradas, no solo la silueta.

**Unicidad — teorema 2.3, F p. 22, con la misma estrategia.** Si e y e₁ son identidades, e*e₁ = e₁ usando e y e*e₁ = e usando e₁; por tanto e = e₁. Si a′ y a″ son inversos de a, aa′ = aa″ = e; por cancelación izquierda a′ = a″. Dependencia: cancelación 2.1, F p. 20, que se prueba multiplicando por un inverso y usando asociatividad. No se usa la unicidad para probar la cancelación previamente.

Las ocho inversas y órdenes constan en [14](14_registro_de_notaciones.md). Ejemplo: ρ₁⁻¹ = ρ₃ porque un giro de 90° y otro de 270° suman una vuelta; μ₁⁻¹ = μ₁ porque cada pareja intercambiada vuelve. En ciclos, invertir equivale a recorrer cada ciclo al revés. El orden de un elemento es el menor entero positivo m con σᵐ = i (F ejercicio 5.5, p. 55). La identidad tiene orden 1, no 0. Una reflexión tiene orden 2, no 4 por haber cuatro vértices.

Actividad «Deshaz»: aplicar ρ₁ y elegir entre ρ₁,ρ₂,ρ₃,μ₁; la correcta es ρ₃. Si se elige ρ₁ quedan imágenes (3,4,1,2), se explica «aplicaste media vuelta, no identidad». Si se elige μ₁ queda δ₂, no identidad. Evaluación: deshacer una secuencia στ requiere τ⁻¹σ⁻¹, en ese orden; al ejecutar σττ⁻¹σ⁻¹ se cancelan factores adyacentes.

## M08 · Tabla de Cayley

**Intuición:** cada celda guarda el resultado de una pregunta de dos factores. **Definición operativa — FA, F §1.3 p. 13 y §2.3 p. 23:** fila σ y columna τ contienen στ. **Interpretación:** en nuestra convención primero fila, después columna. La diagonal de la tabla no representa «ejes de reflexión»; es un conjunto de parejas iguales. Tabla académica de referencia: F p. 44, con rótulo inconsistente, normalizada según [14](14_registro_de_notaciones.md).

| · | ρ₀ | ρ₁ | ρ₂ | ρ₃ | μ₁ | μ₂ | δ₁ | δ₂ |
|---|---|---|---|---|---|---|---|---|
| ρ₀ | ρ₀ | ρ₁ | ρ₂ | ρ₃ | μ₁ | μ₂ | δ₁ | δ₂ |
| ρ₁ | ρ₁ | ρ₂ | ρ₃ | ρ₀ | δ₂ | δ₁ | μ₁ | μ₂ |
| ρ₂ | ρ₂ | ρ₃ | ρ₀ | ρ₁ | μ₂ | μ₁ | δ₂ | δ₁ |
| ρ₃ | ρ₃ | ρ₀ | ρ₁ | ρ₂ | δ₁ | δ₂ | μ₂ | μ₁ |
| μ₁ | μ₁ | δ₁ | μ₂ | δ₂ | ρ₀ | ρ₂ | ρ₁ | ρ₃ |
| μ₂ | μ₂ | δ₂ | μ₁ | δ₁ | ρ₂ | ρ₀ | ρ₃ | ρ₁ |
| δ₁ | δ₁ | μ₂ | δ₂ | μ₁ | ρ₃ | ρ₁ | ρ₀ | ρ₂ |
| δ₂ | δ₂ | μ₁ | δ₁ | μ₂ | ρ₁ | ρ₃ | ρ₂ | ρ₀ |

Lectura: primera fila/columna reproducen encabezados; una celda ρ₀ identifica una pareja de inversos; comparar (ρ₁,μ₁) con (μ₁,ρ₁) revela desigualdad. Las primeras cuatro filas y columnas forman un bloque cerrado H; un bloque coloreado es candidato visual, no prueba automática. Una tabla latina no basta para probar asociatividad. Certificado de las 64 entradas en [12](12_validacion_matematica.md).

Actividad: ocultar una celda, calcular por trayectorias y después revelar. Para μ₂δ₁ se obtiene ρ₃. La tabla conserva filas/columnas identificadas también al desplazarse en un teléfono.

## M09 · Subgrupos: las cuatro rotaciones

**Intuición:** elegir solo giros deja un pequeño sistema que sigue funcionando con la misma operación. **Definición — FA, F p. 31:** H es subgrupo de G cuando es subconjunto cerrado y constituye grupo con la operación inducida desde G. **Interpretación:** no se permite cambiar la operación; los elementos siguen siendo permutaciones. El símbolo ≤ no compara tamaños numéricos.

**Criterio 3.1 — FA, F p. 32.** H ≤ G si y solo si H es cerrado, contiene e y contiene el inverso de cada elemento suyo. Prueba de suficiencia: identidad e inversos son los de G y la asociatividad se hereda porque los productos se calculan en G. La necesidad deriva de la definición, y la identidad/inversos del subgrupo coinciden con los de G, como explica F antes del teorema.

**Aplicación AD:** H = {ρ₀,ρ₁,ρ₂,ρ₃}. Se tiene ρⱼρₖ = ρⱼ₊ₖ mod 4 ∈ H, ρ₀ ∈ H y ρₖ⁻¹ = ρ₋ₖ mod 4 ∈ H; luego H ≤ D₄. Además H = ⟨ρ₁⟩ = ⟨ρ₃⟩; es cíclico y abeliano, pues sumar j+k o k+j produce lo mismo. Base: F teorema 3.2, pp. 33–34, y su ley de exponentes.

**Ampliación AD, F §7.1 p. 66:** definir φ: H → Z₄ por (ρₖ)φ = k mod 4. Es biyectiva porque hay una correspondencia entre cuatro elementos distintos. Preserva la operación: (ρⱼρₖ)φ = (j+k) mod 4 = (ρⱼ)φ + (ρₖ)φ. Así H es isomorfo a Z₄. No es literalmente el mismo conjunto de números. El símbolo de isomorfismo se interpreta como «misma estructura bajo ese cambio de nombres».

**Inclusión:** H < D₄ < S₄, con 4,8,24 elementos. Las regiones anidadas muestran pertenencia, no una clasificación de todos los subgrupos de S₄.

**Contraejemplo EP:** K = {ρ₀,μ₁,μ₂,δ₁,δ₂} contiene identidad e inversos, pero μ₁δ₁ = ρ₁ ∉ K. Falla cierre. Otro: {ρ₀,ρ₁} falla por ρ₁² = ρ₂. Por tanto un grupo no abeliano puede tener un subgrupo abeliano, y un subconjunto que contiene identidad no necesariamente es subgrupo.

Ampliación opcional del retículo de F figura 4.7: diez subgrupos en total, especificados y comprobados en [12](12_validacion_matematica.md). No es necesario desarrollar cocientes ni normalidad.

## M10 · Laboratorio libre

Texto de entrada: «Elige una pregunta. Guarda tu predicción y construye una secuencia para investigarla». Funciones y reglas detalladas en [07](07_laboratorios_interactivos.md). Cada historial muestra σ₁,…,σₖ y la imagen acumulada aσ₁…σₖ. «Deshacer último» aplica σₖ⁻¹; «reiniciar» recupera la configuración inicial sin constituir una nueva operación matemática en la expresión.

Retos EP con cierre justificativo: (1) encontrar un par distinto que conmute: ρ₂,μ₁; (2) obtener ρ₂ con dos reflexiones: μ₁μ₂; (3) volver a identidad con tres factores: ρ₁μ₁δ₂; (4) buscar un elemento de orden 8: imposible, los ocho órdenes del catálogo son 1,2 o 4; (5) generar todos los elementos con ρ₁ y μ₁: potencias de ρ₁ y esas mismas potencias seguidas de μ₁ dan los ocho. Se pregunta si el experimento sugiere una conjetura o si la lista completa ya la resuelve.

## M11 · Desafíos y evaluación

Enunciados completos, respuestas, pistas progresivas y retroalimentación por error: [08](08_banco_de_ejercicios.md), E01–E24. Criterios: distinguir objeto/representación; respetar composición; justificar con imágenes o axiomas. Una respuesta correcta sin razonamiento no obtiene el mismo nivel en una prueba de demostración. No se califica la velocidad de arrastre.

## M12 · Síntesis, glosario y cierre

**Síntesis intuitiva:** una permutación reorganiza sin perder elementos. Componer sigue destinos. Las ocho simetrías del cuadrado forman un sistema cerrado dentro de las 24 permutaciones; algunos órdenes de aplicación dan resultados diferentes. Identidad e inversos permiten permanecer y regresar. Las rotaciones forman un sistema menor cerrado.

**Conclusiones académicas:** S₄ es grupo de orden 24; D₄ es subgrupo de orden 8; D₄ no es abeliano porque ρ₁μ₁ ≠ μ₁ρ₁; H = ⟨ρ₁⟩ ≤ D₄ es abeliano e isomorfo a Z₄. Una observación motiva; un caso exhaustivamente identificado puede resolver un problema finito; una afirmación general necesita argumento con sus hipótesis.

Mapa navegable: permutación → pertenencia a S₄; preservación del cuadrado → pertenencia a D₄; composición → tabla; inversión del orden → conmutatividad; vuelta al inicio → inversos; restricción cerrada → subgrupo H. Cada arista expresa una relación concreta, no una equivalencia falsa. «Ser permutación» no implica «ser simetría».

| Término | Significado para consulta contextual |
|---|---|
| Dominio/codominio | Conjunto de entradas/conjunto declarado de posibles salidas |
| Imagen | Resultado aσ de aplicar σ a a |
| Biyectiva | Inyectiva y sobreyectiva |
| Permutación | Biyección de A sobre sí mismo |
| Ciclo | Recorrido que envía cada letra a la siguiente y la última a la primera |
| Punto fijo | Entrada con aσ = a |
| Composición | Aplicación sucesiva; aquí primero factor izquierdo |
| Grupo | Conjunto con operación asociativa, identidad e inversos |
| S₄ | Grupo de todas las permutaciones de cuatro elementos |
| Simetría del cuadrado | Isometría que conserva el cuadrado como conjunto |
| D₄ | Ocho simetrías representadas como permutaciones |
| Abeliano | Todos los pares de elementos conmutan |
| Inverso | Elemento que compone a identidad a ambos lados |
| Orden | Cardinal del grupo o menor potencia positiva identidad, según contexto |
| Subgrupo | Subconjunto que es grupo con operación heredada |
| Generador | Elemento cuyas potencias producen todo el grupo cíclico |
| Isomorfismo | Biyección entre grupos que preserva su operación |

Cierre al estudiante: «Explica con el vértice 1 por qué ρ₁μ₁ y μ₁ρ₁ son diferentes; después explica por qué esa diferencia no contradice la asociatividad». Referencias consultables en [11](11_referencias_bibliograficas.md); no se incluyen afirmaciones sin trazabilidad como si procedieran del docente.
