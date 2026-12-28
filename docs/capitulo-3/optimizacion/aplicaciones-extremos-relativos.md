---
title: "3.5.2 Aplicaciones de extremos relativos"
sidebar_label: "3.5.2 Aplicaciones de extremos relativos"
description: Cinco problemas de química farmacéutica resueltos con derivadas parciales y la matriz hessiana.
---

Todos los problemas de esta sección se resuelven con las mismas dos herramientas: las derivadas parciales para **encontrar** los puntos críticos y la matriz hessiana para **clasificarlos**.

## El plan de trabajo

1. **Nombra las variables** y escribe la función que quieres maximizar o minimizar.
2. **Iguala a cero las parciales**, $f_x = 0$ y $f_y = 0$, y resuelve.
3. **Escribe la matriz hessiana** y evalúala en cada punto crítico:

$$
H = \begin{pmatrix} f_{xx} & f_{xy}\\ f_{xy} & f_{yy}\end{pmatrix}, \qquad \Delta = \det H = f_{xx}f_{yy} - f_{xy}^2.
$$

4. **Clasifica:** mínimo si $\Delta>0$ y $f_{xx}>0$; máximo si $\Delta>0$ y $f_{xx}<0$; silla si $\Delta<0$.
5. **Interpreta** el resultado con sus unidades.

Esta función hace los pasos 3 y 4. Ejecútala primero: se usa en toda la página.

```r
hessiana <- function(f, x, y) {
  ev <- function(e) eval(e, list(x = x, y = y))
  H <- matrix(c(ev(D(D(f, "x"), "x")), ev(D(D(f, "x"), "y")),
                ev(D(D(f, "y"), "x")), ev(D(D(f, "y"), "y"))), 2)
  delta <- H[1, 1] * H[2, 2] - H[1, 2]^2
  tipo  <- if (delta < 0) "silla" else if (delta == 0) "no decide" else if (H[1, 1] > 0) "mínimo" else "máximo"
  cat("gradiente:", round(c(ev(D(f, "x")), ev(D(f, "y"))), 6), "\n")
  print(H)
  cat("Delta =", delta, ":", tipo, "\n\n")
}
hessiana(quote(x^2 + 3 * x * y + y^2), 0, 0)      # el ejercicio 2 de 3.5.1
```

## 1. Una tableta que se desintegra más rápido

El tiempo de desintegración depende del porcentaje de desintegrante $q$ y de la fuerza de compresión $F$, en kN. Con las variables codificadas $x = \dfrac{q-4}{2}$ y $y = \dfrac{F-10}{4}$, el tiempo en minutos es

$$
T(x,y) = 4 - 1.25x + 0.75y + 1.5x^2 + y^2 + 0.5xy.
$$

**Puntos críticos:**

$$
\begin{aligned}T_x &= -1.25 + 3x + 0.5y = 0\\ T_y &= 0.75 + 0.5x + 2y = 0\end{aligned}
\;\Longrightarrow\; x = 0.5,\;\; y = -0.5.
$$

**Hessiana:**

$$
H = \begin{pmatrix}3 & 0.5\\ 0.5 & 2\end{pmatrix}, \qquad \Delta = 6 - 0.25 = 5.75>0, \quad T_{xx} = 3>0.
$$

Es un **mínimo**. Corresponde a 5 % de desintegrante y 8 kN, con un tiempo de 3.5 minutos.

```r
Tiempo <- quote(4 - 1.25 * x + 0.75 * y + 1.5 * x^2 + y^2 + 0.5 * x * y)
p <- solve(matrix(c(3, 0.5, 0.5, 2), 2), c(1.25, -0.75))
c(desintegrante = 4 + 2 * p[1], fuerza = 10 + 4 * p[2],
  minutos = eval(Tiempo, list(x = p[1], y = p[2])))
hessiana(Tiempo, p[1], p[2])
```

### La hessiana también mide la tolerancia

Cerca del óptimo el gradiente es cero, así que el cambio depende solo de las segundas derivadas:

$$
\Delta T \approx \tfrac12\left(T_{xx}\,h^2 + 2T_{xy}\,hk + T_{yy}\,k^2\right).
$$

Si el desintegrante se desvía 1 %, es decir, $h = 0.5$ y $k = 0$, el tiempo aumenta $\frac12(3)(0.25) = 0.375$ minutos.

**Interpreta:** ¿qué variable hay que controlar con más cuidado en la planta? Compara $T_{xx}$ con $T_{yy}$ y recuerda que una unidad de $x$ son 2 % y una de $y$ son 4 kN.

## 2. Una caja con la base reforzada

Una caja cerrada debe contener 3000 cm³. El cartón de la base y de la tapa cuesta 3 pesos por cm², y el de los lados, 1 peso por cm². Con base $x\times y$, la altura es $\dfrac{3000}{xy}$ y el costo queda

$$
C(x,y) = 6xy + \frac{6000}{x} + \frac{6000}{y}.
$$

**Puntos críticos:** $C_x = 6y - \dfrac{6000}{x^2} = 0$ y $C_y = 6x - \dfrac{6000}{y^2} = 0$. Entonces $x^2y = xy^2 = 1000$, y resulta $x = y = 10$, con altura 30 cm.

**Hessiana:** $C_{xx} = \dfrac{12000}{x^3}$, $C_{yy} = \dfrac{12000}{y^3}$ y $C_{xy} = 6$. En $(10,10)$:

$$
H = \begin{pmatrix}12 & 6\\ 6 & 12\end{pmatrix}, \qquad \Delta = 144 - 36 = 108>0.
$$

Es un **mínimo**, con un costo de 1800 pesos.

```r
Costo <- quote(6 * x * y + 6000 / x + 6000 / y)
hessiana(Costo, 10, 10)

s <- seq(5, 20, length.out = 60)
par_libro()
contour(s, s, outer(s, s, function(x, y) eval(Costo)), levels = c(1810, 1850, 1900, 2000, 2200, 2500, 3000),
        lwd = 2, col = "#0f6b5c", asp = 1, xlab = "Largo (cm)", ylab = "Ancho (cm)", main = "Costo de la caja (pesos)")
points(10, 10, pch = 19, cex = 1.6, col = "#b4570b")
```

**Interpreta:** la caja óptima es alta y angosta. ¿Qué pasaría con la forma si la base costara lo mismo que los lados?

## 3. ¿Conviene combinar dos fármacos?

El beneficio neto de administrar $x$ mg de un fármaco y $y$ mg de otro, descontados los efectos adversos, se modela como

$$
B(x,y) = 13x + 11y - x^2 - y^2 - c\,xy,
$$

donde $c$ mide cuánto se estorban entre sí.

**Predice:** si la interferencia es muy fuerte, ¿seguirá siendo buena idea mezclarlos?

```recorrido interaccion
## Interferencia leve
Con $c = 1$ la superficie es una cima. El mejor punto es $(5, 3)$ mg, con beneficio 49.

> Se dibuja solo la zona con beneficio positivo.
## Lo que dice la hessiana
$H = \begin{pmatrix}-2&-1\\-1&-2\end{pmatrix}$. Como $\Delta = 3>0$ y $B_{xx}<0$, es un máximo.
## Interferencia fuerte
Con $c = 3$ el punto crítico es una **silla**. Combinar en esa proporción es peor que usar un solo fármaco.
## Hazlo tú
Mueve $c$. ¿En qué valor cambia de signo $\Delta$?
```

La hessiana no depende del punto, solo de $c$:

$$
H = \begin{pmatrix}-2 & -c\\ -c & -2\end{pmatrix}, \qquad \Delta = 4 - c^2.
$$

- Con $c = 1$: $\Delta = 3$ y el punto crítico es un **máximo**, $(5,3)$.
- Con $c = 3$: $\Delta = -5$ y el punto crítico, $(1.4,\,3.4)$, es una **silla** con beneficio 27.8. Solo con el primer fármaco, $x = 6.5$, el beneficio es 42.25.

