---
title: "2.3 Matrices y propiedades"
sidebar_label: "2.3 Matrices y propiedades"
description: Operaciones con matrices, producto, traspuesta, inversa y determinante, con R.
---

Un laboratorio fabrica dos tabletas. La tabla muestra los gramos de cada ingrediente **por cada mil tabletas**:

| | Tableta 250 | Tableta 500 |
| --- | --- | --- |
| Principio activo | 250 | 500 |
| Excipiente | 100 | 180 |
| Lubricante | 5 | 10 |

La semana 1 se producirán 2 mil de la primera y mil de la segunda. La semana 2, mil y 3 mil. ¿Cuánta materia prima hay que pedir? Hacerlo renglón por renglón funciona; el **producto de matrices** lo hace de una sola vez.

**Predice:** el resultado será una tabla. ¿Cuántas filas y cuántas columnas tendrá? ¿Qué significará cada una?

```recorrido producto
## Dos tablas compatibles
$G$ tiene los gramos de cada ingrediente. $Q$ tiene las tabletas de cada semana, en miles.

Se pueden multiplicar porque el número de **columnas** de la primera coincide con el de **filas** de la segunda.
## Una fila por una columna
La primera entrada usa la fila del activo y la columna de la semana 1: $250\cdot 2 + 500\cdot 1 = 1000$ g.

> Es un producto punto.
## La siguiente columna
Misma fila, semana 2: $250\cdot 1 + 500\cdot 3 = 1750$ g.
## Cambia la fila
Ahora el excipiente en la semana 1: $100\cdot 2 + 180\cdot 1 = 380$ g.
## El pedido completo
El resultado tiene los ingredientes en las filas y las semanas en las columnas. Las tabletas, que estaban en medio, desaparecen.
```

## Definición y primeras operaciones

Una matriz de $m\times n$ tiene $m$ filas y $n$ columnas. La entrada $a_{ij}$ está en la fila $i$ y la columna $j$.

- **Suma:** entrada a entrada, solo si las matrices tienen el mismo tamaño.
- **Producto por un número:** multiplica todas las entradas.
- **Traspuesta:** $A^T$ cambia filas por columnas.

```r
G <- matrix(c(250, 500,
              100, 180,
                5,  10), nrow = 3, byrow = TRUE,
            dimnames = list(c("activo", "excipiente", "lubricante"), c("T250", "T500")))
G
dim(G)       # filas y columnas
G[2, 1]      # fila 2, columna 1
G["activo", ]
t(G)
```

`byrow = TRUE` llena la matriz por filas, tal como la escribimos en papel. Sin esa opción, R llena **por columnas**.

## Producto de matrices

Si $A$ es de $m\times n$ y $B$ es de $n\times p$, entonces $AB$ es de $m\times p$ y

$$
(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj}.
$$

Es el producto punto de la fila $i$ de $A$ con la columna $j$ de $B$. Los números interiores deben coincidir y los exteriores dan el tamaño: $(m\times \mathbf{n})(\mathbf{n}\times p) \to m\times p$.

```r
G <- matrix(c(250, 500, 100, 180, 5, 10), nrow = 3, byrow = TRUE,
            dimnames = list(c("activo", "excipiente", "lubricante"), c("T250", "T500")))
Q <- matrix(c(2, 1,
              1, 3), nrow = 2, byrow = TRUE,
            dimnames = list(c("T250", "T500"), c("semana1", "semana2")))

G %*% Q                    # gramos de cada ingrediente por semana
rowSums(G %*% Q)           # total de las dos semanas
```

:::caution `*` no es el producto de matrices
En R, `A * B` multiplica entrada por entrada. El producto matricial se escribe `A %*% B`.
:::

### Una columna a la vez

Multiplicar $A$ por un vector $\mathbf{x}$ es hacer una **combinación lineal de las columnas** de $A$:

$$
\begin{pmatrix} 250 & 500\\ 100 & 180\\ 5 & 10\end{pmatrix}\begin{pmatrix}2\\1\end{pmatrix}
= 2\begin{pmatrix}250\\100\\5\end{pmatrix} + 1\begin{pmatrix}500\\180\\10\end{pmatrix}
= \begin{pmatrix}1000\\380\\20\end{pmatrix}.
$$

Esta lectura será la clave de la próxima sección.

### El orden importa

Con $A = \begin{pmatrix}1&2\\0&1\end{pmatrix}$ y $B = \begin{pmatrix}1&0\\3&1\end{pmatrix}$:

$$
AB = \begin{pmatrix}7&2\\3&1\end{pmatrix}, \qquad BA = \begin{pmatrix}1&2\\3&7\end{pmatrix}.
$$

En general $AB \neq BA$. A veces uno de los dos ni siquiera existe.

## Propiedades

Siempre que los tamaños sean compatibles:

