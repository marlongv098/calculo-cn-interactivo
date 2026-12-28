---
title: "3.3 Aplicaciones de la derivada"
sidebar_label: "3.3 Aplicaciones de la derivada"
description: Estimación con tablas, sensibilidad, propagación de errores, razones de cambio y difusión, con derivadas parciales y R.
---

En 3.2 aprendiste a calcular derivadas parciales. Aquí las usarás para responder cinco preguntas de laboratorio. En todas se repite la misma idea: **una derivada parcial dice cuánto cambia el resultado por cada unidad que cambia una variable**, si las demás quedan fijas.

| Pregunta | Herramienta |
| --- | --- |
| ¿Cuánto vale algo entre dos datos de una tabla? | Aproximación lineal |
| ¿Qué parámetro influye más? | Sensibilidad relativa |
| ¿Qué tan confiable es un resultado calculado? | Propagación de errores |
| ¿Qué pasa si todo cambia al mismo tiempo? | Regla de la cadena |
| ¿Hacia dónde se mueve un fármaco? | Gradiente |

## 1. Estimar a partir de una tabla

La solubilidad de un fármaco, en mg/mL, depende de la temperatura $T$ y del pH. Solo hay tres mediciones:

| | pH 6.8 | pH 7.0 |
| --- | --- | --- |
| 25 °C | 12.0 | 12.8 |
| 30 °C | 13.5 | |

¿Cuánto vale a 27 °C y pH 6.9? No hay fórmula para derivar, pero los datos permiten **aproximar** las parciales con cocientes:

$$
S_T \approx \frac{13.5-12.0}{30-25} = 0.3\ \frac{\text{mg/mL}}{^\circ\text{C}}, \qquad
S_{\text{pH}} \approx \frac{12.8-12.0}{7.0-6.8} = 4\ \frac{\text{mg/mL}}{\text{unidad de pH}}.
$$

Con la aproximación lineal desde $(25,\,6.8)$:

$$
S(27,\,6.9) \approx 12.0 + 0.3\,(2) + 4\,(0.1) = 13.0\ \text{mg/mL}.
$$

```r
S0 <- 12.0
S_T  <- (13.5 - 12.0) / (30 - 25)
S_pH <- (12.8 - 12.0) / (7.0 - 6.8)

estimar <- function(temp, pH) S0 + S_T * (temp - 25) + S_pH * (pH - 6.8)
c(cerca = estimar(27, 6.9), lejos = estimar(60, 6.9))
```

**Interpreta:** ¿por qué la segunda estimación no es confiable, aunque R la calcule sin quejarse?

## 2. ¿Qué parámetro influye más?

La concentración tras una inyección rápida es $C = \dfrac DV e^{-\frac{CL}{V}t}$. Comparar $\partial C/\partial D$ con $\partial C/\partial CL$ no sirve de mucho, porque tienen unidades distintas. Se usa la **sensibilidad relativa**:

$$
s_p = \frac{p}{C}\,\frac{\partial C}{\partial p},
$$

que indica, de forma aproximada, el **porcentaje** que cambia $C$ cuando $p$ aumenta 1 %. No tiene unidades. Al derivar:

$$
s_D = 1, \qquad s_{CL} = -\frac{CL}{V}t, \qquad s_V = -1 + \frac{CL}{V}t.
$$

**Predice:** a medida que pasa el tiempo, ¿gana o pierde importancia la depuración $CL$?

```r
C  <- quote(D0 / V * exp(-CL / V * t))
en <- function(expr, t) eval(expr, list(D0 = 500, V = 40, CL = 4, t = t))

sensibilidad <- function(p, valor, t) valor * en(D(C, p), t) / en(C, t)

horas <- c(1, 5, 10, 20)
data.frame(horas,
           dosis      = sapply(horas, function(h) sensibilidad("D0", 500, h)),
           volumen    = sapply(horas, function(h) sensibilidad("V",  40,  h)),
           depuracion = sapply(horas, function(h) sensibilidad("CL", 4,   h)))
```

