---
title: "1.4 Ecuaciones de segundo orden homogéneas"
sidebar_label: "1.4 Ecuaciones de segundo orden"
description: Ecuación característica y los tres casos, con raíces reales distintas, raíz doble y raíces complejas.
---

Colocas una muestra en una balanza. El platillo puede oscilar varias veces antes de detenerse, o llegar a su posición sin oscilar. ¿De qué depende? La posición no basta para saberlo: también importan la **velocidad** y la **aceleración**. Aparece entonces una segunda derivada.

En esta sección resolvemos

$$
a\,y'' + b\,y' + c\,y = 0, \qquad a \neq 0,
$$

con $a$, $b$ y $c$ constantes. Es **homogénea** porque el lado derecho es cero. Necesita dos condiciones iniciales: $y(0)$ y $y'(0)$.

**Predice:** si $b$ representa la fricción, ¿con qué valores de $b$ esperas oscilaciones, pequeños o grandes?

```recorrido casos
## Sin fricción
Con $b = 0$ el movimiento se repite para siempre. Las raíces no tienen parte real: nada frena la oscilación.
## Mucha fricción
Con $b = 5$ hay dos raíces reales negativas. La solución vuelve a cero **sin oscilar**.

> Es el caso de raíces **reales distintas**.
## La frontera
Con $b = 4$ el discriminante es cero y las dos raíces se juntan. Aquí también se vuelve a cero sin oscilar, y más rápido que con $b = 5$.

> Más fricción no siempre significa detenerse antes.
## Poca fricción
Con $b = 1$ las raíces son **complejas**. La solución oscila mientras su amplitud disminuye.
## Hazlo tú
Mueve $b$ y observa en qué valor cambia el caso. Compara con el signo del discriminante.
```

## La ecuación característica

Buscamos una función cuyas derivadas se parezcan a ella misma: $y = e^{rt}$. Entonces $y' = re^{rt}$ y $y'' = r^2e^{rt}$. Al reemplazar,

$$
(ar^2 + br + c)\,e^{rt} = 0
\quad\Longrightarrow\quad
\boxed{\,a\,r^2 + b\,r + c = 0\,}
$$

porque la exponencial nunca es cero. **Resolver la ecuación diferencial se reduce a resolver una cuadrática.** El discriminante $\Delta = b^2 - 4ac$ decide el caso:

| Discriminante | Raíces | Solución general |
| --- | --- | --- |
| $\Delta > 0$ | Reales distintas $r_1$, $r_2$ | $y = c_1e^{r_1t} + c_2e^{r_2t}$ |
| $\Delta = 0$ | Real doble $r$ | $y = (c_1 + c_2t)\,e^{rt}$ |
| $\Delta < 0$ | Complejas $\alpha \pm \beta i$ | $y = e^{\alpha t}\big(c_1\cos\beta t + c_2\operatorname{sen}\beta t\big)$ |

En los tres ejemplos usamos las mismas condiciones, $y(0) = 1$ y $y'(0) = 0$, para poder compararlos.

## Caso 1. Raíces reales distintas

Resuelve $y'' + 5y' + 6y = 0$.

$$
r^2 + 5r + 6 = (r+2)(r+3) = 0
\;\Longrightarrow\;
y = c_1e^{-2t} + c_2e^{-3t}.
$$

Las condiciones dan $c_1 + c_2 = 1$ y $-2c_1 - 3c_2 = 0$, de donde $c_1 = 3$ y $c_2 = -2$:

$$
y(t) = 3e^{-2t} - 2e^{-3t}.
$$

A largo plazo manda la raíz **más cercana a cero**, $-2$, porque su exponencial decae más despacio.

## Caso 2. Raíz real doble

Resuelve $y'' + 4y' + 4y = 0$.

La característica es $(r+2)^2 = 0$, con $r = -2$ doble. Solo obtenemos una solución, $e^{-2t}$, y necesitamos dos.

**¿De dónde sale la segunda?** Probamos $y = v(t)\,e^{-2t}$. Al reemplazar en la ecuación, casi todo se cancela y queda $v'' = 0$. Por tanto $v = c_1 + c_2t$: de ahí viene el factor $t$.

$$
y = (c_1 + c_2t)\,e^{-2t}, \qquad c_1 = 1,\; c_2 = 2
\;\Longrightarrow\;
y(t) = (1 + 2t)\,e^{-2t}.
$$

## Caso 3. Raíces complejas

Resuelve $y'' + 2y' + 5y = 0$.

$$
r = \frac{-2 \pm \sqrt{4 - 20}}{2} = -1 \pm 2i.
$$

La fórmula de Euler, $e^{i\beta t} = \cos\beta t + i\operatorname{sen}\beta t$, convierte las exponenciales complejas en senos y cosenos reales:

$$
y = e^{-t}\big(c_1\cos 2t + c_2\operatorname{sen}2t\big).
$$