```r
leve   <- quote(13 * x + 11 * y - x^2 - y^2 - 1 * x * y)
fuerte <- quote(13 * x + 11 * y - x^2 - y^2 - 3 * x * y)
hessiana(leve, 5, 3)
hessiana(fuerte, 1.4, 3.4)

c(combinados = eval(leve, list(x = 5, y = 3)),
  silla = eval(fuerte, list(x = 1.4, y = 3.4)), solo_el_primero = eval(fuerte, list(x = 6.5, y = 0)))
```

**Interpreta:** quien solo iguale el gradiente a cero recomendaría $(1.4,\,3.4)$ en el segundo caso. ¿Qué paso le faltó?

## 4. Las formas de una molécula

Una molécula flexible cambia de forma al girar sus enlaces. Su energía, en kJ/mol, se modela con dos coordenadas de giro:

$$
E(x,y) = 10\left(x^4 - 2x^2 + y^2 + 1\right).
$$

**Puntos críticos:** $E_x = 40x(x^2-1) = 0$ y $E_y = 20y = 0$. Hay **tres**: $(-1,0)$, $(0,0)$ y $(1,0)$.

**Hessiana:** $E_{xx} = 120x^2 - 40$, $E_{yy} = 20$ y $E_{xy} = 0$.

| Punto | $E_{xx}$ | $\Delta$ | Clasificación | Energía | Significado químico |
| --- | --- | --- | --- | --- | --- |
| $(\pm1, 0)$ | 80 | 1600 | Mínimo | 0 | Conformación estable |
| $(0, 0)$ | −40 | −800 | Silla | 10 | Estado de transición |

Aquí la silla no es un estorbo: es la respuesta. Para pasar de una forma estable a la otra, la molécula cruza el punto más bajo de la barrera, que es una silla. La diferencia de 10 kJ/mol es la **barrera de energía**.

```r
E <- quote(10 * (x^4 - 2 * x^2 + y^2 + 1))
for (a in c(-1, 0, 1)) hessiana(E, a, 0)

x <- seq(-1.6, 1.6, length.out = 45)
y <- seq(-1.1, 1.1, length.out = 45)
z <- outer(x, y, function(x, y) eval(E))
par(mfrow = c(1, 2), mar = c(4, 4, 2, 1))
persp(x, y, z, theta = 25, phi = 40, col = "#8fc7ba", border = "#0f6b5c", main = "Energía")
contour(x, y, z, levels = c(2, 5, 10, 15, 20), lwd = 2, col = "#0f6b5c", xlab = "x", ylab = "y", main = "Mapa de energía")
points(c(-1, 1), c(0, 0), pch = 19, col = "#4b5fa8")
points(0, 0, pch = 17, cex = 1.3, col = "#b4570b")
par(mfrow = c(1, 1))
```

**Interpreta:** en el mapa, ¿cómo se distinguen los mínimos de la silla mirando solo las curvas de nivel?

## 5. Extraer un principio activo

En la extracción a partir de una planta, el rendimiento depende del tiempo $x$, en horas, y de la relación solvente/planta $y$. Más tiempo extrae más, pero también degrada el compuesto:

$$
f(x,y) = 300\,x\,y\,e^{-\frac x2 - y}, \qquad x, y>0.
$$

**Puntos críticos:** por la regla del producto,

$$
f_x = 300\,y\,e^{-\frac x2-y}\left(1-\frac x2\right) = 0, \qquad
f_y = 300\,x\,e^{-\frac x2-y}(1-y) = 0
\;\Longrightarrow\; x = 2,\;\; y = 1.
$$

**Hessiana:** en $(2,1)$, con $f = 600e^{-2} \approx 81.2$, queda

$$
H = \begin{pmatrix}-\frac f4 & 0\\ 0 & -f\end{pmatrix}, \qquad \Delta = \frac{f^2}{4}>0, \quad f_{xx}<0.
$$

Es un **máximo**: 2 horas, relación 1 y rendimiento de 81.2 %.

```r
Rend <- quote(300 * x * y * exp(-x / 2 - y))
eval(Rend, list(x = 2, y = 1))
hessiana(Rend, 2, 1)
```