**Interpreta:** a las 20 horas, un paciente con una depuración 10 % menor tendría cerca de 20 % más concentración. ¿En qué momento el volumen casi no influye?

## 3. ¿Qué tan confiable es un resultado?

Una concentración se calcula con la ley de Beer, $c = \dfrac{A}{\varepsilon\,\ell}$. Cada medición trae su error:

| Magnitud | Valor | Error |
| --- | --- | --- |
| $A$ | 0.450 | 0.005 |
| $\varepsilon$, en L/(mg·cm) | 0.050 | 0.001 |
| $\ell$, en cm | 1.00 | 0.01 |

Si los errores son pequeños e independientes, el error de $c$ se estima con las derivadas parciales:

$$
\sigma_c = \sqrt{\left(\frac{\partial c}{\partial A}\sigma_A\right)^2 + \left(\frac{\partial c}{\partial\varepsilon}\sigma_\varepsilon\right)^2 + \left(\frac{\partial c}{\partial\ell}\sigma_\ell\right)^2}.
$$

Para productos y cocientes hay un atajo: se combinan los errores **relativos**.

$$
\frac{\sigma_c}{c} = \sqrt{\left(\frac{0.005}{0.450}\right)^2 + \left(\frac{0.001}{0.050}\right)^2 + \left(\frac{0.01}{1.00}\right)^2} \approx 0.025.
$$

El resultado es $c = 9.00 \pm 0.22$ mg/L.

```r
conc <- quote(A / (e * l))
valores <- list(A = 0.450, e = 0.050, l = 1.00)
errores <- c(A = 0.005, e = 0.001, l = 0.01)

aporte <- sapply(names(errores), function(p) eval(D(conc, p), valores) * errores[[p]])
c(concentracion = eval(conc, valores), error = sqrt(sum(aporte^2)))
round(100 * aporte^2 / sum(aporte^2))          # % de la varianza que aporta cada una

# Contraste: simular 20 000 mediciones con esos errores
set.seed(1)
n <- 20000
sd(rnorm(n, 0.450, 0.005) / (rnorm(n, 0.050, 0.001) * rnorm(n, 1.00, 0.01)))
```

**Interpreta:** si solo puedes mejorar una medición, ¿cuál eliges? ¿Vale la pena comprar un espectrofotómetro más preciso?

## 4. Cuando todo cambia a la vez

A un tanque con 200 mg de fármaco en 50 L entran 10 mg y 1 L por minuto. ¿La concentración sube o baja?

La concentración es $C = \dfrac AV$, y tanto $A$ como $V$ aumentan. Por la regla de la cadena:

$$
\frac{dC}{dt} = \frac{\partial C}{\partial A}\frac{dA}{dt} + \frac{\partial C}{\partial V}\frac{dV}{dt}
= \frac1V\,A' - \frac{A}{V^2}\,V'
= \frac{10}{50} - \frac{200}{2500}(1) = 0.12\ \frac{\text{mg/L}}{\text{min}}.
$$

El primer término dice cuánto sube por el fármaco que entra. El segundo, cuánto baja por la dilución. Gana el primero.

```r
A <- function(t) 200 + 10 * t
V <- function(t) 50 + t
C <- function(t) A(t) / V(t)

h <- 1e-4
c(cadena = 10 / 50 - 200 / 50^2, numerica = (C(h) - C(-h)) / (2 * h))

par_libro()
curve(C, 0, 240, lwd = 3, col = "#0f6b5c", xlab = "Tiempo (min)",
      ylab = "Concentración (mg/L)", main = "La concentración se acerca a un límite")
abline(h = 10, lty = 3)
```

**Interpreta:** ¿por qué la concentración nunca supera 10 mg/L? Fíjate en lo que entra por cada litro.

## 5. Hacia dónde se difunde un fármaco

Un parche deja en la piel una concentración que disminuye al alejarse de su centro:

