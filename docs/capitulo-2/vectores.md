---
title: "2.1 Vectores y propiedades"
sidebar_label: "2.1 Vectores y propiedades"
description: Suma, producto por escalar, norma, producto punto, ángulo y producto cruz, con R.
---

Una tableta contiene 325 mg de principio activo, 50 mg de excipiente y 5 mg de lubricante. Otra contiene 500, 80 y 10 mg. Cada tableta es una **lista ordenada de cantidades**:

$$
\mathbf{u} = (325,\; 50,\; 5), \qquad \mathbf{v} = (500,\; 80,\; 10).
$$

Dos tabletas del primer tipo y una del segundo contienen $2\mathbf{u} + \mathbf{v} = (1150,\; 180,\; 20)$ mg. Acabas de operar con vectores.

**Predice:** en el plano, $\mathbf{u}$ mide 4 y $\mathbf{v}$ mide 3. ¿La suma $\mathbf{u}+\mathbf{v}$ siempre mide 7?

```recorrido vectores
## Un vector es una flecha
$\mathbf{u} = (4, 0)$ y $\mathbf{v} = (1.5, 2.6)$ parten del origen. Las componentes dicen cuánto avanzar en cada eje.

Su **norma** es el largo de la flecha.
## Multiplicar por un número
$1.4\,\mathbf{u}$ apunta igual que $\mathbf{u}$ y es más largo. Con un número negativo, la flecha se invierte.
## Sumar
Lleva $\mathbf{v}$ al final de $\mathbf{u}$: la suma une el origen con el punto de llegada. Si empiezas por $\mathbf{v}$, llegas al mismo lugar.

> Por eso $\mathbf{u}+\mathbf{v} = \mathbf{v}+\mathbf{u}$.
## Hazlo tú
Gira $\mathbf{v}$. Observa la norma de la suma y el signo de $\mathbf{u}\cdot\mathbf{v}$. ¿Con qué ángulo el producto punto es cero?
```

## Definición y operaciones

Un vector de $\mathbb{R}^n$ es una lista ordenada de $n$ números, $\mathbf{u} = (u_1, u_2, \dots, u_n)$. Dos vectores se pueden sumar solo si tienen **el mismo número de componentes**:

$$
\mathbf{u}+\mathbf{v} = (u_1+v_1,\; \dots,\; u_n+v_n), \qquad
c\,\mathbf{u} = (c\,u_1,\; \dots,\; c\,u_n).
$$

Una expresión como $c_1\mathbf{u} + c_2\mathbf{v}$ es una **combinación lineal**. Es la idea central del capítulo: mezclar es combinar linealmente.

### Propiedades

Para vectores $\mathbf{u}, \mathbf{v}, \mathbf{w}$ de $\mathbb{R}^n$ y números $c, d$:

| Propiedad | Expresión |
| --- | --- |
| Conmutativa | $\mathbf{u}+\mathbf{v} = \mathbf{v}+\mathbf{u}$ |
| Asociativa | $(\mathbf{u}+\mathbf{v})+\mathbf{w} = \mathbf{u}+(\mathbf{v}+\mathbf{w})$ |
| Neutro | $\mathbf{u}+\mathbf{0} = \mathbf{u}$ |
| Opuesto | $\mathbf{u}+(-\mathbf{u}) = \mathbf{0}$ |
| Distributivas | $c(\mathbf{u}+\mathbf{v}) = c\mathbf{u}+c\mathbf{v}$, $\;(c+d)\mathbf{u} = c\mathbf{u}+d\mathbf{u}$ |
| Asociativa con números | $c(d\mathbf{u}) = (cd)\mathbf{u}$ |

**Por qué se cumplen:** cada componente es un número real, y los números reales ya cumplen esas reglas. Por ejemplo, la componente $i$ de $c(\mathbf{u}+\mathbf{v})$ es $c(u_i+v_i) = cu_i + cv_i$, que es la componente $i$ de $c\mathbf{u}+c\mathbf{v}$.

```r
u <- c(activo = 325, excipiente = 50, lubricante = 5)   # mg
v <- c(500, 80, 10)

2 * u + v          # combinación lineal
all(3 * (u + v) == 3 * u + 3 * v)
```

