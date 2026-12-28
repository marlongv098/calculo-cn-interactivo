---
title: "Apéndice D. Ejercicios de vectores y matrices con R"
sidebar_label: D. Ejercicios de vectores y matrices
description: Seis problemas aplicados de vectores, matrices y sistemas lineales para resolver con R.
---

Seis problemas del [capítulo 2](../capitulo-2/index.md) con datos nuevos. Lo difícil no es la cuenta, sino decidir qué va en las filas y qué en las columnas.

| Problema | Nivel | Repasa |
| --- | --- | --- |
| D.1 ¿Alcanza el inventario? | Base | [2.3](../capitulo-2/matrices.md) |
| D.2 ¿Qué lote se aprueba? | Base | [2.2](../capitulo-2/aplicaciones-vectores.md) |
| D.3 ¿Qué sustancia es? | Ampliación | [2.2](../capitulo-2/aplicaciones-vectores.md) |
| D.4 Tres fármacos en una muestra | Ampliación | [2.5](../capitulo-2/aplicaciones-matrices.md) |
| D.5 ¿Qué recetas son posibles? | Reto | [2.4](../capitulo-2/sistemas-gauss-jordan.md) |
| D.6 Pacientes en tres estados | Reto | [2.5](../capitulo-2/aplicaciones-matrices.md) |

## Cómo trabajar cada problema

1. **Plantea** en papel: qué representa cada fila, cada columna y cada incógnita.
2. **Predice** el resultado antes de ejecutar.
3. **Calcula** completando la celda. Reemplaza cada `NA`.
4. **Comprueba** con `comprobar()` y sustituyendo en los datos originales.
5. **Interpreta** en una frase, con unidades.

## Base

### D.1 ¿Alcanza el inventario?

La tabla muestra los kilogramos de cada ingrediente que lleva **un lote** de tres productos.

| | Producto 1 | Producto 2 | Producto 3 | Precio (miles de pesos/kg) | Inventario (kg) |
| --- | --- | --- | --- | --- | --- |
| Activo | 50 | 20 | 35 | 80 | 400 |
| Excipiente | 30 | 45 | 25 | 10 | 450 |
| Lubricante | 2 | 3 | 2.5 | 50 | 30 |

Se quieren fabricar 4, 6 y 2 lotes. Halla los kilogramos necesarios de cada ingrediente y el costo total, en miles de pesos. Escribe los cuatro números.

```r
G <- matrix(c(50, 20, 35,
              30, 45, 25,
               2,  3, 2.5), nrow = 3, byrow = TRUE)
lotes  <- c(4, 6, 2)
precio <- c(80, 10, 50)

kilos <- c(NA, NA, NA)
costo <- NA
comprobar("D.1", c(kilos, costo))
```

**Interpreta:** ¿alcanza el inventario? Si falta algo, ¿qué plan de producción propones?

<details>
<summary>Pista</summary>

Revisa las unidades: (kg por lote) por (lotes) da kg. Es un producto `%*%`. El costo es un producto punto.

</details>

### D.2 ¿Qué lote se aprueba?

Se midió el porcentaje disuelto a los 10, 15, 20 y 30 minutos en la referencia y en dos lotes. Calcula el factor de similitud $f_2$ de cada lote.

```r
referencia <- c(25, 48, 70, 86)
lote_A     <- c(30, 55, 76, 90)
lote_B     <- c(14, 35, 58, 78)

f2 <- function(ref, prueba) NA   # fórmula en 2.2

comprobar("D.2", c(f2(referencia, lote_A), f2(referencia, lote_B)))
```

**Interpreta:** con el criterio $f_2 \ge 50$, ¿qué lote se aprueba? ¿Cuántos puntos en cada tiempo tendría que subir el otro para aprobar?

<details>
<summary>Pista</summary>

$f_2 = 50\log_{10}\!\left(\dfrac{100}{\sqrt{1+\lVert\mathbf R-\mathbf T\rVert^2/n}}\right)$, con $n = 4$. En R, `log10()`.

</details>

## Ampliación

### D.3 ¿Qué sustancia es?

Se conoce el espectro de tres sustancias en cinco longitudes de onda. Llega una muestra de concentración desconocida. Calcula su similitud de coseno con A, B y C, en ese orden.

```r
A <- c(0.10, 0.35, 0.80, 0.55, 0.20)
B <- c(0.60, 0.75, 0.40, 0.20, 0.05)
C <- c(0.15, 0.50, 0.75, 0.65, 0.40)
muestra <- c(0.08, 0.24, 0.38, 0.33, 0.19)

coseno    <- function(u, v) NA
distancia <- function(u, v) NA

similitud <- c(coseno(muestra, A), coseno(muestra, B), coseno(muestra, C))
comprobar("D.3", similitud)
```

**Interpreta:** calcula también las distancias. La menor distancia y el mayor coseno señalan sustancias diferentes. ¿A cuál le crees y por qué?

