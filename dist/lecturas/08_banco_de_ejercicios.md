# Banco de ejercicios, soluciones y retroalimentación

24 ejercicios. Salvo E05, E08 y E12, que adaptan datos bibliográficos indicados, son **elaboración propia** basada en los conceptos citados en 01/13. Regla visible en todos: a(στ) = (aσ)τ; primero factor izquierdo. Cuadrado: 1 inferior izquierda, 2 inferior derecha, 3 superior derecha, 4 superior izquierda. Las alternativas no dependen solo de color o movimiento.

## Nivel 1 · Comprensión intuitiva

### E01 · Reconocer una reflexión — M03; selección múltiple

**Enunciado:** una simetría envía 1 → 2, 2 → 1, 3 → 4 y 4 → 3. Elige: ρ₁, μ₁, δ₁ o ρ₀. **Respuesta:** μ₁, reflexión vertical.

**Pistas:** 1) Observa qué pasa con izquierda/derecha. 2) 1 y 2 se intercambian. 3) También se intercambian 3 y 4; el eje está entre las dos columnas.

**Solución:** los pares de igual altura se intercambian: (1,2)(3,4). Esa es la correspondencia de μ₁. **Errores:** ρ₁ no devuelve 2 a 1; δ₁ fija 2; ρ₀ no mueve ninguna etiqueta. **Visual:** destacar las dos parejas y el eje vertical.

### E02 · ¿Es permutación? — M01; completar/corregir

**Enunciado:** A = {1,2,3,4}, imágenes propuestas (1,1,3,4). ¿Es permutación? Si no, cambia una sola imagen para obtener una. **Respuesta:** no; cambiar la imagen de 2 de 1 a 2 produce identidad. También es válida cambiar la imagen de 1 a 2.

**Pistas:** 1) Revisa destinos repetidos. 2) 1 tiene dos preimágenes y 2 ninguna. 3) Uno de esos dos 1 debe convertirse en 2.

**Solución:** falta inyectividad y sobreyectividad. Las dos correcciones señaladas restituyen un destino por entrada. **Error:** «sí porque hay cuatro flechas»; contar flechas no asegura biyección. Aceptar ambas soluciones, no solo la identidad. **Visual:** tabla y destinos marcados con texto.

### E03 · Leer una diagonal — M01/M03; completar permutación

**Enunciado:** δ₂ fija 1 y 3 e intercambia 2 y 4. Completa la segunda fila bajo (1,2,3,4) y escribe sus ciclos. **Respuesta:** (1,4,3,2), ciclo (2,4).

**Pistas:** 1) Escribe primero las imágenes de los fijos. 2) La columna 2 contiene 4. 3) La columna 4 contiene 2.

**Solución:** cada columna registra una imagen; los fijos se omiten en la notación abreviada. **Error:** (1,3)(2,4) movería también 1 y 3 y sería ρ₂. **Visual:** eje y = x y tabla simultánea.

### E04 · Puntos fijos — M01; selección de elementos

**Enunciado:** para σ = (1,3)(2,4) en S₄, selecciona todos los puntos fijos y da las cuatro imágenes. **Respuesta:** ninguno; (3,4,1,2).

**Pistas:** 1) Sigue cada ciclo. 2) Toda letra de A aparece en una transposición. 3) Ninguna se envía a sí misma.

**Solución:** 1 ↔ 3 y 2 ↔ 4; corresponde a ρ₂. **Error:** «todos, porque vuelve al repetir» confunde σ con σ². **Visual:** un paso y dos pasos claramente separados.

### E05 · Ciclos ajenos — M01; arrastrar/ordenar recorrido

**Origen:** F ejemplo 5.3, p. 50/PDF 63; datos originales, interacción adaptada. **Enunciado:** en A = {1,…,6}, σ tiene imágenes (6,5,2,4,3,1). Construye ciclos ajenos e identifica fijos. **Respuesta:** (1,6)(2,5,3), con 4 fijo.

**Pistas:** 1) Empieza en 1 y sigue imágenes hasta regresar. 2) 1 → 6 → 1. 3) El menor no visitado es 2: 2 → 5 → 3 → 2.