$$
C(x,y) = 80\,e^{-\left(\frac{x^2}{8}+\frac{y^2}{2}\right)}, \quad\text{con } x, y \text{ en mm.}
$$

La ley de Fick dice que el fármaco se mueve de mayor a menor concentración: el flujo es $\mathbf{J} = -D\,\nabla C$, donde $D$ es el coeficiente de difusión.

```recorrido difusion
## Curvas de igual concentración
El centro del parche tiene 80 unidades. Cada curva une puntos con la misma concentración.
## El gradiente
$\nabla C$ apunta hacia donde la concentración **aumenta** más rápido.
## El flujo
$-\nabla C$ apunta en sentido contrario. El fármaco sale perpendicular a la curva.
## Hazlo tú
Recorre la curva. ¿El flujo apunta siempre en dirección opuesta al centro?
```

Al derivar, cada parcial vuelve a contener a $C$:

$$
\nabla C = C\left(-\frac x4,\; -y\right).
$$

En $(2,1)$, $C = 80e^{-1} \approx 29.4$ y $\nabla C \approx (-14.7,\; -29.4)$. El flujo va en la dirección $(1, 2)$: aunque el punto está más lejos en $x$, el fármaco avanza sobre todo en $y$, donde la concentración cae más rápido.

```r
C <- quote(80 * exp(-(x^2 / 8 + y^2 / 2)))
p <- list(x = 2, y = 1)

grad  <- c(eval(D(C, "x"), p), eval(D(C, "y"), p))
flujo <- -grad / sqrt(sum(grad^2))             # solo la dirección
round(c(C = eval(C, p), Cx = grad[1], Cy = grad[2], flujo_x = flujo[1], flujo_y = flujo[2]), 3)
```

:::warning Errores frecuentes
- **Usar la aproximación lineal lejos del punto.** Solo es buena cerca de los datos.
- **Comparar derivadas con unidades distintas.** Para decidir qué influye más, usa la sensibilidad relativa.
- **Sumar errores sin elevarlos al cuadrado.** Eso da el peor caso, no el error típico.
- **Olvidar el signo menos** en la ley de Fick o en la derivada de un cociente.
:::

## Practica

### Base

**1.** Una propiedad vale $f(20, 1) = 50$, $f(22, 1) = 53$ y $f(20, 1.5) = 48$. Estima $f(21, 1.2)$.

```r
respuesta <- NA
comprobar("3.3-a", respuesta)
```

**2.** Con la concentración $C = \dfrac{D}{V}e^{-kt}$ y $k = 0.2\ \text{h}^{-1}$, ¿cuál es la sensibilidad relativa de $C$ respecto a $k$ a las 3 horas?

```r
respuesta <- NA
comprobar("3.3-b", respuesta)
```

### Ampliación

**3.** Se disuelven $250 \pm 1$ mg en $100 \pm 0.5$ mL. ¿Cuál es el error de la concentración, en mg/mL?

```r
respuesta <- NA
comprobar("3.3-c", respuesta)
```

<details>
<summary>Pista</summary>

La concentración es 2.5 mg/mL. Combina los errores relativos, $\frac{1}{250}$ y $\frac{0.5}{100}$.

</details>

**4.** Un tanque tiene 300 mg en 60 L. Entran 6 mg por minuto y el agua se **evapora** a 1 L por minuto. ¿A qué ritmo cambia la concentración?

```r
respuesta <- NA
comprobar("3.3-d", respuesta)
```

### Reto

**5.** En el problema 2, suma las sensibilidades de $D$, $V$ y $CL$. ¿Qué obtienes? Explica qué le pasa a la concentración si las tres cantidades aumentan en el mismo porcentaje, y qué dice eso sobre dosificar según el tamaño del paciente.

## Para cerrar

Elige un cálculo que hagas a menudo en el laboratorio. ¿Qué medición le aporta más error? ¿Cómo lo comprobarías con derivadas?