<details>
<summary>Pista</summary>

Divide `muestra` entre cada espectro, componente a componente. En una dilución, todos los cocientes son casi iguales.

</details>

### D.4 Tres fármacos en una muestra

La absorbancia de una mezcla es la suma de las absorbancias de sus componentes. La matriz tiene una fila por longitud de onda y una columna por fármaco, en L/mg:

$$
K = \begin{pmatrix}0.066&0.020&0.010\\0.025&0.050&0.015\\0.008&0.030&0.060\end{pmatrix}.
$$

Las lecturas fueron 0.668, 0.510 y 0.454. ¿Cuál es la concentración de cada fármaco, en mg/L?

```r
K <- matrix(c(0.066, 0.020, 0.010,
              0.025, 0.050, 0.015,
              0.008, 0.030, 0.060), nrow = 3, byrow = TRUE)
lecturas <- c(0.668, 0.510, 0.454)

conc <- c(NA, NA, NA)
comprobar("D.4", conc)
```

**Comprueba:** `K %*% conc` debe reproducir las lecturas.

**Interpreta:** el equipo puede equivocarse en 0.005. Suma ese error a una lectura cada vez y resuelve de nuevo. ¿Qué concentración es la más sensible?

<details>
<summary>Pista</summary>

Las columnas de `solve(K) * 0.005` dicen cuánto cambia cada concentración cuando falla cada lectura.

</details>

## Reto

### D.5 ¿Qué recetas son posibles?

Con las tres premezclas de la sección 2.4 se preparan 10 kg de polvo con **2 % de lubricante**.

| | Premezcla 1 | Premezcla 2 | Premezcla 3 |
| --- | --- | --- | --- |
| Activo (%) | 2 | 5 | 10 |
| Lubricante (%) | 1 | 3 | 2 |

El sistema siempre tiene solución, pero a veces pide kilogramos negativos. ¿Cuáles son el menor y el mayor porcentaje de activo que se pueden lograr?

```r
M <- rbind(c(1, 1, 1),
           c(2, 5, 10),
           c(1, 3, 2))

receta  <- function(a) NA   # kilogramos de cada premezcla si el activo es a %
activos <- seq(1, 12, by = 0.1)

# Revisa en qué valores de "activos" las tres cantidades son mayores o iguales a cero

rango <- c(NA, NA)
comprobar("D.5", rango)
```

**Comprueba:** resuelve el sistema a mano dejando $a$ como letra. ¿Qué incógnita se anula en cada extremo?

**Interpreta:** ¿cómo le explicarías a un cliente que no puedes entregarle un polvo con 12 % de activo?

<details>
<summary>Pista 1</summary>

El lado derecho es `c(10, 10 * a, 20)`.

</details>

<details>
<summary>Pista 2</summary>

Por redondeo, un cero puede aparecer como `-1e-16`. Compara con `>= -1e-9`.

</details>

### D.6 Pacientes en tres estados

Cada mes un paciente está en uno de tres estados: toma bien su medicamento, lo toma de forma irregular o lo abandonó. Las columnas son el estado actual y las filas, el siguiente:

$$
P = \begin{pmatrix}0.80&0.30&0.10\\0.15&0.50&0.20\\0.05&0.20&0.70\end{pmatrix}.
$$

¿Qué proporción habrá en cada estado a largo plazo?

```r
P <- matrix(c(0.80, 0.30, 0.10,
              0.15, 0.50, 0.20,
              0.05, 0.20, 0.70), nrow = 3, byrow = TRUE)
colSums(P)   # cada columna debe sumar 1

largo_plazo <- c(NA, NA, NA)
comprobar("D.6", largo_plazo)
```

**Comprueba:** hazlo por dos caminos: repite el producto muchos meses y resuelve $P\mathbf{x} = \mathbf{x}$ junto con $x_1+x_2+x_3 = 1$.

**Interpreta:** solo hay presupuesto para un programa. El primero apoya a los irregulares: su columna pasa a ser $(0.40,\ 0.50,\ 0.10)$. El segundo busca a quienes abandonaron: su columna pasa a ser $(0.20,\ 0.20,\ 0.60)$. ¿Cuál recomiendas?

<details>
<summary>Pista</summary>

De $P\mathbf x = \mathbf x$ salen tres ecuaciones, pero una sobra. Reemplázala por la suma: `rbind((P - diag(3))[1:2, ], c(1, 1, 1))`.

</details>

## Revisa tu trabajo

| Criterio | Logrado | En proceso |
| --- | --- | --- |
| Planteamiento | Digo qué es cada fila, columna e incógnita | Copio números en una matriz |
| Código | Se entiende y corre completo | Solo sirve para un dato |
| Comprobación | Sustituyo en los datos originales | Confío en el primer resultado |
| Interpretación | Reviso signos, unidades y sentido | Entrego solo el número |

**Para cerrar:** ¿en qué problema fue más difícil construir la matriz? ¿Qué pregunta te habría ayudado?
