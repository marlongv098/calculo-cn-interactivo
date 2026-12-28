---
title: "Apéndice C. Ejercicios de ecuaciones con R"
sidebar_label: C. Ejercicios de ecuaciones
description: Seis problemas aplicados de integrales y ecuaciones diferenciales para resolver con R.
---

Seis problemas del [capítulo 1](../capitulo-1/index.md) con datos nuevos. Aquí el planteamiento es tuyo y R hace las cuentas.

| Problema | Nivel | Repasa |
| --- | --- | --- |
| C.1 ¿Cuánto fármaco recibió el cuerpo? | Base | [1.1](../capitulo-1/integracion.md) |
| C.2 ¿Cuándo se puede envasar? | Base | [1.3](../capitulo-1/aplicaciones-primer-orden.md) |
| C.3 Un tanque que se llena | Ampliación | [1.3](../capitulo-1/aplicaciones-primer-orden.md) |
| C.4 Una enzima que se satura | Ampliación | [1.2](../capitulo-1/edo-primer-orden.md) |
| C.5 Una tableta cada ocho horas | Reto | [1.5](../capitulo-1/aplicaciones-segundo-orden.md) |
| C.6 El mejor amortiguador | Reto | [1.5](../capitulo-1/aplicaciones-segundo-orden.md) |

## Cómo trabajar cada problema

1. **Plantea** en papel: variables, unidades y ecuación.
2. **Predice** el resultado antes de ejecutar.
3. **Calcula** completando la celda. Reemplaza cada `NA`.
4. **Comprueba** con `comprobar()` y por un segundo camino.
5. **Interpreta** en una frase, con unidades.

## Base

### C.1 ¿Cuánto fármaco recibió el cuerpo?

Después de una inyección se midió la concentración en plasma durante 12 horas. La exposición total es el área bajo la curva hasta que el fármaco desaparece:

$$
\text{AUC} = \int_0^{12} C\,dt + \int_{12}^{\infty} C\,dt.
$$

Calcula la primera parte con trapecios. Para la segunda, supón que desde la hora 12 la concentración decae con $k = 0.2\ \text{h}^{-1}$ y resuelve la integral a mano. ¿Cuál es el AUC total, en mg·h/L?

```r
t <- c(0, 1, 2, 4, 6, 8, 12)   # h
C <- c(50, 41, 33.6, 22.5, 15.1, 10.1, 4.5)   # mg/L
k <- 0.2   # 1/h

trapecios <- NA   # las bases son diff(t)
cola      <- NA   # el área desde la hora 12

comprobar("C.1", trapecios + cola)
```

**Interpreta:** ¿qué porcentaje del AUC se perdería si el estudio terminara a las 12 horas?

<details>
<summary>Pista</summary>

Cada trapecio mide base por altura promedio. Con `head(C, -1)` y `tail(C, -1)` obtienes las alturas de la izquierda y de la derecha. La cola es $\int_0^\infty 4.5\,e^{-ku}\,du$.

</details>

### C.2 ¿Cuándo se puede envasar?

Un jarabe sale del reactor a 90 °C y se deja en un cuarto a 22 °C. A los 15 minutos está a 56 °C. Solo se puede envasar cuando baja a 30 °C. ¿Cuántos minutos hay que esperar desde que salió del reactor?

```r
Ta <- 22; T0 <- 90

k    <- NA   # despéjala con la lectura de los 15 minutos
Temp <- function(t) NA   # escribe aquí la solución de la ecuación

espera <- NA   # usa uniroot()
comprobar("C.2", espera)
```

**Interpreta:** el turno tiene 40 minutos disponibles. ¿Qué cambiarías: la temperatura del cuarto o la de salida del reactor? Prueba ambas en el código.

<details>
<summary>Pista</summary>

La diferencia con el ambiente pasa de 68 a 34 °C en 15 minutos. Para el tiempo, busca el cero de `Temp(t) - 30` entre 0 y 200.

</details>

## Ampliación

### C.3 Un tanque que se llena

Un tanque de 160 L contiene 100 L de agua pura. Entran 5 L/min de una solución de 20 g/L y salen 3 L/min de la mezcla. ¿Qué concentración, en g/L, tiene el tanque en el momento de llenarse?

Plantea $S'(t)$, donde $S$ son los gramos de soluto, y resuélvela con el método de Euler.

```r
V      <- function(t) NA   # volumen en el minuto t
dS     <- function(t, S) NA   # lo que entra menos lo que sale, en g/min
t_final <- NA   # minuto en que se llena

h <- 0.01; t <- 0; S <- 0
while (isTRUE(t < t_final)) {
  S <- S + h * dS(t, S)
  t <- t + h
}

concentracion <- S / V(t_final)
comprobar("C.3", concentracion)
```

**Comprueba:** la ecuación es lineal. Resuélvela a mano con factor integrante y compara.

**Interpreta:** ¿por qué la concentración aún no llega a 20 g/L?

<details>
<summary>Pista</summary>

