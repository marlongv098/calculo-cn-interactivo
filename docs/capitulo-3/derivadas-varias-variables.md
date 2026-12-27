---
title: "3.2 Derivadas de funciones de varias variables"
sidebar_label: "3.2 Derivadas"
description: Derivadas parciales, plano tangente, regla de la cadena, gradiente y derivada direccional, con R.
---

La concentración de un fármaco es $C(D,t) = \dfrac{D}{50}\,e^{-0.2t}$, en mg/L. Preguntar «¿qué tan rápido cambia?» ya no basta. ¿Cambia **respecto a qué**? ¿A la dosis o al tiempo?

**Predice:** si se duplica la dosis, ¿la concentración disminuye por hora lo mismo, el doble o la mitad?

```recorrido parciales
## La superficie
$f(x,y) = 4 - \frac{x^2}{2} - \frac{y^2}{4}$. Estamos en el punto donde $x = 1$, $y = 1$.
## Solo cambia x
Fija $y = 1$ y corta la superficie. Queda una curva, y la pendiente de su tangente es $f_x(1,1) = -1$.
## Solo cambia y
Ahora fija $x = 1$. La pendiente en esa otra dirección es $f_y(1,1) = -0.5$.
## El plano tangente
Las dos rectas tangentes determinan un plano. Cerca del punto, el plano y la superficie casi coinciden.
## Hazlo tú
Mueve el punto a lo largo de $y = 1$. ¿Dónde vale cero $f_x$? ¿Qué cambia de signo allí?
```

## Derivadas parciales

$$
f_x(a,b) = \frac{\partial f}{\partial x}(a,b) = \lim_{h\to0}\frac{f(a+h,\,b) - f(a,\,b)}{h},
\qquad
f_y(a,b) = \lim_{h\to0}\frac{f(a,\,b+h) - f(a,\,b)}{h}.
$$

**Para calcular $f_x$, trata $y$ como si fuera una constante** y usa las reglas de siempre.

### Ejemplo 1. Un polinomio

Para $f(x,y) = x^2y + 3y^2$:

$$
f_x = 2xy, \qquad f_y = x^2 + 6y.
$$

En $(1,2)$: $f_x = 4$ y $f_y = 13$.

### Ejemplo 2. Con unidades

Para $C(D,t) = \frac{D}{50}e^{-0.2t}$:

$$
\frac{\partial C}{\partial D} = \frac{e^{-0.2t}}{50}\;\;\left(\frac{\text{mg/L}}{\text{mg}}\right),
\qquad
\frac{\partial C}{\partial t} = -0.2\,\frac{D}{50}e^{-0.2t} = -0.2\,C\;\;\left(\frac{\text{mg/L}}{\text{h}}\right).
$$

La segunda es proporcional a $D$. Eso responde la predicción: al duplicar la dosis, la concentración baja **el doble** de rápido.

R deriva fórmulas con `D()`. Solo hay que decirle respecto a qué variable:

```r
f <- quote(x^2 * y + 3 * y^2)
D(f, "x")
D(f, "y")

eval(D(f, "x"), list(x = 1, y = 2))
eval(D(f, "y"), list(x = 1, y = 2))
```

## Segundas derivadas

Cada parcial se puede derivar otra vez. Hay cuatro posibilidades: $f_{xx}$, $f_{yy}$, $f_{xy}$ y $f_{yx}$.

**Teorema (Clairaut).** Si $f_{xy}$ y $f_{yx}$ son continuas cerca de un punto, allí son iguales. El orden no importa.

En el ejemplo 1: $f_{xx} = 2y$, $\;f_{yy} = 6$, $\;f_{xy} = f_{yx} = 2x$.

```r
g <- quote(x^3 * exp(2 * y))
c(gxy = eval(D(D(g, "x"), "y"), list(x = 2, y = 0.5)),
  gyx = eval(D(D(g, "y"), "x"), list(x = 2, y = 0.5)))
```

## Aproximación lineal y plano tangente

Cerca de $(a,b)$, una función diferenciable se parece a su plano tangente:

$$
f(x,y) \approx f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b).
$$

Basta que las parciales sean continuas cerca del punto para que la función sea diferenciable. Que simplemente existan **no** es suficiente.

### Ejemplo 3. ¿Cuánto pesa un error de medición?

La superficie corporal es $S = \sqrt{wh/3600}$. Sus parciales cumplen $S_w = \dfrac{S}{2w}$ y $S_h = \dfrac{S}{2h}$. Por la aproximación lineal, un error $\Delta w$ y un error $\Delta h$ producen

$$
\frac{\Delta S}{S} \approx \frac12\left(\frac{\Delta w}{w} + \frac{\Delta h}{h}\right).
$$

Un error de 4 % en el peso causa apenas un 2 % en la superficie, y por tanto en la dosis.

```r
S <- function(w, h) sqrt(w * h / 3600)
w <- 60; h <- 165; dw <- 2.4                        # error de 4 % en el peso

exacto     <- S(w + dw, h) - S(w, h)
aproximado <- S(w, h) / (2 * w) * dw
c(exacto = exacto, aproximado = aproximado, porcentaje = 100 * exacto / S(w, h))
```

## Regla de la cadena