**Solución:** los dos recorridos cubren 1,2,3,5,6 y 4 → 4. Cualquier rotación de escritura de cada ciclo y orden de ciclos ajenos es equivalente. **Error:** (2,3,5) invierte el recorrido y envía 2 a 3, contradiciendo la tabla. **Accesibilidad:** lista ordenable por botones además de arrastre.

### E06 · Contar S₄ — M02; completar razonamiento

**Enunciado:** completa «hay __ opciones para la imagen de 1, luego __, __ y __; por tanto __ permutaciones». Explica por qué no es 4⁴. **Respuesta:** 4,3,2,1; 24.

**Pistas:** 1) No se repite imagen. 2) Tras elegir la de 1 quedan tres. 3) Multiplica opciones sucesivas.

**Solución:** 4·3·2·1 = 24; 4⁴ permite destinos repetidos y cuenta funciones que no son biyectivas. **Error:** 8 cuenta solo las simetrías del cuadrado, no S₄. **Visual:** árbol de elecciones plegable; no es obligatorio mostrar las 24 ramas a la vez.

### E07 · Identificar giro — M03; predecir transformación

**Enunciado:** ρ₃ envía 1 a 4. ¿Representa 270° antihorarios, 90° antihorarios o reflexión diagonal? Da sus ciclos. **Respuesta:** 270° antihorarios; (1,4,3,2), equivalente como transformación final a 90° horarios.

**Pistas:** 1) Observa la posición fija de 4. 2) Sigue el recorrido 1 → 4 → 3 → 2. 3) Es el recorrido inverso al giro ρ₁.

**Solución:** el giro seleccionado produce imágenes (4,1,2,3). **Error:** una sola imagen no identifica una simetría cualquiera; aquí el enunciado ya nombra ρ₃ y el ciclo completa la comprobación. **Visual:** arco y cuatro destinos.

### E08 · Permutación sin isometría — M03; encontrar error

**Origen:** F p. 100/PDF 113, figura 10.3. **Enunciado:** alguien afirma que las imágenes (1,3,4,2) corresponden a una simetría porque son biyectivas. Refútalo con una distancia. **Respuesta:** el lado 1–2 se envía a la diagonal 1–3.

**Pistas:** 1) Compara una pareja vecina. 2) 1 queda fijo y 2 va a 3. 3) Lado 2 y diagonal 2√2 no tienen la misma longitud en el modelo de coordenadas.

**Solución:** sí pertenece a S₄, pero no preserva distancia y no pertenece a D₄. **Error:** decir «no es permutación» confunde los requisitos. **Visual:** dos segmentos con longitud simbólica, sin medir pantalla.

## Nivel 2 · Aplicación matemática

### E09 · Componer giro y reflexión — M05; tabla de trayectorias

**Enunciado:** calcula ρ₁μ₁ para las cuatro entradas. **Respuesta:** (1,4,3,2) = δ₂ = (2,4).

**Pistas:** 1) Primero ρ₁. 2) Para 1, 1 → 2 → 1. 3) Para 2, 2 → 3 → 4.

**Solución:** trayectorias 1→2→1; 2→3→4; 3→4→3; 4→1→2. **Error:** δ₁ es el producto invertido μ₁ρ₁, señal de haber usado otra convención. Mostrar la ruta calculada en vez de un mensaje genérico «incorrecto».

### E10 · Cambiar el orden — M05/M06; completar ciclos

**Enunciado:** calcula μ₁ρ₁ sin reutilizar automáticamente el resultado anterior. **Respuesta:** (3,2,1,4) = δ₁ = (1,3).

**Pistas:** 1) Primero μ₁. 2) 1 → 2 → 3. 3) 2 → 1 → 2 queda fijo en la composición.

**Solución:** las otras trayectorias son 3→4→1 y 4→3→4. **Error:** «deben coincidir porque son los mismos factores» presupone conmutatividad. **Visual:** comparación sincronizada tras entregar predicción.

### E11 · Una pareja que sí conmuta — M06; doble cálculo

