---
title: "2.4 Sistemas matriciales y método de Gauss-Jordan"
sidebar_label: "2.4 Sistemas y Gauss-Jordan"
description: Forma matricial, operaciones por filas, tipos de solución e inversa por Gauss-Jordan.
---

Necesitas 500 mL de alcohol al 70 % y solo tienes dos frascos: uno al 95 % y otro al 50 %. Si $x$ y $y$ son los mililitros de cada uno,

$$
\begin{aligned}
x + y &= 500 && \text{(volumen total)}\\
0.95x + 0.50y &= 350 && \text{(alcohol puro)}
\end{aligned}
$$

Son dos condiciones que deben cumplirse **a la vez**: un sistema de ecuaciones lineales.

**Predice:** si los dos frascos fueran al 50 %, ¿qué le pasaría al sistema?

```recorrido rectas
## Una condición, muchas opciones
La recta reúne todas las parejas que suman 500 mL. Falta decidir cuál da la concentración correcta.
## Dos condiciones, un punto
La segunda recta reúne las mezclas con 350 mL de alcohol puro. Se cruzan en un solo punto: **solución única**.
## Ninguna solución
Con dos frascos al 50 % las rectas son paralelas. Ninguna mezcla llega al 70 %: el sistema es **inconsistente**.
## Infinitas soluciones
Con dos frascos al 70 % las dos ecuaciones dicen lo mismo. Cualquier reparto de 500 mL sirve.
## Hazlo tú
Cambia la concentración del segundo frasco. ¿Cuándo el cruce exige un volumen negativo? El álgebra lo permite, el laboratorio no.
```

:::note Un detalle del laboratorio
Al mezclar etanol y agua el volumen final es un poco menor que la suma. Este modelo lo desprecia. En la práctica se completa a volumen.
:::

## De ecuaciones a matrices

Todo sistema lineal se escribe como $A\mathbf{x} = \mathbf{b}$. Para resolverlo basta con los números, reunidos en la **matriz aumentada** $[A\mid\mathbf{b}]$.

### Un problema con tres incógnitas

Se dispone de tres premezclas en polvo. Se quieren preparar 10 kg con 4.5 % de principio activo y 1.8 % de lubricante.

| | Premezcla 1 | Premezcla 2 | Premezcla 3 |
| --- | --- | --- | --- |
| Activo (%) | 2 | 5 | 10 |
| Lubricante (%) | 1 | 3 | 2 |

Con $x$, $y$, $z$ en kilogramos:

$$
\begin{aligned}
x + y + z &= 10\\
2x + 5y + 10z &= 45\\
x + 3y + 2z &= 18
\end{aligned}
\qquad\Longrightarrow\qquad
\left[\begin{array}{ccc|c}1&1&1&10\\2&5&10&45\\1&3&2&18\end{array}\right]
$$

El 45 sale de $4.5\cdot10$ y el 18 de $1.8\cdot10$.

## El método de Gauss-Jordan

Hay tres **operaciones por filas** que cambian la matriz sin cambiar la solución:

1. Intercambiar dos filas: $F_i \leftrightarrow F_j$.
2. Multiplicar una fila por un número distinto de cero: $F_i \to c\,F_i$.
3. Sumar a una fila un múltiplo de otra: $F_i \to F_i + c\,F_j$.

**Por qué funcionan:** cada una se puede deshacer con otra del mismo tipo. Por eso ninguna solución se pierde ni aparece.

El objetivo es llegar a la **forma escalonada reducida**:

- El primer número no nulo de cada fila, llamado **pivote**, es 1.
- Cada pivote está más a la derecha que el de la fila anterior.
- En la columna de un pivote, todo lo demás es 0.
- Las filas de ceros van al final.

```recorrido gauss
## La matriz aumentada
Cada fila es una ecuación. La última columna, tras la línea, son los totales. El primer pivote ya es 1.
## Ceros en la primera columna
$F_2 \to F_2 - 2F_1$ y $F_3 \to F_3 - F_1$. La incógnita $x$ queda solo en la primera ecuación.
## Un 1 sin fracciones
$F_2 \to F_2 - F_3$ produce el segundo pivote.

> Dividir la fila entre 3 también sirve, pero aparecen fracciones.
## Ceros en la segunda columna
$F_1 \to F_1 - F_2$ y $F_3 \to F_3 - 2F_2$. Hay que limpiar **arriba y abajo** del pivote.
## El tercer pivote
$F_3 \to -\frac{1}{13}F_3$. Ya se lee que $z = 2$.
## La solución a la vista
$F_1 \to F_1 + 6F_3$ y $F_2 \to F_2 - 7F_3$. Queda $x = 5$, $y = 3$, $z = 2$ kg.
```

**Comprueba siempre** en las ecuaciones originales: $5+3+2 = 10$, $\;10+15+20 = 45$, $\;5+9+4 = 18$.

### El método en R

Esta función repite lo que haces a mano y muestra cada pivote. En cada columna elige el número de mayor valor absoluto, lo que reduce los errores de redondeo. Por eso sus pasos intermedios difieren de los tuyos, pero el final es el mismo.

```r
gauss_jordan <- function(M, mostrar = FALSE) {
  fila <- 1
  for (col in seq_len(ncol(M))) {
    if (fila > nrow(M)) break
    p <- which.max(abs(M[fila:nrow(M), col])) + fila - 1
    if (abs(M[p, col]) < 1e-10) next                 # no hay pivote en esta columna
    M[c(fila, p), ] <- M[c(p, fila), ]               # intercambia
    M[fila, ] <- M[fila, ] / M[fila, col]            # hace el pivote igual a 1
    for (i in setdiff(seq_len(nrow(M)), fila))       # limpia arriba y abajo
      M[i, ] <- M[i, ] - M[i, col] * M[fila, ]
    if (mostrar) { cat("Pivote en la columna", col, "\n"); print(round(M, 3)) }
    fila <- fila + 1
  }
  round(M, 10)
}

A <- matrix(c(1, 1, 1,
              2, 5, 10,
              1, 3, 2), nrow = 3, byrow = TRUE)
b <- c(10, 45, 18)

gauss_jordan(cbind(A, b), mostrar = TRUE)
```