Si $x$ y $y$ dependen del tiempo, $f(x(t), y(t))$ cambia por las dos causas:

$$
\frac{df}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}.
$$

### Ejemplo 4. Una tableta que se disuelve

Una tableta cilíndrica tiene volumen $V = \pi r^2h$. En cierto instante $r = 5$ mm y $h = 4$ mm, y ambos disminuyen 0.1 mm por minuto:

$$
\frac{dV}{dt} = 2\pi rh\,\frac{dr}{dt} + \pi r^2\,\frac{dh}{dt}
= 40\pi(-0.1) + 25\pi(-0.1) = -6.5\pi \approx -20.4\ \text{mm}^3/\text{min}.
$$

**Interpreta:** ¿cuál de los dos términos aporta más? ¿Qué te dice eso sobre la forma de la tableta?

## El gradiente

El vector $\nabla f = (f_x, f_y)$ reúne las dos parciales. Con él se calcula la rapidez de cambio en **cualquier** dirección. Si $\mathbf{u}$ es un vector **unitario**, la derivada direccional es

$$
\boxed{\;D_{\mathbf{u}}f = \nabla f\cdot\mathbf{u}\;}
$$

Sale de la regla de la cadena aplicada al camino recto $(a,b) + t\,\mathbf{u}$.

```recorrido gradiente
## El mapa
Curvas de nivel de $f(x,y) = \frac{x^2}{4} + y^2$. El punto $(2,1)$ está en la curva $f = 2$.
## El gradiente
$\nabla f = \left(\frac{x}{2}, 2y\right)$. En el punto vale $(1, 2)$.
## Perpendicular a la curva
Sobre la curva de nivel $f$ no cambia, así que en esa dirección la derivada es cero. Por eso $\nabla f$ es perpendicular a la curva.
## Hazlo tú
Gira la dirección $\mathbf{u}$. Busca dónde la derivada es máxima, dónde es cero y dónde es mínima.
```

Con la fórmula del ángulo de [2.1](../capitulo-2/vectores.md#producto-punto), y como $\lVert\mathbf{u}\rVert = 1$:

$$
D_{\mathbf{u}}f = \lVert\nabla f\rVert\cos\theta.
$$

- Es máxima cuando $\theta = 0$: **el gradiente apunta hacia el mayor crecimiento**, con rapidez $\lVert\nabla f\rVert$.
- Es cero cuando $\theta = 90^\circ$, sobre la curva de nivel.
- Es mínima en la dirección $-\nabla f$.

```r
f    <- function(p) p[1]^2 / 4 + p[2]^2
grad <- function(f, p, h = 1e-5)               # diferencias centradas
  sapply(seq_along(p), function(i) { e <- replace(0 * p, i, h); (f(p + e) - f(p - e)) / (2 * h) })

p <- c(2, 1)
g <- grad(f, p)
u <- c(1, 1) / sqrt(2)                         # dirección unitaria

round(c(fx = g[1], fy = g[2], hacia_u = sum(g * u), maxima = sqrt(sum(g^2))), 4)
```

En una membrana, el flujo de un fármaco va en dirección $-\nabla C$: de mayor a menor concentración. Es la **ley de Fick**, $\mathbf{J} = -D\,\nabla C$.

:::warning Errores frecuentes
- **Derivar todas las letras.** En $f_x$, un término como $3y^2$ desaparece.
- **Usar una dirección que no es unitaria.** Divide primero entre la norma.
- **Confundir el gradiente con un punto de la superficie.** Es una flecha en el plano del dominio.
- **Omitir un término en la regla de la cadena.** Hay uno por cada variable que cambia.
:::

## Practica

### Base

**1.** Para $f(x,y) = x^3y^2 - 4xy$, calcula $\nabla f(2,-1)$.

```r
respuesta <- c(NA, NA)
comprobar("3.2-a", respuesta)
```

**2.** Para $f(x,y) = x^2e^{3y}$, calcula $f_{xy}(2,0)$.

```r
respuesta <- NA
comprobar("3.2-b", respuesta)
```

### Ampliación

**3.** Halla la derivada de $f(x,y) = x^2 + 3xy$ en $(1,2)$, en la dirección del vector $(3,4)$.

```r
respuesta <- NA
comprobar("3.2-c", respuesta)
```

<details>
<summary>Pista</summary>

El vector $(3,4)$ mide 5. Usa $\mathbf{u} = (0.6,\; 0.8)$.

</details>

**4.** Una persona pesa 70 kg, con un error de hasta 2 kg, y mide 170 cm, con un error de hasta 1 cm. Estima el mayor error porcentual de $S$ con la aproximación lineal.

```r
respuesta <- NA
comprobar("3.2-d", respuesta)
```

### Reto

**5.** Un fármaco se difunde en un gel según $c(x,t) = \dfrac{1}{\sqrt t}\,e^{-x^2/(4Dt)}$, con $D$ constante. Demuestra que cumple la segunda ley de Fick, $c_t = D\,c_{xx}$. Después compruébalo en R con `D()`; usa otro nombre para la constante, por ejemplo `k`.

## Para cerrar

Explica a alguien que solo sabe derivar en una variable qué significa $\dfrac{\partial C}{\partial t} = -2$ mg/L por hora, y qué información **falta** en esa frase.