:::caution R no siempre te avisa
Si sumas vectores de distinta longitud, R **repite** el más corto en lugar de detenerse. `c(1, 2, 3, 4) + c(10, 20)` da `11 22 13 24`. En matemáticas esa suma no existe.
:::

## Norma y distancia

La **norma** es el largo del vector. Sale del teorema de Pitágoras:

$$
\lVert\mathbf{u}\rVert = \sqrt{u_1^2 + u_2^2 + \cdots + u_n^2}.
$$

Por ejemplo, $\lVert(3,4)\rVert = \sqrt{9+16} = 5$. La **distancia** entre dos vectores es la norma de su diferencia, $\lVert\mathbf{u}-\mathbf{v}\rVert$.

Al dividir un vector no nulo entre su norma se obtiene un **vector unitario**: conserva la dirección y mide 1.

- $\lVert c\,\mathbf{u}\rVert = \lvert c\rvert\,\lVert\mathbf{u}\rVert$
- $\lVert\mathbf{u}+\mathbf{v}\rVert \le \lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert$ (**desigualdad triangular**)

La segunda responde la predicción: la suma mide 7 solo si los dos vectores apuntan en la misma dirección.

## Producto punto

El producto punto multiplica componente a componente y suma. El resultado es **un número**, no un vector:

$$
\mathbf{u}\cdot\mathbf{v} = u_1v_1 + u_2v_2 + \cdots + u_nv_n.
$$

Cumple $\mathbf{u}\cdot\mathbf{v} = \mathbf{v}\cdot\mathbf{u}$, $\;\mathbf{u}\cdot(\mathbf{v}+\mathbf{w}) = \mathbf{u}\cdot\mathbf{v}+\mathbf{u}\cdot\mathbf{w}$ y $\;\mathbf{u}\cdot\mathbf{u} = \lVert\mathbf{u}\rVert^2$.

Su valor geométrico está en el ángulo $\theta$ entre los vectores:

$$
\boxed{\;\cos\theta = \frac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert}\;}
$$

| Signo de $\mathbf{u}\cdot\mathbf{v}$ | Ángulo |
| --- | --- |
| Positivo | Agudo |
| Cero | Recto: los vectores son **ortogonales** |
| Negativo | Obtuso |

### De dónde sale la fórmula

El triángulo de lados $\mathbf{u}$, $\mathbf{v}$ y $\mathbf{u}-\mathbf{v}$ cumple la ley de cosenos:

$$
\lVert\mathbf{u}-\mathbf{v}\rVert^2 = \lVert\mathbf{u}\rVert^2 + \lVert\mathbf{v}\rVert^2 - 2\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta.
$$

Al desarrollar el lado izquierdo con las propiedades del producto punto queda $\lVert\mathbf{u}\rVert^2 - 2\,\mathbf{u}\cdot\mathbf{v} + \lVert\mathbf{v}\rVert^2$. Se cancelan los cuadrados y resulta la fórmula.

### Ejemplo 1. Ángulo entre dos vectores

Con $\mathbf{u} = (4,0)$ y $\mathbf{v} = (3,3)$:

$$
\cos\theta = \frac{4\cdot3 + 0\cdot3}{4\cdot\sqrt{18}} = \frac{12}{12\sqrt2} = \frac{1}{\sqrt2}
\;\Longrightarrow\; \theta = 45^\circ.
$$

### Ejemplo 2. Reconocer vectores ortogonales

$(2,1,-1)\cdot(1,-1,1) = 2 - 1 - 1 = 0$. Son ortogonales, aunque en tres dimensiones no sea fácil verlo.

```r
norma  <- function(x) sqrt(sum(x^2))
punto  <- function(x, y) sum(x * y)
angulo <- function(x, y) acos(punto(x, y) / (norma(x) * norma(y))) * 180 / pi

norma(c(3, 4))
angulo(c(4, 0), c(3, 3))
punto(c(2, 1, -1), c(1, -1, 1))
```

