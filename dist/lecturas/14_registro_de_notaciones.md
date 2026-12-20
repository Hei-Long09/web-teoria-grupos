# Registro central de notaciones

Versión académica 1. Fuente rectora: F, §§4.1–4.3, pp. 37–45; §5.1, pp. 48–51. Todas las representaciones y soluciones se subordinan a este registro. Las correcciones editoriales se conservan como notas, no como modificaciones del PDF.

## Convenciones obligatorias

| Objeto | Escritura y significado | Restricción |
|---|---|---|
| Conjunto base | A = {1,2,3,4} | No renumerar desde 0 |
| Posiciones | 1 inferior izquierda; 2 inferior derecha; 3 superior derecha; 4 superior izquierda | Figura 4.6, F p. 43/PDF 56 |
| Coordenadas auxiliares | 1 = (−1,−1), 2 = (1,−1), 3 = (1,1), 4 = (−1,1) | EP; ejes cartesianos matemáticos, y hacia arriba |
| Función | φ: A → B; imagen aφ | Dominio y codominio visibles |
| Composición | a(στ) = (aσ)τ | **Primero σ; después τ**; no escribir στ(i) con otra regla |
| Identidad | i en S_A/S₄; ρ₀ en D₄; e en un grupo abstracto | Son nombres contextuales, no elementos distintos de D₄ |
| Inverso | σ⁻¹; σσ⁻¹ = σ⁻¹σ = i | No confundir con recíproco numérico |
| Grupo simétrico | S_A para el conjunto A; S₄ para A = {1,2,3,4} | \|S₄\| = 24 |
| Grupo del cuadrado | D₄ = {ρ₀,ρ₁,ρ₂,ρ₃,μ₁,μ₂,δ₁,δ₂} | \|D₄\| = 8; no llamarlo S₄ |
| Dos filas | Columna superior a; inferior aσ; fila superior 1,2,3,4 | No confundir lista de imágenes con ocupantes de posiciones finales |
| Ciclo | (a₁,a₂,…,aₖ): a₁ → a₂ → … → aₖ → a₁ | Omite puntos fijos; i se muestra como i, no como un ciclo de longitud cero |
| Subgrupo | H ≤ G; propio H < G | Símbolos comprobados en F, p. 31 |
| Generado | ⟨a⟩ = {aⁿ : n ∈ Z} | Potencias, no múltiplos salvo notación aditiva |
| Orden | \|G\| para grupo; ord(σ) como abreviación didáctica explícita para elemento | ord(i) = 1 |
| Rotaciones | H = {ρ₀,ρ₁,ρ₂,ρ₃} = ⟨ρ₁⟩ | Operación heredada |
| Isomorfismo | φ: H → Z₄; (ρₖ)φ = k mod 4 | El isomorfismo no es igualdad de conjuntos |

## Las ocho correspondencias canónicas

La columna de imágenes equivale a la segunda fila de la permutación con primera fila (1,2,3,4). Las letras diagonales resuelven la inconsistencia μ₃/μ₄ de la lista de F p. 44, de acuerdo con las imágenes y la tabla.

| Nombre | Transformación fija en el plano | Imágenes | Ciclos | Inverso | Orden |
|---|---|---|---|---|---:|
| ρ₀ | Identidad, giro 0° | 1,2,3,4 | i | ρ₀ | 1 |
| ρ₁ | Giro 90° antihorario | 2,3,4,1 | (1,2,3,4) | ρ₃ | 4 |
| ρ₂ | Giro 180° | 3,4,1,2 | (1,3)(2,4) | ρ₂ | 2 |
| ρ₃ | Giro 270° antihorario | 4,1,2,3 | (1,4,3,2) | ρ₁ | 4 |
| μ₁ | Reflexión vertical, x = 0 | 2,1,4,3 | (1,2)(3,4) | μ₁ | 2 |
| μ₂ | Reflexión horizontal, y = 0 | 4,3,2,1 | (1,4)(2,3) | μ₂ | 2 |
| δ₁ | Reflexión en y = −x, diagonal 2–4 | 3,2,1,4 | (1,3) | δ₁ | 2 |
| δ₂ | Reflexión en y = x, diagonal 1–3 | 1,4,3,2 | (2,4) | δ₂ | 2 |

## Alias opcionales del módulo 04

r = ρ₁, s = μ₁, e = ρ₀. Solo se habilitan después de introducir las letras originales. Equivalencias, con el producto de izquierda a derecha:

| Expresión | Nombre canónico |
|---|---|
| r⁰, r, r², r³ | ρ₀, ρ₁, ρ₂, ρ₃ |
| s | μ₁ |
| rs | δ₂ |
| r²s | μ₂ |
| r³s | δ₁ |

r⁴ = e; s² = e; srs = r⁻¹. Estos alias y su derivación son EP a partir del ejemplo 4.2, no una cita literal del libro. La mención comparativa D₈ para el mismo grupo debe llevar «otra convención bibliográfica, no utilizada aquí» y no atribución local sin fuente comprobada.

## Identidad visual semántica

Cada etiqueta conserva número, color y forma: 1 azul #1565C0/círculo; 2 naranja #A34D00/cuadrado; 3 verde #08784A/triángulo; 4 violeta #7540A8/rombo. El color no sustituye al número; los glifos se colocan dentro de un medallón con fondo contrastante. Los marcadores grandes viajan con la etiqueta; las posiciones fijas usan marcas pequeñas grises y la palabra «posición» en la leyenda. Las trayectorias conectan **posición de partida → imagen**, no «posición que contiene actualmente la etiqueta → imagen de su número» sin tener en cuenta el estado acumulado.

Una operación geométrica se aplica a las posiciones ocupadas actuales. En una cadena, para cada etiqueta original a se registra a → aσ → (aσ)τ. Nunca se reinicia implícitamente entre factores. Los ejes de reflexión se fijan al plano, no giran con la figura.

## Política editorial

No utilizar r/s en un ejercicio que después se corrige con ρ/μ sin mostrar equivalencias. No alternar ciclos de izquierda a derecha con funciones de derecha a izquierda. Cualquier futura fuente del docente obliga a revisar registro, tabla, resultados y animaciones en conjunto. Mantener una sola colección de ocho correspondencias; los documentos no proponen colecciones paralelas contradictorias.
