---
title: "1.2 Ecuaciones diferenciales de primer orden"
sidebar_label: "1.2 Ecuaciones de primer orden"
description: Ecuaciones separables y lineales, factor integrante, campo de direcciones y método de Euler en R.
---

Un paciente recibe un fármaco por goteo a razón constante de 40 mg/h. Al mismo tiempo, su cuerpo elimina cada hora una fracción de lo que tiene: $k = 0.2\ \text{h}^{-1}$. Si $A(t)$ es la cantidad en el cuerpo,

$$
\underbrace{\frac{dA}{dt}}_{\text{cambio}} = \underbrace{40}_{\text{entra}} - \underbrace{0.2\,A}_{\text{sale}}.
$$

No conocemos $A$, pero sí cómo cambia. Eso es una **ecuación diferencial**.

**Predice:** si el goteo dura días, ¿la cantidad crece sin límite, se estabiliza o vuelve a cero?

```recorrido direcciones
## Cada punto tiene una pendiente
La ecuación asigna a cada valor de $A$ una rapidez de cambio. Los segmentos la dibujan: es el **campo de direcciones**.

Con poco fármaco domina la entrada y las pendientes suben. Con mucho, domina la salida y bajan.
## Una condición inicial, una curva
Si el paciente comienza sin fármaco, $A(0) = 0$. La solución sale de ese punto y sigue los segmentos.
## Muchas soluciones
Otras condiciones iniciales dan otras curvas. Todas cumplen la misma ecuación.

> La ecuación describe el mecanismo. La condición inicial describe al paciente.
## El equilibrio
Donde $40 - 0.2A = 0$ no hay cambio. Eso ocurre en $A = 200$ mg, y todas las curvas se acercan a ese valor.
## Hazlo tú
Cambia la cantidad inicial. ¿Puedes lograr que la curva termine lejos de 200 mg?
```

## Vocabulario mínimo

- **Orden:** el de la derivada más alta. Aquí solo aparece la primera.
- **Solución general:** la familia de todas las soluciones. Contiene una constante $C$.
- **Solución particular:** la que cumple una condición inicial.
- **Problema de valor inicial (PVI):** la ecuación junto con su condición inicial.

Para saber si una función es solución no hace falta resolver nada: **derívala y reemplázala** en la ecuación.

## Ecuaciones separables

Una ecuación es separable si puede escribirse como $\dfrac{dy}{dt} = g(t)\,h(y)$. Se resuelve en cuatro pasos:

1. Separa: todo lo que tiene $y$ a un lado y lo que tiene $t$ al otro.
2. Integra ambos lados.
3. Despeja $y$, si se puede.
4. Usa la condición inicial para hallar la constante.

### Ejemplo 1. Eliminación de un fármaco

Resuelve $\dfrac{dC}{dt} = -0.2\,C$ con $C(0) = 100$ mg/L.

$$
\frac{dC}{C} = -0.2\,dt
\;\Longrightarrow\;
\ln\lvert C\rvert = -0.2t + c_1
\;\Longrightarrow\;
C(t) = K\,e^{-0.2t}.
$$

Como $C(0) = K = 100$, la solución es $C(t) = 100\,e^{-0.2t}$. Es la curva que integraste en [1.1](integracion.md).

De ella salen tres respuestas útiles:

- A las 5 horas quedan $100e^{-1} \approx 36.8$ mg/L.
- Baja a 10 mg/L cuando $t = \dfrac{\ln 10}{0.2} \approx 11.5$ h.
- La **vida media** (o semivida) es $t_{1/2} = \dfrac{\ln 2}{k} \approx 3.47$ h, sin importar la concentración inicial.

```r
C <- function(t) 100 * exp(-0.2 * t)

C(5)                                             # concentración a las 5 h
uniroot(function(t) C(t) - 10, c(0, 50))$root    # cuándo llega a 10 mg/L
log(2) / 0.2                                     # vida media

# ¿Cumple la ecuación? Comparamos C'(t) con -0.2 C(t) en t = 3
h <- 1e-5
c(derivada = (C(3 + h) - C(3 - h)) / (2 * h), modelo = -0.2 * C(3))
```

### Órdenes de reacción

Las leyes integradas de cinética son ecuaciones separables:

| Orden | Ecuación | Solución | Gráfica que da una recta |
| --- | --- | --- | --- |
| 0 | $C' = -k$ | $C = C_0 - kt$ | $C$ contra $t$ |
| 1 | $C' = -kC$ | $C = C_0e^{-kt}$ | $\ln C$ contra $t$ |
| 2 | $C' = -kC^2$ | $\dfrac1C = \dfrac1{C_0} + kt$ | $\dfrac1C$ contra $t$ |

:::note No confundas los dos órdenes
El **orden de reacción** es el exponente de la concentración. El **orden de la ecuación diferencial** es el de la derivada. Las tres ecuaciones de la tabla son diferenciales de primer orden.
:::

## Ecuaciones lineales

El goteo no se puede tratar solo como eliminación: también hay entrada. Una ecuación lineal de primer orden tiene la forma

$$
\frac{dy}{dt} + p(t)\,y = q(t).
$$

El truco es multiplicar por un **factor integrante** que convierta el lado izquierdo en la derivada de un producto:

$$
\mu(t) = e^{\int p(t)\,dt}
\quad\Longrightarrow\quad
\frac{d}{dt}\big[\mu\,y\big] = \mu\,q
\quad\Longrightarrow\quad
y = \frac{1}{\mu}\left[\int \mu\,q\,dt + C\right].
$$

### Ejemplo 2. La infusión