En R, `x * y` multiplica componente a componente y devuelve un vector. **No es el producto punto**: falta sumar. También puedes usar `x %*% y`, que devuelve el resultado como una matriz de $1\times1$.

```r
# La suma como regla del paralelogramo
u <- c(4, 1); v <- c(1, 3); s <- u + v

par_libro()
plot(NA, xlim = c(0, 6), ylim = c(0, 5), asp = 1, xlab = "x", ylab = "y",
     main = "Suma de dos vectores")
arrows(0, 0, u[1], u[2], lwd = 3, col = "#0f6b5c", length = 0.12)
arrows(0, 0, v[1], v[2], lwd = 3, col = "#b4570b", length = 0.12)
arrows(0, 0, s[1], s[2], lwd = 3, col = "#4b5fa8", length = 0.12)
segments(c(u[1], v[1]), c(u[2], v[2]), s[1], s[2], lty = 3)
text(rbind(u, v, s), labels = c("u", "v", "u + v"), pos = 4)
```

## Producto cruz

Solo existe en $\mathbb{R}^3$. A diferencia del producto punto, da un **vector**, ortogonal a los dos originales:

$$
\mathbf{u}\times\mathbf{v} = (u_2v_3 - u_3v_2,\;\; u_3v_1 - u_1v_3,\;\; u_1v_2 - u_2v_1).
$$

Su norma es el área del paralelogramo que forman. Cambiar el orden invierte el signo: $\mathbf{u}\times\mathbf{v} = -\,\mathbf{v}\times\mathbf{u}$.

```r
cruz <- function(u, v) c(u[2] * v[3] - u[3] * v[2],
                         u[3] * v[1] - u[1] * v[3],
                         u[1] * v[2] - u[2] * v[1])
u <- c(1, 2, 0); v <- c(3, 1, 0)
n <- cruz(u, v)

n
c(area = sqrt(sum(n^2)), n_por_u = sum(n * u), n_por_v = sum(n * v))
```

:::warning Errores frecuentes
- **Escribir el producto punto como un vector.** Si tu respuesta tiene varias componentes, falta sumar.
- **Sumar las normas.** En general $\lVert\mathbf{u}+\mathbf{v}\rVert \ne \lVert\mathbf{u}\rVert+\lVert\mathbf{v}\rVert$.
- **Olvidar los grados.** En R, `acos()` responde en radianes.
- **Dividir vectores.** R calcula `u / v` componente a componente, pero esa división no es una operación del álgebra de vectores.
:::

## Practica

### Base

**1.** Con $\mathbf{u} = (2,-1,4)$ y $\mathbf{v} = (1,5,-2)$, calcula $3\mathbf{u}-\mathbf{v}$.

```r
respuesta <- c(NA, NA, NA)
comprobar("2.1-a", respuesta)
```

**2.** Calcula la norma de $(2,-3,6)$.

```r
respuesta <- NA
comprobar("2.1-b", respuesta)
```

### Ampliación

**3.** ¿Qué valor de $k$ hace que $(k, 2, -1)$ y $(3, -4, 1)$ sean ortogonales?

```r
respuesta <- NA
comprobar("2.1-c", respuesta)
```

<details>
<summary>Pista</summary>

Iguala a cero el producto punto: $3k - 8 - 1 = 0$.

</details>

**4.** Halla, en grados, el ángulo entre $(1,1,0)$ y $(0,1,1)$.

```r
respuesta <- NA
comprobar("2.1-d", respuesta)
```

### Reto

**5.** Demuestra que si $\mathbf{u}$ y $\mathbf{v}$ tienen la misma norma, entonces $\mathbf{u}+\mathbf{v}$ y $\mathbf{u}-\mathbf{v}$ son ortogonales. ¿Qué dice eso sobre las diagonales de un rombo?

<details>
<summary>Pista</summary>

Desarrolla $(\mathbf{u}+\mathbf{v})\cdot(\mathbf{u}-\mathbf{v})$ con las propiedades del producto punto.

</details>

## Para cerrar

Explica con tus palabras la diferencia entre `u * v`, `sum(u * v)` y `2 * u`. ¿Cuál devuelve un número?
