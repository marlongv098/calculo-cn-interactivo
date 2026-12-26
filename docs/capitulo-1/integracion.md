---
title: "1.1 Repaso de integración"
sidebar_label: "1.1 Repaso de integración"
description: Sustitución, integración por partes y fracciones parciales, con el área bajo la curva de concentración como hilo conductor.
---

Tras una inyección intravenosa, la concentración de un fármaco en plasma sigue $C(t) = 100\,e^{-0.2t}$, en mg/L y con $t$ en horas. Para saber a **cuánto fármaco estuvo expuesto** el paciente no basta un valor de $C$: hay que acumularlos todos. Esa acumulación es el área bajo la curva, el **AUC**.

$$
\text{AUC}_{0\to 10} = \int_0^{10} 100\,e^{-0.2t}\,dt
$$

**Predice:** la curva comienza en 100 y a las 10 horas va por 13.5 mg/L. ¿El área será mayor o menor que 500 mg·h/L?

```recorrido area
## La concentración baja
La curva muestra $C(t) = 100\,e^{-0.2t}$. Baja rápido al principio y lento al final.

La exposición depende de toda la curva, no de un solo punto.
## Dos rectángulos
Reemplazamos la curva por dos rectángulos. Cada uno mide *concentración × tiempo*, y por eso sus unidades son mg·h/L.

> La altura se toma en el punto medio de cada intervalo.
## Cinco rectángulos
Con más rectángulos, los pedazos que sobran y los que faltan son más pequeños.
## Veinte rectángulos
El error ya es mínimo. La **integral definida** es el límite de este proceso.

> Más rectángulos cuestan más cuentas. Las técnicas de esta sección dan el valor exacto sin sumar.
## Hazlo tú
Mueve el control y busca con cuántos rectángulos el error baja de 1 %.
```

## Lo que necesitas recordar

Integrar es deshacer una derivada. Si $F'(x) = f(x)$, entonces

$$
\int f(x)\,dx = F(x) + C, \qquad \int_a^b f(x)\,dx = F(b) - F(a).
$$

| Función | Antiderivada |
| --- | --- |
| $x^n$, con $n \neq -1$ | $\dfrac{x^{n+1}}{n+1} + C$ |
| $\dfrac{1}{x}$ | $\ln\lvert x\rvert + C$ |
| $e^{ax}$ | $\dfrac{1}{a}\,e^{ax} + C$ |
| $\cos(ax)$ | $\dfrac{1}{a}\operatorname{sen}(ax) + C$ |
| $\operatorname{sen}(ax)$ | $-\dfrac{1}{a}\cos(ax) + C$ |
| $\dfrac{1}{x^2+a^2}$ | $\dfrac{1}{a}\arctan\dfrac{x}{a} + C$ |

### Cómo elegir la técnica

1. ¿Está en la tabla? Integra directamente.
2. ¿Ves una función y también su derivada? Usa **sustitución**.
3. ¿Es un producto de funciones de distinto tipo, como $t\,e^{-kt}$? Usa **partes**.
4. ¿Es un cociente de polinomios? Usa **fracciones parciales**.

## Sustitución

La sustitución deshace la regla de la cadena. Si $u = g(x)$, entonces $du = g'(x)\,dx$ y

$$
\int f(g(x))\,g'(x)\,dx = \int f(u)\,du.
$$

### Ejemplo 1. El AUC del fármaco

Tomamos $u = -0.2t$, de donde $du = -0.2\,dt$ y $dt = -5\,du$:

$$
\int 100\,e^{-0.2t}\,dt = -500\int e^{u}\,du = -500\,e^{-0.2t} + C.
$$

Evaluamos entre 0 y 10:

$$
\text{AUC}_{0\to 10} = -500e^{-2} + 500 = 500\,(1 - e^{-2}) \approx 432.33\ \text{mg·h/L}.
$$

El resultado es menor que 500 porque ese es el valor si se espera indefinidamente: $\text{AUC}_{0\to\infty} = C_0/k = 100/0.2 = 500$.

### Ejemplo 2. Cuando aparece un logaritmo

En $\displaystyle\int \frac{t}{t^2+4}\,dt$, el numerador es casi la derivada del denominador. Con $u = t^2 + 4$ y $du = 2t\,dt$:

$$
\int \frac{t}{t^2+4}\,dt = \frac12\int\frac{du}{u} = \frac12\ln(t^2+4) + C.
$$