De $y(0) = 1$ sale $c_1 = 1$. De $y'(0) = -c_1 + 2c_2 = 0$ sale $c_2 = \tfrac12$:

$$
y(t) = e^{-t}\Big(\cos 2t + \tfrac12\operatorname{sen}2t\Big).
$$

La **parte real** controla el decaimiento. La **parte imaginaria** es la frecuencia de oscilación.

## Compáralos en R

`polyroot()` halla las raíces. Recibe los coeficientes de menor a mayor grado: `c(c, b, a)`.

```r
clasificar <- function(a, b, c) {
  D <- b^2 - 4 * a * c
  caso <- if (D > 0) "reales distintas" else if (D == 0) "real doble" else "complejas"
  list(discriminante = D, caso = caso, raices = round(polyroot(c(c, b, a)), 4))
}

str(clasificar(1, 5, 6))
str(clasificar(1, 4, 4))
str(clasificar(1, 2, 5))
```

```r
y1 <- function(t) 3 * exp(-2 * t) - 2 * exp(-3 * t)
y2 <- function(t) (1 + 2 * t) * exp(-2 * t)
y3 <- function(t) exp(-t) * (cos(2 * t) + sin(2 * t) / 2)

par_libro()
curve(y1, 0, 5, lwd = 3, col = "#0f6b5c", ylim = c(-0.3, 1),
      xlab = "t", ylab = "y(t)", main = "Los tres casos con y(0) = 1, y'(0) = 0")
curve(y2, add = TRUE, lwd = 3, col = "#b4570b", lty = 2)
curve(y3, add = TRUE, lwd = 3, col = "#4b5fa8", lty = 4)
abline(h = 0, col = "#999999")
legend("topright", c("Reales distintas", "Real doble", "Complejas"), lwd = 3,
       col = c("#0f6b5c", "#b4570b", "#4b5fa8"), lty = c(1, 2, 4), bty = "n")
```

### ¿De verdad cumplen la ecuación?

Resolvemos numéricamente la ecuación, sin usar las fórmulas. La idea es escribirla como un sistema de primer orden: si $v = y'$, entonces $v' = -(b\,v + c\,y)/a$.

```r
rk4 <- function(a, b, c, y0, v0, tf, n = 500) {
  f <- function(s) c(s[2], -(b * s[2] + c * s[1]) / a)
  h <- tf / n; s <- c(y0, v0)
  for (i in seq_len(n)) {
    k1 <- f(s); k2 <- f(s + h / 2 * k1); k3 <- f(s + h / 2 * k2); k4 <- f(s + h * k3)
    s <- s + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
  }
  s[1]
}

data.frame(caso = c("distintas", "doble", "complejas"),
           formula  = c(y1(2), y2(2), y3(2)),
           numerica = c(rk4(1, 5, 6, 1, 0, 2), rk4(1, 4, 4, 1, 0, 2), rk4(1, 2, 5, 1, 0, 2)))
```

:::warning Errores frecuentes
- **Olvidar el factor $t$** en la raíz doble. Con $c_1e^{rt} + c_2e^{rt}$ en realidad solo hay una constante.
- **Escribir $\beta$ dentro de la exponencial real.** En $\alpha \pm \beta i$, $\alpha$ va en la exponencial y $\beta$ en el seno y el coseno.
- **Olvidar la regla del producto** al derivar para usar $y'(0)$.
- **No dividir entre $2a$.** Si $a \neq 1$, la fórmula cuadrática completa evita el error.
:::

## Practica

### Base

**1.** Halla las dos raíces de la ecuación característica de $y'' + 4y' + 3y = 0$.

```r
respuesta <- c(NA, NA)
comprobar("1.4-a", respuesta)
```

**2.** ¿Qué valor positivo de $b$ hace que $y'' + b\,y' + 9y = 0$ tenga una raíz doble?

```r
respuesta <- NA
comprobar("1.4-b", respuesta)
```

<details>
<summary>Pista</summary>

Raíz doble significa discriminante cero: $b^2 = 4\cdot 1\cdot 9$.

</details>

### Ampliación

**3.** Resuelve a mano $y'' + 4y' + 3y = 0$ con $y(0) = 0$ y $y'(0) = 2$. Compara $y(1)$ con `rk4(1, 4, 3, 0, 2, 1)`.

<details>
<summary>Verifica tu fórmula</summary>

$y(t) = e^{-t} - e^{-3t}$, que en $t = 1$ vale aproximadamente 0.3181.

</details>

**4.** Sin resolver, describe el comportamiento a largo plazo de $y'' - y' - 2y = 0$. ¿Qué cambia si una raíz es positiva?

### Reto

**5.** Explica con las raíces por qué, si $a$, $b$ y $c$ son positivos, **todas** las soluciones tienden a cero. Revisa los tres casos por separado.

## Para cerrar

Un compañero ve una gráfica que cruza el eje varias veces mientras se amortigua. ¿Qué puedes decirle sobre las raíces, el discriminante y el signo de la parte real, sin conocer la ecuación?