### Cuando no se puede despejar

Aquí las ecuaciones se resolvieron a mano. Si no fuera posible, el **método de Newton** usa la hessiana para acercarse al punto crítico. En cada paso resuelve un sistema lineal:

$$
H\,\mathbf{d} = -\nabla f, \qquad \text{nuevo punto} = \text{punto} + \mathbf{d}.
$$

```r
newton <- function(f, p, pasos = 6) {
  for (i in seq_len(pasos)) {
    ev <- function(e) eval(e, list(x = p[1], y = p[2]))
    g <- c(ev(D(f, "x")), ev(D(f, "y")))
    H <- matrix(c(ev(D(D(f, "x"), "x")), ev(D(D(f, "x"), "y")),
                  ev(D(D(f, "y"), "x")), ev(D(D(f, "y"), "y"))), 2)
    p <- p + solve(H, -g)
    cat("paso", i, ":", format(round(p, 6), nsmall = 6), "\n")
  }
  invisible(p)
}
newton(Rend, c(1.5, 0.8))
```

Newton busca **cualquier** punto crítico: mínimo, máximo o silla. Al terminar hay que clasificarlo.

**Interpreta:** cambia el punto inicial por `c(0.2, 0.1)`. ¿A dónde llega? Usa `hessiana(Rend, 0, 0)` para saber qué encontró.

:::warning Errores frecuentes
- **Dar por óptimo todo punto crítico.** En el problema 3, eso lleva a la peor decisión.
- **Evaluar la hessiana en un punto cualquiera.** Se evalúa en el punto crítico.
- **Mirar solo $f_{xx}$ y $f_{yy}$.** Con $c = 3$ las dos son negativas y aun así hay una silla: decide $f_{xy}$.
- **Olvidar deshacer la codificación.** El laboratorio necesita porcentaje y kN, no $x$ y $y$.
:::

## Practica

### Base

**1.** El costo de operar un equipo es $C(x,y) = xy + \dfrac8x + \dfrac8y$, con $x,y>0$. Halla el punto crítico y el valor de $\Delta$ allí. Escribe $x$, $y$ y $\Delta$.

```r
respuesta <- c(NA, NA, NA)
comprobar("3.5.2-a", respuesta)
```

**2.** La energía de una molécula es $E(x,y) = x^3 - 3x + y^2$. ¿Cuál es la barrera, es decir, la diferencia de energía entre la silla y el mínimo?

```r
respuesta <- NA
comprobar("3.5.2-b", respuesta)
```

<details>
<summary>Pista</summary>

Los puntos críticos son $(1,0)$ y $(-1,0)$. Clasifícalos con $E_{xx} = 6x$ y $E_{yy} = 2$.

</details>

### Ampliación

**3.** Un producto se vende en jarabe y en tabletas. Con $x$ y $y$ en cientos de unidades, la ganancia es $G = 50x + 40y - x^2 - y^2 - xy$, en miles de pesos. ¿Cuánto conviene producir y cuál es la ganancia? Escribe $x$, $y$ y $G$, y confirma con la hessiana que es un máximo.

```r
respuesta <- c(NA, NA, NA)
comprobar("3.5.2-c", respuesta)
```

**4.** En el problema de la tableta, ¿cuánto aumenta el tiempo si $x$ y $y$ se desvían $0.2$ cada una, en el mismo sentido? Usa la hessiana.

```r
respuesta <- NA
comprobar("3.5.2-d", respuesta)
```

### Reto

**5.** Repite el problema de la caja si la base y la tapa cuestan $p$ veces lo que cuestan los lados. Demuestra que la altura óptima es $p$ veces el lado de la base y que el punto crítico siempre es un mínimo.

<details>
<summary>Pista</summary>

El costo es $C = 2pxy + \dfrac{2V}{x} + \dfrac{2V}{y}$. En el punto crítico, $C_{xx} = C_{yy} = 4p$ y $C_{xy} = 2p$.

</details>

## Para cerrar

En los problemas 3 y 4 apareció una silla. En uno era una mala decisión y en el otro era la respuesta. Explica la diferencia.