El volumen gana 2 L por minuto. La salida se lleva $3\cdot\dfrac{S}{V(t)}$ gramos por minuto.

</details>

### C.4 Una enzima que se satura

Algunos fármacos se eliminan con una enzima que se satura:

$$
C' = -\frac{V_{\max}\,C}{K_m + C}, \qquad V_{\max} = 10\ \tfrac{\text{mg}}{\text{L·h}},\quad K_m = 5\ \tfrac{\text{mg}}{\text{L}}.
$$

¿Cuántas horas tarda la concentración en bajar de 40 a 5 mg/L?

```r
Vmax <- 10; Km <- 5
rapidez <- function(C) NA   # positiva: mg/L que se eliminan por hora

# La ecuación es separable: dt = -dC / rapidez(C)
tiempo <- NA   # usa integrate()
comprobar("C.4", tiempo)
```

**Comprueba:** resuelve la integral a mano, o avanza con pasos de Euler hasta llegar a 5 mg/L.

**Interpreta:** calcula también el tiempo para bajar de 80 a 40 mg/L. En una eliminación de primer orden, cada reducción a la mitad tarda lo mismo. ¿Ocurre aquí?

<details>
<summary>Pista</summary>

`integrate(f, a, b)$value` da el número. Integra $\dfrac{1}{\text{rapidez}}$ desde 5 hasta 40.

</details>

## Reto

### C.5 Una tableta cada ocho horas

La tableta de 500 mg de la sección 1.5 produce, con una sola toma,

$$
C(t) = 12\left(e^{-0.2t} - e^{-1.2t}\right)\ \text{mg/L}.
$$

Si se toma cada 8 horas, las curvas se suman. Cuando el tratamiento se estabiliza, ¿cuáles son la concentración máxima y la mínima? Escríbelas en ese orden.

```r
una   <- function(t) ifelse(t < 0, 0, 12 * (exp(-0.2 * t) - exp(-1.2 * t)))
tomas <- seq(0, 88, by = 8)

total <- function(t) NA   # suma de las curvas desplazadas
t     <- seq(80, 88, by = 0.01)   # último intervalo, ya estable

# par_libro(); plot(...)   # dibuja los cuatro días

respuesta <- c(NA, NA)
comprobar("C.5", respuesta)
```

**Interpreta:** el fármaco es útil por encima de 4 mg/L y tóxico por encima de 12 mg/L. ¿El esquema es adecuado? Propón otro intervalo o dosis y muéstralo con una gráfica.

<details>
<summary>Pista 1</summary>

Para un solo instante, `sum(una(t - tomas))`. Para muchos, usa `sapply()`.

</details>

<details>
<summary>Pista 2</summary>

La mínima ocurre justo antes de la siguiente toma.

</details>

### C.6 El mejor amortiguador

El platillo de una balanza cumple $0.5\,x'' + b\,x' + 8\,x = 0$. Se desplaza 5 mm y se suelta. La lectura se acepta cuando el platillo queda a menos de 0.1 mm del equilibrio y **ya no vuelve a salir** de esa franja.

En 1.5 viste que $b = 4$ es el amortiguamiento crítico. ¿Existe otro valor de $b$ con el que la lectura esté lista antes? Halla el mejor, con dos decimales.

```r
x <- function(t, b) {
  s <- b / (2 * 0.5); D <- s^2 - 8 / 0.5
  if (abs(D) < 1e-9) return(5 * (1 + s * t) * exp(-s * t))
  if (D > 0) {
    r1 <- -s + sqrt(D); r2 <- -s - sqrt(D)
    return(5 * (r1 * exp(r2 * t) - r2 * exp(r1 * t)) / (r1 - r2))
  }
  w <- sqrt(-D)
  5 * exp(-s * t) * (cos(w * t) + s / w * sin(w * t))
}

t      <- seq(0, 6, by = 0.001)
espera <- function(b) NA   # último instante fuera de la franja
b      <- seq(2, 6, by = 0.01)

# Calcula la espera para cada b y dibuja el resultado

mejor <- NA
comprobar("C.6", mejor)
```

**Interpreta:** ¿por qué dejar que el platillo se pase un poco del equilibrio puede ahorrar tiempo? ¿Qué ocurre con la espera si $b$ es apenas menor que el mejor valor?

<details>
<summary>Pista</summary>

El último instante fuera de la franja es `max(t[abs(x(t, b)) > 0.1])`. Después busca el menor con `which.min()`.

</details>

## Revisa tu trabajo

| Criterio | Logrado | En proceso |
| --- | --- | --- |
| Planteamiento | Defino variables, unidades y condición inicial | Uso una fórmula sin decir de dónde sale |
| Código | Se entiende y corre completo | Solo sirve para un dato |
| Comprobación | Uso un segundo camino | Confío en el primer resultado |
| Interpretación | Respondo la pregunta con unidades | Entrego solo el número |

**Para cerrar:** ¿en qué problema tu predicción estuvo más lejos del resultado? ¿Qué idea te faltaba?