### Verifícalo en R

`integrate()` calcula integrales definidas de forma numérica. No usa nuestra fórmula, así que sirve para contrastarla.

```r
C <- function(t) 100 * exp(-0.2 * t)

exacta   <- 500 * (1 - exp(-2))
numerica <- integrate(C, lower = 0, upper = 10)

exacta
numerica
integrate(C, 0, Inf)     # exposición total
```

```r
# El área que acabas de calcular
par_libro()
t <- seq(0, 20, by = 0.1)
plot(t, C(t), type = "n", ylim = c(0, 100),
     xlab = "Tiempo (h)", ylab = "Concentración (mg/L)",
     main = "AUC entre 0 y 10 horas")
s <- t[t <= 10]
polygon(c(0, s, 10), c(0, C(s), 0), col = "#bfe3da", border = NA)
lines(t, C(t), lwd = 3, col = "#0f6b5c")
```

## Integración por partes

La integración por partes deshace la regla del producto:

$$
\int u\,dv = u\,v - \int v\,du.
$$

La idea es cambiar una integral difícil por otra más sencilla. Para elegir $u$, prefiere lo que **se simplifica al derivar**. El orden habitual es: logaritmos, inversas trigonométricas, polinomios, trigonométricas y exponenciales.

### Ejemplo 3. Tiempo medio de residencia

¿Cuánto tiempo pasa, en promedio, una molécula del fármaco en el cuerpo? Ese **tiempo medio de residencia** (MRT) es

$$
\text{MRT} = \frac{\displaystyle\int_0^\infty t\,C(t)\,dt}{\displaystyle\int_0^\infty C(t)\,dt}.
$$

El numerador se llama AUMC y contiene el producto $t\,e^{-kt}$. Elegimos

$$
u = t,\quad du = dt,\qquad dv = e^{-kt}\,dt,\quad v = -\frac{1}{k}e^{-kt}.
$$

Entonces

$$
\int t\,e^{-kt}\,dt = -\frac{t}{k}e^{-kt} + \frac1k\int e^{-kt}\,dt = -\frac{t}{k}e^{-kt} - \frac{1}{k^2}e^{-kt} + C.
$$

Entre 0 e infinito solo sobrevive el valor en $t = 0$, porque la exponencial decrece más rápido de lo que crece $t$:

$$
\int_0^\infty t\,e^{-kt}\,dt = \frac{1}{k^2}
\quad\Longrightarrow\quad
\text{MRT} = \frac{C_0/k^2}{C_0/k} = \frac1k.
$$

Con $k = 0.2\ \text{h}^{-1}$, una molécula permanece en promedio **5 horas**.

```r
C    <- function(t) 100 * exp(-0.2 * t)
AUC  <- integrate(C, 0, Inf)$value
AUMC <- integrate(function(t) t * C(t), 0, Inf)$value

c(AUC = AUC, AUMC = AUMC, MRT = AUMC / AUC)
```

**Interpreta:** el MRT no depende de la dosis. ¿Qué le pasa si la eliminación es el doble de rápida?

## Fracciones parciales

Un cociente de polinomios se puede partir en fracciones simples que sí están en la tabla. El grado del numerador debe ser menor que el del denominador; si no lo es, divide primero.

| Factor del denominador | Fracciones que aporta |
| --- | --- |
| $(x-a)$ | $\dfrac{A}{x-a}$ |
| $(x-a)^2$ | $\dfrac{A}{x-a} + \dfrac{B}{(x-a)^2}$ |
| $x^2+bx+c$ sin raíces reales | $\dfrac{Ax+B}{x^2+bx+c}$ |

### Ejemplo 4. El procedimiento

$$
\frac{x+7}{(x-1)(x+3)} = \frac{A}{x-1} + \frac{B}{x+3}
\quad\Longrightarrow\quad
x + 7 = A(x+3) + B(x-1).
$$

Con $x = 1$ queda $8 = 4A$, así que $A = 2$. Con $x = -3$ queda $4 = -4B$, así que $B = -1$. Por tanto

$$
\int \frac{x+7}{(x-1)(x+3)}\,dx = 2\ln\lvert x-1\rvert - \ln\lvert x+3\rvert + C.
$$

### Ejemplo 5. Una reacción de segundo orden

En la reacción $A + B \to P$, con concentraciones iniciales $a$ y $b$ distintas, la cantidad $x$ que ha reaccionado cumple $\dfrac{dx}{dt} = k(a-x)(b-x)$. Para despejar el tiempo hay que integrar

