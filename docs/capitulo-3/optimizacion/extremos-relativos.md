---
title: "3.4.1 Extremos relativos de funciones"
sidebar_label: "3.4.1 Extremos relativos"
description: Puntos críticos, criterio de la segunda derivada, superficie de respuesta y mínimos cuadrados, con R.
---

El rendimiento de una síntesis depende de la temperatura y del pH. El laboratorio hizo varios ensayos y ajustó una fórmula. ¿En qué condiciones conviene trabajar?

**Predice:** si subir la temperatura ya no mejora el rendimiento y cambiar el pH tampoco, ¿seguro que estás en un máximo?

```recorrido criticos
## Un mínimo
$f = x^2+y^2$. En el origen el plano tangente es horizontal y la superficie sube en todas las direcciones.
## Un máximo
$f = -x^2-y^2$. El plano también es horizontal, pero la superficie baja en todas las direcciones.
## Un punto de silla
$f = x^2-y^2$. Es horizontal, pero sube hacia un lado y baja hacia el otro. **No es máximo ni mínimo.**
## Hazlo tú
$f = x^2 + b\,xy + y^2$. En los ejes siempre sube. ¿Para qué valores de $b$ deja de ser un mínimo?
```

## Puntos críticos

**Teorema.** Si $f$ tiene un extremo relativo en un punto interior $(a,b)$ y sus parciales existen allí, entonces $\nabla f(a,b) = (0,0)$.

**Por qué:** si fijas $y = b$, la función de una variable $f(x,b)$ también tiene un extremo en $x = a$, y su derivada $f_x(a,b)$ es cero. Lo mismo ocurre al fijar $x = a$.

Los puntos donde el gradiente es cero, o donde alguna parcial no existe, se llaman **puntos críticos**. Son candidatos, no ganadores: la silla lo demuestra.

## Criterio de la segunda derivada

En un punto crítico con segundas derivadas continuas alrededor, calcula

$$
\boxed{\;\Delta = f_{xx}\,f_{yy} - (f_{xy})^2\;}
$$

| $\Delta$ | $f_{xx}$ | Conclusión |
| --- | --- | --- |
| Positivo | Positivo | Mínimo relativo |
| Positivo | Negativo | Máximo relativo |
| Negativo | Cualquiera | Punto de silla |
| Cero | Cualquiera | El criterio no decide |

$\Delta$ es el determinante de la **matriz hessiana**, $\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}$.

### De dónde sale

Cerca del punto crítico, el cambio de $f$ es aproximadamente $\frac12\left(f_{xx}h^2 + 2f_{xy}hk + f_{yy}k^2\right)$. Si $f_{xx}\ne0$, al completar el cuadrado queda

$$
\frac{f_{xx}}{2}\left[\left(h + \frac{f_{xy}}{f_{xx}}k\right)^2 + \frac{\Delta}{f_{xx}^2}\,k^2\right].
$$

Si $\Delta>0$, el corchete es positivo y manda el signo de $f_{xx}$. Si $\Delta<0$, el corchete toma los dos signos: es una silla.

### Ejemplo 1. Hallar y clasificar

Para $f(x,y) = x^3 + y^3 - 3xy$:

$$
f_x = 3x^2 - 3y = 0, \qquad f_y = 3y^2 - 3x = 0
\;\Longrightarrow\; y = x^2,\;\; x = y^2 = x^4.
$$

Entonces $x = 0$ o $x = 1$. Los puntos críticos son $(0,0)$ y $(1,1)$. Como $f_{xx} = 6x$, $f_{yy} = 6y$ y $f_{xy} = -3$:

- En $(0,0)$: $\Delta = 0 - 9 = -9$. **Silla.**
- En $(1,1)$: $\Delta = 36 - 9 = 27$ y $f_{xx} = 6$. **Mínimo relativo**, con $f = -1$.

No es un mínimo absoluto: con $y = 0$ y $x\to-\infty$, la función baja sin límite.

```r
clasificar <- function(expr, x, y) {
  ev  <- function(e) eval(e, list(x = x, y = y))
  fxx <- ev(D(D(expr, "x"), "x")); fyy <- ev(D(D(expr, "y"), "y")); fxy <- ev(D(D(expr, "x"), "y"))
  delta <- fxx * fyy - fxy^2
  tipo <- if (delta < 0) "silla" else if (delta == 0) "no decide" else if (fxx > 0) "mínimo" else "máximo"
  cat("gradiente:", ev(D(expr, "x")), ev(D(expr, "y")), "| Delta:", delta, "|", tipo, "\n")
}
f <- quote(x^3 + y^3 - 3 * x * y)
clasificar(f, 0, 0)
clasificar(f, 1, 1)
```

## Aplicación: las mejores condiciones de reacción

Se usan variables **codificadas**: $x = \dfrac{T-60}{10}$ para la temperatura en °C y $y = \text{pH} - 7$. El modelo ajustado, en porcentaje, es

$$
R(x,y) = 70 + 10x + 3y - 4x^2 - 3y^2 + 2xy, \qquad -2\le x,y\le 2.
$$

El gradiente se anula cuando

$$
\begin{aligned}10 - 8x + 2y &= 0\\ 3 + 2x - 6y &= 0\end{aligned}
\;\Longrightarrow\; x = 1.5,\;\; y = 1.
$$