| Se cumple | No se cumple en general |
| --- | --- |
| $A+B = B+A$ | $AB = BA$ |
| $(AB)C = A(BC)$ | Si $AB = 0$, entonces $A=0$ o $B=0$ |
| $A(B+C) = AB+AC$ | Si $AB = AC$, entonces $B=C$ |
| $(AB)^T = B^TA^T$ | $(AB)^T = A^TB^T$ |
| $AI = IA = A$ | |

$I$ es la **matriz identidad**: unos en la diagonal y ceros en el resto. Cumple el papel del número 1.

```r
A <- matrix(c(1, 2, 0, 1), 2, byrow = TRUE)
B <- matrix(c(1, 0, 3, 1), 2, byrow = TRUE)

A %*% B
B %*% A
all.equal(t(A %*% B), t(B) %*% t(A))

# Dos matrices no nulas cuyo producto es cero
matrix(c(1, 1, 1, 1), 2) %*% matrix(c(1, -1, -1, 1), 2)
```

## Determinante

El determinante es un número que se calcula solo para matrices **cuadradas**:

$$
\det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc.
$$

En una de $3\times3$ se desarrolla por la primera fila, con signos $+,-,+$:

$$
\det\begin{pmatrix}2&1&3\\0&4&1\\1&0&2\end{pmatrix}
= 2\,(8-0) - 1\,(0-1) + 3\,(0-4) = 16 + 1 - 12 = 5.
$$

Tres propiedades útiles:

- $\det(AB) = \det A\,\det B$.
- Si una fila es múltiplo de otra, el determinante es 0.
- **$A$ tiene inversa si y solo si $\det A \neq 0$.**

## Matriz inversa

La inversa de $A$, si existe, es la matriz que la deshace: $A^{-1}A = AA^{-1} = I$. En $2\times2$ hay fórmula:

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.
$$

### Ejemplo. Calcular y comprobar

$$
A = \begin{pmatrix}4&3\\2&2\end{pmatrix},\quad \det A = 2
\;\Longrightarrow\;
A^{-1} = \frac12\begin{pmatrix}2&-3\\-2&4\end{pmatrix} = \begin{pmatrix}1&-1.5\\-1&2\end{pmatrix}.
$$

La inversa de un producto se escribe **al revés**: $(AB)^{-1} = B^{-1}A^{-1}$. Basta multiplicar para comprobarlo:

$$
(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = I.
$$

```r
A <- matrix(c(4, 3, 2, 2), 2, byrow = TRUE)
det(A)
solve(A)               # la inversa
A %*% solve(A)         # debe dar la identidad

M <- matrix(c(2, 1, 3, 0, 4, 1, 1, 0, 2), 3, byrow = TRUE)
det(M)
```

```r
# Una fila es múltiplo de la otra: no hay inversa
S <- matrix(c(1, 2, 2, 4), 2, byrow = TRUE)
det(S)
tryCatch(solve(S), error = function(e) cat("R responde:", conditionMessage(e), "\n"))
```

**Interpreta:** si dos tabletas tuvieran exactamente la misma proporción de ingredientes, ¿podrías deducir cuántas se hicieron de cada una a partir de la materia prima usada?

:::warning Errores frecuentes
- **Multiplicar entrada por entrada.** El producto es fila por columna.
- **Cambiar el orden** al trasponer o invertir un producto.
- **Olvidar el signo menos** del segundo término al desarrollar un determinante de $3\times3$.
- **Escribir $A/B$.** No existe la división de matrices: se multiplica por la inversa, y hay que decir de qué lado.
:::

## Practica

### Base

**1.** Calcula $\det\begin{pmatrix}5&3\\2&4\end{pmatrix}$.

```r
respuesta <- NA
comprobar("2.3-a", respuesta)
```

**2.** Calcula a mano $\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix}$.

```r
respuesta <- c(NA, NA)
comprobar("2.3-b", respuesta)
```

### Ampliación

**3.** ¿Para qué valor de $k$ la matriz $\begin{pmatrix}k&6\\2&4\end{pmatrix}$ **no** tiene inversa?

```r
respuesta <- NA
comprobar("2.3-c", respuesta)
```

**4.** Agrega a la matriz `G` una fila con el costo de empaque: 12 y 15 por cada mil tabletas. Usa `rbind()` y calcula el gasto de empaque de cada semana.

<details>
<summary>Verifica</summary>

39 en la semana 1 y 57 en la semana 2.

</details>

### Reto

**5.** Encuentra dos matrices de $2\times2$, distintas de la identidad y de la matriz cero, que sí cumplan $AB = BA$. ¿Qué tienen en común? Prueba primero con matrices diagonales.

## Para cerrar

Antes de multiplicar dos tablas de tu carrera, ¿qué revisas para saber si el producto tiene sentido, además de los tamaños? Piensa en las unidades de `G` y de `Q`.