$$
k\,t = \int_0^x \frac{ds}{(a-s)(b-s)},
\qquad
\frac{1}{(a-s)(b-s)} = \frac{1}{b-a}\left[\frac{1}{a-s} - \frac{1}{b-s}\right].
$$

El resultado es la ley integrada que usas en cinética química:

$$
k\,t = \frac{1}{b-a}\,\ln\frac{a\,(b-x)}{b\,(a-x)}.
$$

```r
a <- 2; b <- 3; x <- 1        # mol/L

formula  <- log(a * (b - x) / (b * (a - x))) / (b - a)
numerica <- integrate(function(s) 1 / ((a - s) * (b - s)), 0, x)$value

c(formula = formula, numerica = numerica)
```

## Cuando solo hay datos

En el laboratorio no tienes $C(t)$, sino muestras de sangre. La **regla del trapecio** une los puntos con rectas y suma las áreas:

$$
\text{AUC} \approx \sum_{i=1}^{n} \frac{C_{i-1} + C_i}{2}\,(t_i - t_{i-1}).
$$

```r
tiempo <- c(0, 1, 2, 4, 6, 8, 10)                    # h
conc   <- c(100, 81.9, 67.0, 44.9, 30.1, 20.2, 13.5) # mg/L

trapecio <- function(x, y) sum(diff(x) * (head(y, -1) + tail(y, -1)) / 2)

aprox  <- trapecio(tiempo, conc)
exacta <- 500 * (1 - exp(-2))
c(aprox = aprox, exacta = exacta, error_pct = 100 * (aprox - exacta) / exacta)
```

**Interpreta:** el trapecio dio un poco más que el valor exacto. ¿Por qué ocurre siempre que la curva es cóncava hacia arriba?

:::warning Errores frecuentes
- **Olvidar el factor $1/a$** en $\int e^{ax}dx$. Deriva tu resultado: debe devolver la función original.
- **No cambiar los límites** al sustituir. Si pasas a $u$, los límites también son de $u$.
- **Elegir mal $u$ en partes.** Si la nueva integral es más difícil que la primera, intercambia los papeles.
- **Separar sin factorizar.** Las fracciones parciales comienzan por factorizar el denominador.
:::

## Practica

### Base

**1.** Otro fármaco tiene $C(t) = 80\,e^{-0.4t}$ mg/L. Calcula a mano su AUC entre 0 y 6 horas y escribe la expresión en R.

```r
respuesta <- NA      # escribe aquí tu expresión
comprobar("1.1-a", respuesta)
```

<details>
<summary>Pista</summary>

La antiderivada de $e^{-0.4t}$ es $\dfrac{e^{-0.4t}}{-0.4}$. Evalúa en 6 y resta el valor en 0.

</details>

**2.** Para el fármaco del ejemplo 1, AUC = 500 mg·h/L y AUMC = 2500 mg·h²/L. Calcula el MRT en horas.

```r
respuesta <- NA
comprobar("1.1-b", respuesta)
```

### Ampliación

**3.** Calcula $\displaystyle\int_2^3 \frac{x+7}{(x-1)(x+3)}\,dx$ con el resultado del ejemplo 4.

```r
respuesta <- NA
comprobar("1.1-c", respuesta)
```

<details>
<summary>Pista 1</summary>

La antiderivada es $F(x) = 2\ln\lvert x-1\rvert - \ln\lvert x+3\rvert$.

</details>

<details>
<summary>Pista 2</summary>

$F(3) - F(2) = (2\ln 2 - \ln 6) - (2\ln 1 - \ln 5)$.

</details>

**4.** Dos fármacos tienen la misma dosis y el mismo $C_0$, pero uno se elimina con $k = 0.2$ y el otro con $k = 0.4\ \text{h}^{-1}$. Sin calcular, di cuál tiene mayor AUC. Luego compruébalo cambiando el código del ejemplo 1.

### Reto

**5.** Borra dos muestras de la tabla de datos y recalcula el AUC. ¿Qué muestras afectan más el resultado: las primeras o las últimas? Propón un horario de solo cinco tomas y justifícalo.

## Para cerrar

Antes de seguir, responde con tus palabras: ¿qué ves en una integral que te hace decidir entre sustitución y partes? Si dudas, vuelve a [cómo elegir la técnica](#cómo-elegir-la-técnica).