`solve(A, b)` resuelve sistemas cuadrados con solución única. Úsala para contrastar:

```r
x <- solve(A, b)
x
A %*% x        # debe devolver b
```

## ¿Una, ninguna o infinitas?

La forma reducida responde sola. Sea $n$ el número de incógnitas:

| Lo que ves en la forma reducida | Conclusión |
| --- | --- |
| Una fila $[\,0\;\;0\;\cdots\;0\mid 1\,]$ | **Sin solución:** dice que $0 = 1$ |
| $n$ pivotes, sin filas contradictorias | **Solución única** |
| Menos de $n$ pivotes, sin filas contradictorias | **Infinitas soluciones** |

El número de pivotes de $A$ es su **rango**. En una matriz cuadrada, la solución es única para todo $\mathbf{b}$ exactamente cuando $\det A \neq 0$.

### Ejemplo. Infinitas soluciones

$$
\left[\begin{array}{ccc|c}1&2&-1&4\\2&4&1&11\end{array}\right]
\;\longrightarrow\;
\left[\begin{array}{ccc|c}1&2&0&5\\0&0&1&1\end{array}\right]
$$

Las columnas 1 y 3 tienen pivote. La columna 2 no, así que $y$ es una **variable libre**. Con $y = t$:

$$
(x, y, z) = (5 - 2t,\; t,\; 1), \qquad t\in\mathbb{R}.
$$

```r
infinitas <- rbind(c(1, 2, -1, 4), c(2, 4, 1, 11))
gauss_jordan(infinitas)

sin_solucion <- rbind(c(0.5, 0.5, 350), c(1, 1, 500))   # dos frascos al 50 %
gauss_jordan(sin_solucion)
```

**Interpreta:** ¿en cuál de las dos salidas aparece la fila imposible? ¿Qué dice sobre los frascos?

## La inversa por Gauss-Jordan

Hallar $A^{-1}$ es resolver $AX = I$. Se reduce $[A\mid I]$ y, cuando a la izquierda queda la identidad, a la derecha está la inversa:

$$
\left[\begin{array}{cc|cc}1&2&1&0\\3&7&0&1\end{array}\right]
\;\xrightarrow{F_2-3F_1}\;
\left[\begin{array}{cc|cc}1&2&1&0\\0&1&-3&1\end{array}\right]
\;\xrightarrow{F_1-2F_2}\;
\left[\begin{array}{cc|cc}1&0&7&-2\\0&1&-3&1\end{array}\right]
$$

```r
B <- matrix(c(1, 2, 3, 7), 2, byrow = TRUE)
gauss_jordan(cbind(B, diag(2)))
solve(B)
```

Si a la izquierda aparece una fila de ceros, la matriz no tiene inversa.

:::warning Errores frecuentes
- **Operar solo la parte izquierda.** La operación incluye la columna de $\mathbf{b}$.
- **Limpiar solo debajo del pivote.** Eso es Gauss; Gauss-Jordan también limpia arriba.
- **Multiplicar una fila por cero.** Borra una ecuación.
- **Usar en el mismo paso una fila que acabas de cambiar.** Escribe la matriz después de cada operación.
- **Concluir «infinitas» al ver una fila de ceros.** Cuenta los pivotes: puede sobrar una ecuación y haber solución única.
:::

## Practica

### Base

**1.** Resuelve con Gauss-Jordan: $2x + y = 7$, $\;x - y = 2$. Escribe $(x, y)$.

```r
respuesta <- c(NA, NA)
comprobar("2.4-a", respuesta)
```

**2.** Resuelve: $x+y+z = 6$, $\;2x-y+z = 3$, $\;x+2y-z = 2$.

```r
respuesta <- c(NA, NA, NA)
comprobar("2.4-b", respuesta)
```

<details>
<summary>Pista</summary>

Comienza con $F_2 \to F_2 - 2F_1$ y $F_3 \to F_3 - F_1$. Luego intercambia las filas 2 y 3: el pivote ya será 1.

</details>

### Ampliación

**3.** ¿Qué valor de $a$ deja **sin solución** al sistema $x + 2y = 3$, $\;2x + ay = 7$?

```r
respuesta <- NA
comprobar("2.4-c", respuesta)
```

**4.** ¿Cuántos mililitros del frasco al 95 % y del frasco al 50 % necesitas para los 500 mL al 70 %? Escríbelos en ese orden.

```r
respuesta <- c(NA, NA)
comprobar("2.4-d", respuesta)
```

### Reto

**5.** En el problema de las premezclas, cambia el activo deseado de 4.5 % a 9 % y vuelve a resolver. Interpreta el resultado. Después averigua, con R, entre qué porcentajes de activo la receta es posible si se mantienen los 10 kg y el 1.8 % de lubricante.

<details>
<summary>Pista</summary>

Resuelve el sistema para varios valores de activo y revisa en cuáles las tres cantidades son mayores o iguales a cero.

</details>

## Para cerrar

Un compañero obtiene la fila $[\,0\;\;0\;\;0\mid 0\,]$ y otro la fila $[\,0\;\;0\;\;0\mid 5\,]$. ¿Qué le dirías a cada uno?
