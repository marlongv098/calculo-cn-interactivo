---
title: "3.4.2 Aplicaciones de extremos relativos"
sidebar_label: "3.4.2 Aplicaciones de extremos relativos"
description: Calibración, formulación de tabletas, diseño de empaques, ubicación de una bodega y ajuste de un modelo farmacocinético.
---

En estos problemas nadie te entrega la función. Hay que construirla, y ese suele ser el paso difícil.

1. **Nombra las variables** que puedes elegir, con sus unidades.
2. **Escribe la función objetivo**: qué se maximiza o se minimiza.
3. **Usa los datos fijos**, como un volumen, para dejar solo variables libres.
4. **Halla el punto crítico y clasifícalo.**
5. **Interpreta:** ¿el resultado se puede llevar a la práctica?

## 1. La recta de calibración

Para medir una concentración se preparan patrones conocidos $x_i$ y se leen sus absorbancias $y_i$. ¿Cuál es la mejor recta $y = mx+b$ para esos puntos?

**Predice:** ¿la mejor recta tiene que pasar por alguno de los puntos medidos?

```recorrido calibracion
## Los datos
Cinco patrones. Los puntos casi forman una recta, pero ninguna pasa por todos.
## Una recta cualquiera
Las líneas verticales son los **errores**: lo que le falta o le sobra a la recta en cada patrón.
## La mejor recta
Es la que hace mínima la suma de los errores al cuadrado, $E$.
## Hazlo tú
Cambia la pendiente. $E$ crece hacia ambos lados del mínimo.
```

Los datos $x_i$ y $y_i$ están fijos. Lo que se elige es $m$ y $b$, así que la función objetivo es

$$
E(m,b) = \sum_{i=1}^n (y_i - mx_i - b)^2.
$$

Al igualar a cero las parciales, $E_m = -2\sum x_i(y_i - mx_i - b)$ y $E_b = -2\sum(y_i - mx_i - b)$, resulta un sistema lineal:

$$
\begin{pmatrix}\sum x_i^2 & \sum x_i\\ \sum x_i & n\end{pmatrix}
\begin{pmatrix}m\\b\end{pmatrix} =
\begin{pmatrix}\sum x_iy_i\\ \sum y_i\end{pmatrix}.
$$

**Es un mínimo:** $E_{mm} = 2\sum x_i^2 > 0$ y

$$
\Delta = 4\left(n\sum x_i^2 - \Big(\sum x_i\Big)^2\right) = 4n\sum(x_i-\bar x)^2,
$$

que es positivo siempre que haya al menos dos concentraciones distintas.

```r
x <- c(2, 4, 6, 8, 10)                         # mg/L
y <- c(0.11, 0.19, 0.32, 0.40, 0.51)           # absorbancia

N <- matrix(c(sum(x^2), sum(x), sum(x), length(x)), 2)
recta <- setNames(solve(N, c(sum(x * y), sum(y))), c("m", "b"))
recta
coef(lm(y ~ x))                                # la función de R llega a lo mismo

unname((0.36 - recta["b"]) / recta["m"])       # muestra con absorbancia 0.36, en mg/L
```

**Interpreta:** ¿por qué se elevan al cuadrado los errores en lugar de solo sumarlos? ¿Usarías esta recta para una absorbancia de 1.2?

## 2. Una tableta que se desintegra más rápido

Se quiere el menor tiempo de desintegración. Se controlan el porcentaje de desintegrante $q$ y la fuerza de compresión $F$, en kN. Se fabrican nueve lotes de prueba con las variables codificadas

$$
u = \frac{q - 4}{2}, \qquad v = \frac{F - 10}{4}.
$$

Con los tiempos medidos, R ajusta un modelo de segundo grado. Es el mismo principio de la recta de calibración, con más coeficientes. Luego se busca su punto crítico.

```r
lotes <- expand.grid(u = c(-1, 0, 1), v = c(-1, 0, 1))
lotes$tiempo <- c(7.5, 4.1, 4.0,  6.6, 4.1, 4.3,  8.0, 5.9, 6.5)    # minutos

modelo <- lm(tiempo ~ u + v + I(u^2) + I(v^2) + I(u * v), data = lotes)
k <- setNames(coef(modelo), c("c0", "u", "v", "uu", "vv", "uv"))
round(k, 3)

H <- matrix(c(2 * k["uu"], k["uv"], k["uv"], 2 * k["vv"]), 2)       # hessiana
p <- solve(H, -k[c("u", "v")])
c(Delta = det(H), f_uu = H[1, 1])
c(desintegrante = 4 + 2 * p[1], fuerza = 10 + 4 * p[2],
  tiempo = unname(k["c0"] + sum(k[c("u", "v")] * p) / 2))
```