**Enunciado:** calcula ρ₂μ₁ y μ₁ρ₂. ¿Qué permite concluir? **Respuesta:** ambos son μ₂; esta pareja conmuta, pero D₄ sigue siendo no abeliano.

**Pistas:** 1) Calcula ambas filas de imágenes. 2) En ambos productos 1 termina en 4. 3) Las imágenes completas son (4,3,2,1).

**Solución:** primer orden: 1→3→4, 2→4→3, 3→1→2, 4→2→1. Segundo: 1→2→4, 2→1→3, 3→4→2, 4→3→1. **Error:** una pareja no prueba el cuantificador «para todas». **Visual:** destino igual con texto, sin señal de que el grupo haya cambiado de tipo.

### E12 · Composición bibliográfica en S₅ — M05; completar dos filas

**Origen:** F p. 41/PDF 54. **Enunciado:** A = {1,2,3,4,5}, imágenes de σ = (4,2,5,3,1), de τ = (3,5,4,2,1). Calcula στ. **Respuesta:** (2,5,1,4,3), ciclos (1,2,5,3), 4 fijo.

**Pistas:** 1) Sigue σ y luego τ. 2) 1→4→2. 3) Completa 2→2→5, 3→5→1.

**Solución:** además 4→3→4 y 5→1→3. Las cinco imágenes son distintas, como debe ocurrir en una composición de biyecciones. **Error:** limitarse al cuadrado pierde la entrada 5; abrir el panel de cinco tarjetas del ejemplo original.

### E13 · Deshacer un giro — M07; selección de inverso

**Enunciado:** después de ρ₁, elige una de ρ₁,ρ₂,ρ₃,μ₁ para recuperar todas las etiquetas. **Respuesta:** ρ₃.

**Pistas:** 1) Busca una vuelta completa. 2) 90° + θ debe equivaler a 0° módulo 360°. 3) θ = 270°.

**Solución:** ρ₁ρ₃ = ρ₃ρ₁ = ρ₀. **Errores:** ρ₁ deja ρ₂; ρ₂ deja ρ₃; μ₁ deja δ₂. Mostrar el producto realmente producido. «Reiniciar» no cuenta como respuesta algebraica.

### E14 · Deshacer una reflexión — M07; selección y explicación

**Enunciado:** ¿cuál es μ₁⁻¹ y por qué? **Respuesta:** μ₁.

**Pistas:** 1) Sigue una pareja intercambiada. 2) 1→2→1. 3) Lo mismo ocurre con 3↔4.

**Solución:** μ₁² fija las cuatro entradas y es ρ₀. No es identidad en un solo paso: mueve 1. **Error:** μ₂ es la otra reflexión axial, pero μ₁μ₂ = ρ₂. **Visual:** ida/retorno de las dos parejas.

### E15 · Órdenes de elementos — M07; emparejar

**Enunciado:** asigna orden a ρ₀,ρ₁,ρ₂ y δ₁ y justifica el menor exponente positivo. **Respuesta:** 1,4,2,2 respectivamente.

**Pistas:** 1) El orden es número de repeticiones hasta identidad. 2) Una vuelta tiene cuatro cuartos. 3) δ₁ intercambia solo 1 y 3 y al repetir devuelve ambos.

**Solución:** ρ₀¹ = ρ₀; ρ₁,ρ₁²,ρ₁³ no son identidad y ρ₁⁴ sí; ρ₂ y δ₁ son distintos de identidad y su cuadrado es identidad. **Error:** orden de D₄ = 8 no implica orden 8 de cada elemento; orden 0 de identidad es inválido por positividad.

### E16 · Detectar la afirmación falsa — M06; selección múltiple

**Enunciado:** identifica la falsa: A) D₄ tiene una pareja que no conmuta. B) Las rotaciones conmutan entre sí. C) Ninguna pareja de D₄ conmuta. D) Toda pareja con identidad conmuta. **Respuesta:** C.

**Pistas:** 1) Revisa el significado de «no abeliano». 2) Piensa en ρ₀. 3) ρ₀ρ₁ = ρ₁ρ₀.