Escribimos $A' + 0.2A = 40$, de modo que $p = 0.2$ y $\mu = e^{0.2t}$:

$$
\frac{d}{dt}\big[e^{0.2t}A\big] = 40\,e^{0.2t}
\;\Longrightarrow\;
e^{0.2t}A = 200\,e^{0.2t} + C
\;\Longrightarrow\;
A(t) = 200 + C\,e^{-0.2t}.
$$

Con $A(0) = 0$ resulta $C = -200$ y

$$
A(t) = 200\,\big(1 - e^{-0.2t}\big).
$$

La cantidad **se estabiliza en 200 mg**, que es la entrada dividida entre $k$. Tras cuatro vidas medias, unas 14 horas, ya se alcanzó cerca del 94 % de ese valor.

### Ejemplo 3. Cuando $p$ depende de $t$

Resuelve $y' + \dfrac1t\,y = t$ para $t > 0$. El factor es $\mu = e^{\ln t} = t$:

$$
\frac{d}{dt}[t\,y] = t^2
\;\Longrightarrow\;
t\,y = \frac{t^3}{3} + C
\;\Longrightarrow\;
y = \frac{t^2}{3} + \frac{C}{t}.
$$

## El método de Euler

Muchas ecuaciones no tienen solución con fórmula. Euler las aproxima con una idea simple: **avanza un paso corto en la dirección de la pendiente** y repite.

$$
y_{n+1} = y_n + h\,f(t_n, y_n).
$$

```r
euler <- function(f, y0, t0, tf, h) {
  t <- seq(t0, tf, by = h)
  y <- numeric(length(t))
  y[1] <- y0
  for (n in seq_len(length(t) - 1)) y[n + 1] <- y[n] + h * f(t[n], y[n])
  data.frame(t, y)
}

f <- function(t, A) 40 - 0.2 * A
exacta <- function(t) 200 * (1 - exp(-0.2 * t))

grueso <- euler(f, 0, 0, 25, h = 4)
fino   <- euler(f, 0, 0, 25, h = 0.5)

par_libro()
curve(exacta, 0, 25, lwd = 3, col = "#0f6b5c", ylim = c(0, 220),
      xlab = "Tiempo (h)", ylab = "Cantidad (mg)", main = "Euler y solución exacta")
lines(grueso, type = "b", pch = 16, col = "#b4570b")
lines(fino, col = "#555555", lty = 2, lwd = 2)
legend("bottomright", c("Exacta", "Euler, h = 4", "Euler, h = 0.5"),
       col = c("#0f6b5c", "#b4570b", "#555555"), lwd = 2, lty = c(1, 1, 2), bty = "n")
```

Compara el error en $t = 10$ h al reducir el paso:

```r
for (h in c(2, 1, 0.5, 0.25)) {
  s <- euler(f, 0, 0, 10, h)
  cat("h =", h, "  error =", round(tail(s$y, 1) - exacta(10), 3), "mg\n")
}
```

**Interpreta:** al dividir $h$ entre 2, el error también se divide aproximadamente entre 2. ¿Qué pasa en la celda anterior si usas `h = 10`? Pruébalo: un paso demasiado grande da resultados imposibles.

:::warning Errores frecuentes
- **Sumar la constante al final.** En $\ln C = -kt + c_1$, la constante entra en el exponente y termina **multiplicando**.
- **No normalizar la ecuación lineal.** El coeficiente de $y'$ debe ser 1 antes de identificar $p(t)$.
- **Olvidar multiplicar $q(t)$** por el factor integrante.
- **Dividir entre una función que puede ser cero.** Al separar se pueden perder soluciones constantes, como $C = 0$.
:::

## Practica

### Base

**1.** Para el fármaco del ejemplo 1, ¿a las cuántas horas queda el 25 % de la concentración inicial?

```r
respuesta <- NA
comprobar("1.2-a", respuesta)
```

<details>
<summary>Pista</summary>

Resuelve $0.25 = e^{-0.2t}$. Otra ruta: 25 % son dos vidas medias.

</details>

**2.** ¿Cuál es la cantidad de equilibrio, en mg, de una infusión de 40 mg/h con $k = 0.2\ \text{h}^{-1}$?

```r
respuesta <- NA
comprobar("1.2-b", respuesta)
```

### Ampliación

**3.** Resuelve a mano la infusión cuando el paciente ya tiene 300 mg. Verifica con `euler(f, 300, 0, 25, 0.1)` y explica por qué ahora la cantidad baja.

**4.** Clasifica cada ecuación como separable, lineal, ambas o ninguna: $y' = ty$, $\;y' + 2y = t$, $\;y' = t^2 + y^2$, $\;y' = -3y^2$.

<details>
<summary>Respuesta</summary>

$y' = ty$ es ambas. $y' + 2y = t$ es lineal y no separable. $y' = t^2 + y^2$ no es ninguna. $y' = -3y^2$ es separable y no lineal.

</details>

### Reto

**5.** Muchas enzimas se saturan. En ese caso la eliminación sigue la ecuación de Michaelis-Menten, $C' = -\dfrac{V_{\max}\,C}{K_m + C}$. Con $V_{\max} = 10$ mg/(L·h) y $K_m = 5$ mg/L, usa `euler()` para comparar $C(0) = 2$ y $C(0) = 100$. ¿En qué caso se parece a un orden 0 y en cuál a un orden 1? Justifícalo desde la ecuación.

## Para cerrar

¿Qué información aporta la ecuación y cuál aporta la condición inicial? Escríbelo pensando en dos pacientes que reciben el mismo goteo.