Como $\Delta>0$ y $f_{uu}>0$, es un mínimo. Además está dentro del rango ensayado.

```r
s <- seq(-1, 1, length.out = 50)
z <- outer(s, s, function(u, v) predict(modelo, data.frame(u = u, v = v)))
par_libro()
contour(4 + 2 * s, 10 + 4 * s, z, lwd = 2, col = "#0f6b5c", xlab = "Desintegrante (%)",
        ylab = "Fuerza de compresión (kN)", main = "Tiempo de desintegración (min)")
points(4 + 2 * lotes$u, 10 + 4 * lotes$v, pch = 21, bg = "white")
points(4 + 2 * p[1], 10 + 4 * p[2], pch = 19, cex = 1.6, col = "#b4570b")
```

**Interpreta:** los círculos son los lotes fabricados. Ninguno coincide con el óptimo. ¿Qué harías antes de cambiar la fórmula de producción?

## 3. Una caja con la base reforzada

Una caja cerrada debe contener 3000 cm³. El cartón de la base y de la tapa cuesta 3 pesos por cm², y el de los lados, 1 peso por cm². Con base $x\times y$ y altura $z$:

$$
C = 3(2xy) + (2xz + 2yz), \qquad z = \frac{3000}{xy}.
$$

Al sustituir $z$ quedan dos variables libres:

$$
C(x,y) = 6xy + \frac{6000}{y} + \frac{6000}{x}.
$$

De $C_x = 6y - \dfrac{6000}{x^2} = 0$ y $C_y = 6x - \dfrac{6000}{y^2} = 0$ sale $x^2y = xy^2 = 1000$. Entonces $x = y = 10$ y $z = 30$.

En ese punto $C_{xx} = C_{yy} = 12$ y $C_{xy} = 6$, de modo que $\Delta = 144 - 36 = 108>0$: es un **mínimo**, con un costo de 1800 pesos.

```r
costo <- function(p, base = 3, lado = 1, V = 3000)
  2 * base * p[1] * p[2] + 2 * lado * V * (1 / p[1] + 1 / p[2])

optimo <- optim(c(5, 20), costo)
c(largo = optimo$par[1], ancho = optimo$par[2], alto = 3000 / prod(optimo$par), costo = optimo$value)

# Con el mismo precio en todas las caras
igual <- optim(c(5, 20), costo, base = 1)$par
c(largo = igual[1], ancho = igual[2], alto = 3000 / prod(igual))
```

**Interpreta:** al encarecer la base, la caja se vuelve alta y angosta. ¿Qué forma tiene cuando todas las caras cuestan lo mismo?

## 4. Dónde ubicar una bodega

Una bodega abastecerá a tres hospitales. Las posiciones están en km y cada hospital recibe varios envíos por semana:

| Hospital | Posición | Envíos |
| --- | --- | --- |
| A | $(0, 0)$ | 2 |
| B | $(6, 0)$ | 1 |
| C | $(3, 9)$ | 3 |

Se minimiza la suma de las distancias **al cuadrado**, multiplicada por los envíos:

$$
f(x,y) = \sum_i w_i\left[(x-a_i)^2 + (y-b_i)^2\right].
$$

Al derivar, $2\sum w_i(x - a_i) = 0$, y lo mismo con $y$. El óptimo es el **promedio ponderado** de las posiciones:

$$
x = \frac{\sum w_ia_i}{\sum w_i} = \frac{0+6+9}{6} = 2.5, \qquad
y = \frac{\sum w_ib_i}{\sum w_i} = \frac{27}{6} = 4.5.
$$

Es un mínimo porque $f_{xx} = f_{yy} = 2\sum w_i>0$ y $f_{xy} = 0$.

```r
a <- c(0, 6, 3); b <- c(0, 0, 9); w <- c(2, 1, 3)

c(x = weighted.mean(a, w), y = weighted.mean(b, w))

# Si importa la distancia recorrida, sin elevar al cuadrado, no hay fórmula sencilla
recorrido <- function(p) sum(w * sqrt((p[1] - a)^2 + (p[2] - b)^2))
bodega <- optim(c(2.5, 4.5), recorrido)$par
round(bodega, 1)
c(promedio = recorrido(c(2.5, 4.5)), optimo = recorrido(bodega))
```