**Solución:** basta el contraejemplo de identidad para refutar C; A se prueba con ρ₁/μ₁, B con suma de ángulos y D por definición. **Error:** marcar A invierte la negación del cuantificador universal.

### E17 · Leer una celda y su transpuesta — M08; tabla

**Enunciado:** calcula fila μ₂, columna δ₁ y después fila δ₁, columna μ₂. **Respuesta:** μ₂δ₁ = ρ₃, δ₁μ₂ = ρ₁.

**Pistas:** 1) Primero fila. 2) En μ₂δ₁, 1→4→4. 3) La primera lista es (4,1,2,3), la segunda (2,3,4,1).

**Solución:** primera secuencia: 2→3→1, 3→2→2, 4→1→3; segunda: 1→3→2, 2→2→3, 3→1→4, 4→4→1. **Error:** confundir transponer factores con tomar inversos; son operaciones distintas.

### E18 · Seleccionar un subgrupo — M09; seleccionar elementos

**Enunciado:** marca todos los conjuntos que son subgrupos de D₄: A) {ρ₀,ρ₂}; B) {ρ₀,ρ₁}; C) {ρ₀,μ₁}; D) vacío. **Respuesta:** A y C.

**Pistas:** 1) Revisa identidad antes de los productos. 2) En B, ρ₁² = ρ₂. 3) En A y C el elemento no identidad tiene cuadrado ρ₀.

**Solución:** A y C contienen identidad y su único elemento adicional es autoinverso, por lo que sus cuatro productos quedan dentro. B no es cerrado y el vacío no contiene identidad. **Error:** elegir D por «ningún producto falla» ignora la existencia de identidad.

## Nivel 3 · Razonamiento y demostración

### E19 · Construir un testigo de fallo — M09; contraejemplo

**Enunciado:** K = {ρ₀,μ₁,μ₂,δ₁,δ₂}. Contiene identidad y los inversos de sus elementos. Encuentra una pareja que pruebe que no es subgrupo. **Respuesta modelo:** μ₁δ₁ = ρ₁ ∉ K. Aceptar cualquier pareja válida.

**Pistas:** 1) Falta comprobar cierre. 2) Dos reflexiones pueden producir un giro. 3) Prueba μ₁ seguida de δ₁.

**Solución:** imágenes (2,3,4,1) corresponden a ρ₁. Por el criterio 3.1 la falta de cierre impide ser subgrupo. **Error:** «no es abeliano» no refuta que sea subgrupo; un subgrupo puede ser no abeliano. **Rúbrica 3:** pareja interna, producto correcto y salida de K explícita.

### E20 · Demostrar el subgrupo de rotaciones — M09; completar prueba

**Enunciado:** demuestra H = {ρ₀,ρ₁,ρ₂,ρ₃} ≤ D₄ con el criterio 3.1. **Respuesta modelo:** ρⱼρₖ = ρⱼ₊ₖ mod 4 ∈ H; ρ₀ ∈ H; ρₖ⁻¹ = ρ₋ₖ mod 4 ∈ H; luego H ≤ D₄.

**Pistas:** 1) Enumera las tres condiciones del criterio. 2) Las potencias de ρ₁ suman exponentes. 3) La asociatividad se hereda, no es una condición adicional pendiente.

**Solución:** las fórmulas cubren todos los j,k ∈ {0,1,2,3}. **Error:** comprobar solo ρ₁ρ₂ no establece cierre universal. **Rúbrica 3:** tres condiciones generales y conclusión; 2 si cálculo correcto pero omite explicar herencia; 1 si solo ejemplos.

### E21 · Asociatividad o conmutatividad — M06; encontrar error

**Enunciado:** «Como ρ₁μ₁ ≠ μ₁ρ₁, la composición no es asociativa». Corrige el argumento y escribe la igualdad asociativa que sí corresponde a tres factores ρ₁,μ₁,ρ₂. **Respuesta:** confunde intercambio con agrupación; (ρ₁μ₁)ρ₂ = ρ₁(μ₁ρ₂), ambos δ₁.

