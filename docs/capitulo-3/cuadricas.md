---
title: "3.3 Cuádricas y aplicaciones"
sidebar_label: "3.3 Cuádricas y aplicaciones"
description: Trazas, clasificación de superficies cuádricas y aplicaciones en agitación, partículas y óptica.
---

Cuando un tanque de jarabe gira a velocidad constante, el líquido sube por la pared y baja en el centro. Si gira demasiado rápido, se derrama o deja el fondo al descubierto. La superficie del líquido tiene una forma precisa: es un **paraboloide**, una de las superficies cuádricas.

**Predice:** si cortas esa superficie con un plano horizontal, ¿qué curva aparece? ¿Y con un plano vertical que pase por el eje?

```recorrido trazas
## La superficie
$z = \frac{x^2}{4} + y^2$ es un **paraboloide elíptico**. Usa el control para girarlo.
## Corte con y = 0
Queda $z = \frac{x^2}{4}$, una parábola abierta.
## Corte con x = 0
Queda $z = y^2$, una parábola más cerrada.
## Corte horizontal
En $z = c$ queda la elipse $\frac{x^2}{4} + y^2 = c$. Cambia la altura: ¿qué pasa cuando $c$ llega a 0?
```

## Qué es una cuádrica

Es el conjunto de puntos $(x,y,z)$ que cumplen una ecuación de segundo grado en tres variables. Las curvas que resultan de cortarla con planos se llaman **trazas**. El método para reconocerla es siempre el mismo:

1. Haz $z = c$, luego $y = 0$ y luego $x = 0$.
2. Identifica cada curva: elipse, parábola, hipérbola o rectas.
3. Une las piezas.

## Las formas principales

| Nombre | Ecuación | Cómo reconocerla |
| --- | --- | --- |
| Elipsoide | $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2} = 1$ | Tres cuadrados positivos |
| Paraboloide elíptico | $z = \frac{x^2}{a^2}+\frac{y^2}{b^2}$ | Una variable sin cuadrado |
| Paraboloide hiperbólico | $z = \frac{x^2}{a^2}-\frac{y^2}{b^2}$ | Lo anterior, con signos opuestos |
| Cono | $\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2} = 0$ | Un signo menos, igual a **0** |
| Hiperboloide de una hoja | $\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2} = 1$ | Un signo menos, igual a **1** |
| Hiperboloide de dos hojas | $\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2} = -1$ | Un signo menos, igual a **−1** |
| Cilindro elíptico | $\frac{x^2}{a^2}+\frac{y^2}{b^2} = 1$ | Falta una variable |

```recorrido galeria
## Elipsoide
$\frac{x^2}{4}+\frac{y^2}{1}+\frac{z^2}{2.25} = 1$. Todas sus trazas son elipses. Si los tres semiejes son iguales, es una esfera.
## Cilindro elíptico
$\frac{x^2}{4}+y^2 = 1$. Como no aparece $z$, la misma elipse se repite a cualquier altura.
## Paraboloide hiperbólico
$z = \frac{x^2}{2} - \frac{y^2}{2}$. Sube en una dirección y baja en la otra. La reconocerás en 3.4.1 como **punto de silla**.
```

### Una familia que cambia de forma

Las tres superficies con un signo menos son miembros de la misma familia, $x^2+y^2-z^2 = k$:

```recorrido familia
## k = 1: una hoja
En $z = 0$ hay un círculo de radio 1. La superficie es una sola pieza, con cintura.
## k = 0: el cono
La cintura se cerró en un punto. Las trazas verticales por el eje son dos rectas.
## k = −1: dos hojas
En $z = 0$ se pediría $x^2+y^2 = -1$, imposible. La superficie se separó en dos piezas.
## Hazlo tú
Recorre los valores de $k$. ¿Qué indica su signo?
```

### Ejemplo 1. Completar cuadrados

Clasifica $x^2 + 4y^2 - z^2 - 2x + 8y + 4 = 0$.

$$
(x-1)^2 - 1 + 4(y+1)^2 - 4 - z^2 + 4 = 0
\;\Longrightarrow\;
(x-1)^2 + 4(y+1)^2 - z^2 = 1.
$$

Es un **hiperboloide de una hoja** con centro en $(1,-1,0)$. Sin completar cuadrados, el 4 del final podría hacerte pensar otra cosa.

## Aplicaciones

### Un tanque que gira

Con velocidad angular constante $\omega$, y cuando el líquido ya gira como un bloque, su superficie es

$$
z = z_0 + \frac{\omega^2}{2g}\,(x^2+y^2).
$$

El desnivel entre la pared, a distancia $R$, y el centro es $H = \dfrac{\omega^2R^2}{2g}$. El volumen bajo un paraboloide es la mitad del cilindro que lo contiene. Por eso, respecto al nivel en reposo, el líquido **sube $H/2$ en la pared y baja $H/2$ en el centro**.

