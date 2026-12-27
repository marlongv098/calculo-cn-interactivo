---
title: "3.1 Funciones de varias variables"
sidebar_label: "3.1 Funciones de varias variables"
description: Dominio, superficies, curvas de nivel, límites y continuidad, con R.
---

Muchos medicamentos oncológicos se dosifican según la **superficie corporal** del paciente. La fórmula de Mosteller la estima, en m², a partir del peso $w$ en kg y la estatura $h$ en cm:

$$
S(w, h) = \sqrt{\frac{w\,h}{3600}}.
$$

Hacen falta **dos** datos para obtener un resultado. $S$ es una función de dos variables.

**Predice:** ¿pueden dos personas con peso y estatura diferentes recibir exactamente la misma dosis?

```recorrido niveles
## Un paciente es un punto
Cada paciente ocupa un punto del plano: su peso y su estatura. A cada punto le corresponde un número, $S$.
## Fija una variable
Con la estatura fija en 165 cm queda una función de una sola variable. Sabes graficarla y derivarla.
## Una curva de nivel
Todos los puntos de esta curva tienen $S = 1.66$ m². Son pacientes distintos con la **misma dosis**.
## El mapa completo
Varias curvas de nivel describen la función sin salir del plano, como un mapa de relieve.

> Dos curvas de nivel distintas nunca se cruzan: un punto tendría dos valores.
## Hazlo tú
Cambia el peso con la estatura fija. Mira cómo varían $S$ y una dosis de 75 mg/m².
```

## Definición y dominio

Una función $f$ de dos variables asigna a cada pareja $(x, y)$ de un conjunto $D\subseteq\mathbb{R}^2$ **un único** número $f(x,y)$.

- El **dominio** $D$ es el conjunto de parejas permitidas.
- El **rango** es el conjunto de valores que toma la función.

El dominio puede venir de la fórmula o del problema. En $S(w,h)$ la fórmula admite dos números negativos, pero el contexto exige $w>0$ y $h>0$.

### Ejemplo 1. Hallar un dominio

Para $f(x,y) = \sqrt{9 - x^2 - y^2}$ se necesita $x^2+y^2 \le 9$. El dominio es el disco de radio 3 con su borde. El rango es $[0, 3]$.

Para $g(x,y) = \ln(y - x^2)$ se necesita $y > x^2$: los puntos **por encima** de la parábola, sin incluirla.

## Dos maneras de verla

La **gráfica** es la superficie de los puntos $(x, y, z)$ con $z = f(x,y)$. Las **curvas de nivel** son los puntos del plano donde $f(x,y) = c$, para distintos valores de $c$. Donde las curvas están juntas, la función cambia rápido.

```r
S <- function(w, h) sqrt(w * h / 3600)       # m^2, con w en kg y h en cm
S(60, 165)

w <- seq(40, 110, length.out = 30)
h <- seq(140, 200, length.out = 30)
z <- outer(w, h, S)                          # evalúa S en todas las parejas

par(mfrow = c(1, 2), mar = c(4, 4, 2, 1))
persp(w, h, z, theta = -35, phi = 25, col = "#8fc7ba", border = "#0f6b5c",
      xlab = "Peso", ylab = "Estatura", zlab = "S", main = "Superficie")
contour(w, h, z, col = "#0f6b5c", lwd = 2, xlab = "Peso (kg)", ylab = "Estatura (cm)",
        main = "Curvas de nivel")
par(mfrow = c(1, 1))
```

Cambia `theta` para girar la superficie.

### Ejemplo 2. Reconocer curvas de nivel

| Función | Curvas $f = c$ | Forma de la superficie |
| --- | --- | --- |
| $2x + 3y$ | Rectas paralelas | Plano |
| $x^2 + y^2$ | Círculos de radio $\sqrt c$ | Cuenco |
| $x^2 - y^2$ | Hipérbolas; dos rectas si $c = 0$ | Silla de montar |

## Más de dos variables

La concentración de un fármaco tras una inyección rápida depende de la dosis $D$, el volumen de distribución $V$, la depuración $CL$ y el tiempo $t$:

$$
C(D, V, CL, t) = \frac{D}{V}\,e^{-\frac{CL}{V}t}.
$$

No se puede dibujar completa: harían falta cinco ejes. Se estudia fijando algunas variables, como hiciste con la estatura.

```r
conc <- function(D, V, CL, t) D / V * exp(-CL / V * t)

# Dos pacientes con la misma dosis y distinta depuración
t <- seq(0, 24, by = 0.5)
par_libro()
plot(t, conc(500, 40, 6, t), type = "l", lwd = 3, col = "#0f6b5c",
     xlab = "Tiempo (h)", ylab = "Concentración (mg/L)", main = "Misma dosis, distinto paciente")
lines(t, conc(500, 40, 2, t), lwd = 3, col = "#b4570b", lty = 2)
legend("topright", c("CL = 6 L/h", "CL = 2 L/h"), col = c("#0f6b5c", "#b4570b"),
       lwd = 3, lty = c(1, 2), bty = "n")
```

**Interpreta:** el segundo paciente tiene insuficiencia renal. ¿Qué cambiarías en el tratamiento y por qué?

## Límites y continuidad

En una variable te acercas a un punto por dos lados. En el plano hay **infinitos caminos**. El límite existe solo si todos llevan al mismo valor.

### Ejemplo 3. Un límite que no existe

$$
\lim_{(x,y)\to(0,0)} \frac{xy}{x^2+y^2}
$$

- Por el eje $x$, con $y = 0$: el cociente es $0$.
- Por la recta $y = x$: el cociente es $\dfrac{x^2}{2x^2} = \dfrac12$.

Dos caminos dan valores distintos, así que el límite no existe.

Una función es **continua** en $(a,b)$ si el límite existe y coincide con $f(a,b)$. Los polinomios, exponenciales, raíces y cocientes son continuos en el interior de su dominio.

```r
f <- function(x, y) x * y / (x^2 + y^2)
paso <- 10^-(1:4)
data.frame(paso, eje_x = f(paso, 0), recta_y_x = f(paso, paso), recta_y_2x = f(paso, 2 * paso))
```

:::warning Errores frecuentes
- **Concluir que un límite existe tras probar dos caminos.** Los caminos solo sirven para demostrar que **no** existe.
- **Confundir la curva de nivel con la superficie.** La curva está en el plano $xy$.
- **Olvidar el dominio del problema.** Un peso negativo no tiene sentido, aunque la fórmula lo permita.
- **Cambiar el orden de los argumentos.** `S(165, 60)` da el mismo número que `S(60, 165)` por casualidad: esa fórmula es simétrica. Con `conc()` no ocurre.
:::

## Practica

### Base

**1.** Calcula la superficie corporal de una persona de 80 kg y 180 cm.

```r
respuesta <- NA
comprobar("3.1-a", respuesta)
```

**2.** Si $C(D,t) = \dfrac{D}{40}e^{-0.25t}$, calcula $C(200, 4)$.

```r
respuesta <- NA
comprobar("3.1-b", respuesta)
```

### Ampliación

**3.** Una persona mide 150 cm y tiene $S = 1.5$ m². ¿Cuánto pesa?

```r
respuesta <- NA
comprobar("3.1-c", respuesta)
```

<details>
<summary>Pista</summary>

Eleva al cuadrado: $wh = 3600\,S^2$. Es la ecuación de una curva de nivel.

</details>

**4.** Dibuja a mano el dominio de $f(x,y) = \sqrt{x} + \ln(4 - x^2 - y^2)$.

<details>
<summary>Verifica</summary>

El semidisco derecho de radio 2: incluye el segmento del eje $y$, pero no el arco.

</details>

### Reto

**5.** Demuestra que $\dfrac{x^2y}{x^4+y^2}$ tiende a 0 por **todas** las rectas que pasan por el origen y que, aun así, no tiene límite en $(0,0)$.

<details>
<summary>Pista</summary>

Prueba con la parábola $y = x^2$.

</details>

## Para cerrar

Elige una magnitud de tu carrera que dependa de al menos tres variables. ¿Cuáles fijarías para poder graficarla?