**Pistas:** 1) Asociatividad usa tres factores. 2) No cambia su orden. 3) δ₂ρ₂ = δ₁ y ρ₁μ₂ = δ₁.

**Solución:** la composición de funciones es asociativa por igualdad punto a punto; este cálculo es un ejemplo, no la prueba general. **Error:** afirmar asociatividad por «todos los pares conmutan» además contradice el caso dado. **Rúbrica:** distinguir propiedades, calcular y citar justificación general.

### E22 · Isomorfismo con Z₄ — M09 ampliación; demostración

**Enunciado:** define φ: H → Z₄ por (ρₖ)φ = k mod 4. Demuestra que es un isomorfismo. **Respuesta:** es biyectiva entre cuatro elementos distintos y preserva producto al convertirlo en suma módulo 4.

**Pistas:** 1) Indica dominio y codominio con sus operaciones. 2) Cada residuo 0,1,2,3 tiene una sola preimagen. 3) (ρⱼρₖ)φ = j+k mod 4.

**Solución:** la última expresión coincide con (ρⱼ)φ + (ρₖ)φ; cumple definición de F p. 66. **Error:** «tienen cuatro elementos» por sí solo no prueba isomorfismo: el grupo de Klein también tiene cuatro. **Rúbrica:** función, biyección y preservación explícitas. No se exige en la ruta corta de semana 8.

### E23 · Prueba mínima de no conmutatividad — M06; ordenar y justificar

**Enunciado:** redacta una prueba usando solo la entrada 1 y los factores ρ₁,μ₁. **Respuesta modelo:** 1(ρ₁μ₁) = (1ρ₁)μ₁ = 2μ₁ = 1, pero 1(μ₁ρ₁) = (1μ₁)ρ₁ = 2ρ₁ = 3. Las funciones no son iguales; D₄ no es abeliano.

**Pistas:** 1) Para funciones diferentes basta una entrada. 2) Escribe la primera trayectoria 1→2→1. 3) La segunda termina en 3.

**Solución:** se refuta la exigencia universal στ = τσ. **Error:** describir solo la silueta no prueba nada; afirmar «ninguna pareja conmuta» excede la conclusión. **Rúbrica:** entrada testigo, dos imágenes correctas, desigualdad y conclusión.

### E24 · ¿Por qué exactamente ocho? — M03/M12; completar demostración

**Enunciado:** justifica que las simetrías del cuadrado son exactamente ocho. Distingue la cota superior de la existencia de ocho ejemplos. **Respuesta:** cuatro opciones para imagen de 1, dos para imagen vecina de 2; las otras dos quedan determinadas; hay como máximo ocho. Los cuatro giros y cuatro reflexiones del catálogo realizan ocho permutaciones distintas y alcanzan la cota. Tres vértices no colineales determinan la isometría del plano.

**Pistas:** 1) Una simetría preserva distancias de lado. 2) La imagen de 2 debe ser vecina de la de 1. 3) Mostrar ocho candidatos sin la cota no excluye un noveno.

**Solución:** desarrollo completo en 01/M03, marcado EP a partir del ejemplo y ejercicio de F. **Error:** «4! = 24 y resto las que no me gustan» sin criterio no es conteo demostrado. **Rúbrica:** cota, determinación, existencia/distinción y correspondencia con isometrías; valorar cada parte por separado.

## Reglas de corrección y accesibilidad

Aceptar ciclos escritos desde otro punto de inicio y productos de ciclos ajenos reordenados; no aceptar inversión del recorrido como equivalente sin comprobar imágenes. Admitir explicación textual de trayectorias y selección por botones como alternativa al dibujo o arrastre. El corrector futuro debe comparar el significado de respuestas estructuradas; las pruebas libres se revisan con rúbrica/modelo, sin prometer un evaluador semántico implementado.

Las pistas se ofrecen una por una y no reemplazan datos del enunciado. La solución se abre con acción explícita, con aviso si había un intento sin enviar. Los mensajes de error señalan condición o trayectoria concreta; no se usan burlas, rankings ni límites de tiempo. Las comprobaciones de todas estas respuestas constan en [12](12_validacion_matematica.md).