Con la distancia sin elevar al cuadrado, la bodega queda **en el hospital C**. Allí la función tiene un pico y no existe el gradiente. Por eso la definición de punto crítico incluye los puntos sin derivada.

**Interpreta:** las dos respuestas difieren mucho. ¿Cuál de las dos funciones describe mejor el gasto en combustible? Elegir la función objetivo es una decisión, no un cálculo.

## 5. Estimar las constantes de un fármaco

Tras una inyección rápida, la concentración sigue $C(t) = C_0e^{-kt}$, como en [1.2](../../capitulo-1/edo-primer-orden.md). A partir de seis muestras de sangre se quieren estimar $C_0$ y $k$. La función objetivo vuelve a ser una suma de cuadrados:

$$
E(C_0, k) = \sum_i\left(C_i - C_0e^{-kt_i}\right)^2.
$$

Esta vez las ecuaciones $E_{C_0} = 0$ y $E_k = 0$ **no son lineales**. Se resuelven numéricamente:

```r
t <- c(1, 2, 4, 6, 8, 12)                      # h
C <- c(8.1, 6.8, 4.4, 3.1, 2.0, 0.9)           # mg/L

E <- function(p) sum((C - p[1] * exp(-p[2] * t))^2)
ajuste <- optim(c(8, 0.1), E)$par
c(C0 = ajuste[1], k = ajuste[2], vida_media = log(2) / ajuste[2], error = E(ajuste))

par_libro()
plot(t, C, pch = 19, cex = 1.3, col = "#b4570b", xlim = c(0, 14), ylim = c(0, 11),
     xlab = "Tiempo (h)", ylab = "Concentración (mg/L)", main = "Modelo ajustado a los datos")
curve(ajuste[1] * exp(-ajuste[2] * x), 0, 14, add = TRUE, lwd = 3, col = "#0f6b5c")
```

Un método numérico entrega **un** punto. Para confirmar que es un mínimo, comprueba el gradiente y $\Delta$:

```r
H <- optimHess(ajuste, E)                      # hessiana numérica
c(Delta = det(H), f_11 = H[1, 1])
```

**Interpreta:** ¿cómo cambiaría el ajuste si la muestra de las 12 horas se hubiera contaminado? Cambia `0.9` por `3` y vuelve a ejecutar.

:::warning Errores frecuentes
- **Derivar respecto a los datos.** En la calibración, las variables son $m$ y $b$, no $x$ y $y$.
- **Dejar una variable de más.** Si el volumen está fijo, una dimensión depende de las otras dos.
- **Olvidar deshacer la codificación.** El laboratorio necesita porcentaje y kN, no $u$ y $v$.
- **Aceptar el resultado de `optim()` sin revisarlo.** Prueba otro punto inicial y mira la gráfica.
:::

## Practica

### Base

**1.** Un laboratorio móvil atenderá clínicas ubicadas en $(0,0)$, $(4,0)$ y $(2,6)$, con la misma demanda. ¿Qué punto minimiza la suma de las distancias al cuadrado?

```r
respuesta <- c(NA, NA)
comprobar("3.4.2-a", respuesta)
```

**2.** Halla la recta de mínimos cuadrados para los puntos $(1,2)$, $(2,3)$ y $(3,5)$. Escribe $m$ y luego $b$.

```r
respuesta <- c(NA, NA)
comprobar("3.4.2-b", respuesta)
```

### Ampliación

**3.** Un producto se vende en jarabe y en tabletas. Con $x$ y $y$ cientos de unidades, la ganancia es $G = 50x + 40y - x^2 - y^2 - xy$, en miles de pesos. ¿Cuánto conviene producir y cuál es la ganancia? Escribe $x$, $y$ y $G$.

```r
respuesta <- c(NA, NA, NA)
comprobar("3.4.2-c", respuesta)
```

<details>
<summary>Pista</summary>

El gradiente se anula cuando $2x + y = 50$ y $x + 2y = 40$.

</details>

**4.** Repite el problema de la caja si la base y la tapa cuestan $p$ veces lo que cuestan los lados. Demuestra que la altura es $p$ veces el lado de la base.

### Reto

**5.** El ajuste de $C_0e^{-kt}$ también se puede hacer con una recta: $\ln C = \ln C_0 - kt$. Hazlo con `lm(log(C) ~ t)` y compara las dos estimaciones. ¿Qué mediciones pesan más en cada método?

## Para cerrar

De los cinco problemas, ¿en cuáles el óptimo salió de un sistema lineal? ¿Qué tienen en común sus funciones objetivo?