Es un sistema lineal, como los de [2.4](../../capitulo-2/sistemas-gauss-jordan.md). Aquí $\Delta = (-8)(-6) - 2^2 = 44 > 0$ y $R_{xx} = -8 < 0$: es un **máximo**, con $R = 79\,\%$.

```r
R <- function(x, y) 70 + 10 * x + 3 * y - 4 * x^2 - 3 * y^2 + 2 * x * y

optimo <- solve(matrix(c(-8, 2, 2, -6), 2), c(-10, -3))
c(temperatura = 60 + 10 * optimo[1], pH = 7 + optimo[2], rendimiento = R(optimo[1], optimo[2]))

# Contraste numérico: optim() minimiza, por eso cambiamos el signo
optim(c(0, 0), function(p) -R(p[1], p[2]))$par

x <- seq(-2, 2, length.out = 60)
par_libro()
contour(60 + 10 * x, 7 + x, outer(x, x, R), levels = c(20, 40, 50, 60, 65, 70, 74, 77, 78.5), lwd = 2,
        col = "#0f6b5c", xlab = "Temperatura (°C)", ylab = "pH", main = "Rendimiento (%)")
points(60 + 10 * optimo[1], 7 + optimo[2], pch = 19, cex = 1.6, col = "#b4570b")
```

**Interpreta:** ¿en qué dirección puedes alejarte del óptimo perdiendo menos rendimiento? Las curvas de nivel lo muestran.

## Aplicación: la recta de calibración

Para medir una concentración se prepara una curva de calibración: patrones conocidos $x_i$ y sus absorbancias $y_i$. La mejor recta $y = mx + b$ es la que minimiza la suma de los errores al cuadrado, una función de **dos** variables, $m$ y $b$:

$$
E(m,b) = \sum_{i=1}^n (y_i - mx_i - b)^2.
$$

Al igualar a cero $E_m$ y $E_b$ resulta un sistema lineal:

$$
\begin{pmatrix}\sum x_i^2 & \sum x_i\\ \sum x_i & n\end{pmatrix}
\begin{pmatrix}m\\b\end{pmatrix} =
\begin{pmatrix}\sum x_iy_i\\ \sum y_i\end{pmatrix}.
$$

```r
x <- c(2, 4, 6, 8, 10)                         # mg/L
y <- c(0.11, 0.19, 0.32, 0.40, 0.51)           # absorbancia

N <- matrix(c(sum(x^2), sum(x), sum(x), length(x)), 2)
recta <- setNames(solve(N, c(sum(x * y), sum(y))), c("m", "b"))
recta
coef(lm(y ~ x))                                # la función de R llega a lo mismo

unname((0.36 - recta["b"]) / recta["m"])       # muestra con absorbancia 0.36, en mg/L
```

**Interpreta:** ¿por qué se elevan al cuadrado los errores en lugar de solo sumarlos?

:::warning Errores frecuentes
- **Detenerse en el gradiente cero.** Falta clasificar.
- **Olvidar el cuadrado de $f_{xy}$** al calcular $\Delta$.
- **Concluir «no hay extremo» cuando $\Delta = 0$.** El criterio simplemente no informa: hay que analizar la función.
- **Dividir entre una variable** al resolver el sistema. Se pierden soluciones como $(0,0)$.
- **Confiar en un óptimo fuera del rango ensayado.** La fórmula solo se ajustó con esos datos.
:::

## Practica

### Base

**1.** Halla el punto crítico de $f(x,y) = x^2+y^2-4x+6y$.

```r
respuesta <- c(NA, NA)
comprobar("3.4.1-a", respuesta)
```

**2.** Calcula $\Delta$ para $f(x,y) = x^2+3xy+y^2$ en el origen. ¿Qué tipo de punto es?

```r
respuesta <- NA
comprobar("3.4.1-b", respuesta)
```

### Ampliación

**3.** Halla el mínimo de $f(x,y) = 2x^2+y^2-2xy-4x$. Escribe $x$, $y$ y el valor de $f$.

```r
respuesta <- c(NA, NA, NA)
comprobar("3.4.1-c", respuesta)
```

**4.** Una bandeja rectangular **sin tapa** debe contener 4000 cm³. ¿Qué largo, ancho y alto usan la menor cantidad de lámina?

```r
respuesta <- c(NA, NA, NA)
comprobar("3.4.1-d", respuesta)
```

<details>
<summary>Pista 1</summary>

El área es $xy + 2xz + 2yz$. Despeja $z = \dfrac{4000}{xy}$ para dejar dos variables.

</details>

<details>
<summary>Pista 2</summary>

Queda $A(x,y) = xy + \dfrac{8000}{y} + \dfrac{8000}{x}$. De $A_x = 0$ sale $x^2y = 8000$.

</details>

### Reto

**5.** Las funciones $x^4+y^4$, $\;-x^4-y^4$ y $\;x^4-y^4$ tienen $\Delta = 0$ en el origen. Clasifica cada una sin usar el criterio.

## Para cerrar

¿Por qué no basta con comprobar que la función sube en la dirección de los dos ejes? Usa lo que viste al mover $b$.