```r
g <- 9.81          # m/s^2
R <- 0.30          # radio del tanque, m
omega <- 5         # rad/s
reposo <- 0.40     # nivel en reposo, m

H <- omega^2 * R^2 / (2 * g)
c(rpm = omega * 60 / (2 * pi), desnivel = H, pared = reposo + H / 2, centro = reposo - H / 2)

x <- seq(-R, R, length.out = 100)
par_libro()
plot(x, reposo - H / 2 + omega^2 * x^2 / (2 * g), type = "l", lwd = 3, col = "#0f6b5c",
     ylim = c(0, 0.6), xlab = "Distancia al eje (m)", ylab = "Altura (m)", main = "Corte vertical del tanque")
abline(h = reposo, lty = 3)
```

**Interpreta:** si el tanque mide 50 cm de alto, ¿a qué velocidad empezaría a derramarse?

:::note Este modelo tiene límites
Describe un recipiente que gira completo. Con un agitador de paletas, el vórtice real depende también de la viscosidad y de los deflectores.
:::

### El tamaño de una partícula

Muchas partículas se aproximan con un elipsoide de semiejes $a$, $b$ y $c$, cuyo volumen es $V = \frac43\pi abc$. En granulometría se informa el **diámetro equivalente**, el de la esfera con igual volumen:

$$
\frac43\pi\left(\frac d2\right)^3 = \frac43\pi abc \;\Longrightarrow\; d = 2\sqrt[3]{abc}.
$$

```r
semiejes <- c(3, 2, 2)      # micrómetros
c(volumen = 4 / 3 * pi * prod(semiejes), diametro_eq = 2 * prod(semiejes)^(1 / 3))
```

### Un espejo que concentra la luz

Los espejos parabólicos reflejan los rayos paralelos al eje hacia un solo punto, el **foco**. En $z = \dfrac{x^2+y^2}{4p}$, el foco está a distancia $p$ del vértice. Se usan en espectrofotómetros, telescopios y antenas.

Un espejo de 12 cm de diámetro y 3 cm de profundidad cumple $3 = \dfrac{6^2}{4p}$, de donde $p = 3$ cm.

## Dibujarlas en R

`persp()` necesita $z$ como función de $x$ y $y$. Un cono u otra superficie con dos valores de $z$ se dibuja por partes, o con sus trazas:

```r
x <- seq(-3, 3, length.out = 120)
y <- x

par(mfrow = c(1, 3), mar = c(4, 4, 3, 1))
for (k in c(1, 0, -1)) {
  # Traza y = 0 de x^2 + y^2 - z^2 = k
  contour(x, y, outer(x, y, function(x, z) x^2 - z^2), levels = k, drawlabels = FALSE,
          lwd = 3, col = "#0f6b5c", asp = 1, xlab = "x", ylab = "z", main = paste("k =", k))
}
par(mfrow = c(1, 1))
```

:::warning Errores frecuentes
- **Clasificar antes de completar cuadrados** o de dejar un 1, un 0 o un −1 al otro lado.
- **Confundir $a$ con $a^2$.** En $\frac{x^2}{9}$ el semieje es 3.
- **Llamar cilindro solo al circular.** Cualquier ecuación en la que falte una variable da un cilindro.
- **Decir que el cono es un hiperboloide.** Es el caso límite entre los dos.
:::

## Practica

### Base

**1.** Halla los semiejes, en el orden $x, y, z$, del elipsoide $4x^2 + 9y^2 + 36z^2 = 36$.

```r
respuesta <- c(NA, NA, NA)
comprobar("3.3-a", respuesta)
```

**2.** ¿Qué radio tiene la traza de $x^2+y^2-z^2 = 16$ en el plano $z = 3$?

```r
respuesta <- NA
comprobar("3.3-b", respuesta)
```

### Ampliación

**3.** Halla el centro y el radio de la esfera $x^2+y^2+z^2-4x+6y-2z = 11$. Escribe los cuatro números.

```r
respuesta <- c(NA, NA, NA, NA)
comprobar("3.3-c", respuesta)
```

**4.** Un tanque de 0.2 m de radio gira y presenta un desnivel de 0.1 m entre la pared y el centro. ¿Cuál es su velocidad angular, en rad/s? Usa $g = 9.81$.

```r
respuesta <- NA
comprobar("3.3-d", respuesta)
```

<details>
<summary>Pista</summary>

Despeja $\omega$ de $H = \dfrac{\omega^2R^2}{2g}$.

</details>

### Reto

**5.** Clasifica $x^2 + 4y^2 - z^2 - 2x + 8y + m = 0$ según el valor de $m$.

<details>
<summary>Verifica</summary>

Queda $(x-1)^2+4(y+1)^2-z^2 = 5-m$. Una hoja si $m<5$, cono si $m = 5$ y dos hojas si $m>5$.

</details>

## Para cerrar

¿Qué información te dan las trazas que no se ve en un dibujo de la superficie?
