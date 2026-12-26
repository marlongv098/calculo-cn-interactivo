---
title: "1.5 Aplicaciones de segundo orden"
sidebar_label: "1.5 Aplicaciones de segundo orden"
description: Absorción por vía oral, modelo de dos compartimentos y oscilaciones amortiguadas como ecuaciones homogéneas de segundo orden.
---

Tras una inyección intravenosa, la concentración solo baja. Tras una tableta, **sube, llega a un máximo y luego baja**. Una ecuación de primer orden como $C' = -kC$ no puede producir esa forma. Una de segundo orden sí.

## Dosis por vía oral

El fármaco pasa del intestino a la sangre con constante de absorción $k_a$, y de la sangre se elimina con constante $k$. Sea $G$ la cantidad por absorber y $C$ la concentración en plasma:

$$
G' = -k_a\,G, \qquad C' = \frac{k_a}{V}\,G - k\,C.
$$

**Predice:** si la absorción fuera el doble de rápida, ¿el máximo llegaría antes o después? ¿Sería más alto o más bajo?

```recorrido oral
## El depósito se vacía
La cantidad por absorber decae de forma exponencial. Se muestra dividida entre $V$ para usar las mismas unidades.
## Entra y sale a la vez
Al principio entra más de lo que se elimina y $C$ sube. Después domina la eliminación y $C$ baja.
## Dos exponenciales
La curva es la **diferencia** de dos exponenciales. Cada una corresponde a una raíz de la ecuación característica.

> La exponencial rápida desaparece pronto. La lenta gobierna el final.
## Hazlo tú
Cambia $k_a$. Fíjate en qué pasa con el máximo cuando la absorción es más lenta, y prueba $k_a = 0.2$, igual a $k$.
```

### De dos ecuaciones a una

Derivamos la segunda ecuación y usamos $G' = -k_aG$. Como $\dfrac{k_a}{V}G = C' + kC$, la variable $G$ desaparece:

$$
C'' = -k_a\,(C' + kC) - k\,C'
\quad\Longrightarrow\quad
\boxed{\,C'' + (k_a + k)\,C' + k_ak\,C = 0\,}
$$

Es homogénea, de segundo orden y con coeficientes constantes. Su característica se factoriza de inmediato:

$$
(r + k_a)(r + k) = 0 \quad\Longrightarrow\quad r_1 = -k_a,\; r_2 = -k.
$$

Al inicio no hay fármaco en sangre, y la rapidez de entrada depende de la dosis $D$ y de la fracción absorbida $F$:

$$
C(0) = 0, \qquad C'(0) = \frac{k_aFD}{V}.
$$

Con $k_a \neq k$ resulta la **ecuación de Bateman**:

$$
C(t) = \frac{F\,D\,k_a}{V\,(k_a - k)}\,\big(e^{-kt} - e^{-k_at}\big).
$$

El máximo está donde $C' = 0$:

$$
t_{\text{máx}} = \frac{\ln(k_a/k)}{k_a - k}.
$$

### Ejemplo 1. Una tableta de 500 mg

Con $D = 500$ mg, $F = 0.8$, $V = 40$ L, $k_a = 1.2\ \text{h}^{-1}$ y $k = 0.2\ \text{h}^{-1}$:

$$
C(t) = 12\,\big(e^{-0.2t} - e^{-1.2t}\big), \qquad t_{\text{máx}} = \ln 6 \approx 1.79\ \text{h}, \qquad C_{\text{máx}} \approx 6.99\ \text{mg/L}.
$$

```r
D <- 500; FA <- 0.8; V <- 40; ka <- 1.2; k <- 0.2

C <- function(t) FA * D * ka / (V * (ka - k)) * (exp(-k * t) - exp(-ka * t))

tmax_formula <- log(ka / k) / (ka - k)
maximo       <- optimize(C, c(0, 24), maximum = TRUE)
c(tmax_formula = tmax_formula, tmax_R = maximo$maximum, Cmax = maximo$objective)
```

```r
# ¿Cuánto tiempo permanece por encima de 4 mg/L?
minimo <- 4
inicio <- uniroot(function(t) C(t) - minimo, c(0, tmax_formula))$root
fin    <- uniroot(function(t) C(t) - minimo, c(tmax_formula, 24))$root

par_libro()
curve(C, 0, 24, n = 300, lwd = 3, col = "#0f6b5c", xaxt = "n", ylim = c(0, 8),
      xlab = "Tiempo (h)", ylab = "Concentración (mg/L)", main = "Tableta de 500 mg")
axis(1, at = seq(0, 24, by = 4))
abline(h = minimo, lty = 2, col = "#b4570b")
points(c(inicio, fin), c(minimo, minimo), pch = 16, cex = 1.6, col = "#b4570b")

c(inicio = inicio, fin = fin, duracion = fin - inicio)
```

Comprobamos que la fórmula sale de las dos ecuaciones originales, resolviéndolas de forma numérica:

```r
library(deSolve)

modelo <- function(t, s, p) {
  G <- s[["G"]]; C <- s[["C"]]
  list(c(G = -ka * G, C = ka * G / V - k * C))
}
num <- ode(y = c(G = FA * D, C = 0), times = c(0, 1, 2, 4, 8, 12), func = modelo, parms = NULL)

data.frame(hora = num[, "time"], deSolve = round(num[, "C"], 4),
           formula = round(C(num[, "time"]), 4))
```

### ¿Y si las dos constantes son iguales?

Si $k_a = k$, la fórmula de Bateman divide entre cero. No falla el modelo: es el **caso de la raíz doble**. La solución es

$$
C(t) = \frac{FD\,k}{V}\;t\,e^{-kt}, \qquad t_{\text{máx}} = \frac1k.
$$

## Dos compartimentos

Algunos fármacos se reparten entre la sangre y los tejidos antes de eliminarse. Sean $A_1$ la cantidad en sangre y $A_2$ en tejidos:

$$
A_1' = -(k_{12} + k_{10})\,A_1 + k_{21}\,A_2, \qquad A_2' = k_{12}\,A_1 - k_{21}\,A_2.
$$

Al eliminar $A_2$ se obtiene otra ecuación homogénea de segundo orden:

$$
A_1'' + (k_{10} + k_{12} + k_{21})\,A_1' + k_{10}k_{21}\,A_1 = 0.
$$

Con $k_{10} = 0.2$, $k_{12} = 0.5$ y $k_{21} = 0.3\ \text{h}^{-1}$, la característica es $r^2 + r + 0.06 = 0$. Sus raíces, $-0.936$ y $-0.064$, corresponden a dos etapas: **distribución** rápida hacia los tejidos y **eliminación** lenta.

```r
k10 <- 0.2; k12 <- 0.5; k21 <- 0.3; dosis <- 100     # dosis en mg

r <- sort(Re(polyroot(c(k10 * k21, k10 + k12 + k21, 1))))

# A1(0) = dosis,  A1'(0) = -(k10 + k12) * dosis
constantes <- solve(rbind(c(1, 1), r), c(dosis, -(k10 + k12) * dosis))
A1 <- function(t) constantes[1] * exp(r[1] * t) + constantes[2] * exp(r[2] * t)

round(r, 4)
round(constantes, 2)

par_libro()
curve(A1, 0, 24, log = "y", lwd = 3, col = "#0f6b5c", xaxt = "n",
      xlab = "Tiempo (h)", ylab = "Cantidad en sangre (mg, escala log)",
      main = "Dos compartimentos")
axis(1, at = seq(0, 24, by = 4))
curve(constantes[2] * exp(r[2] * x), add = TRUE, lty = 2, col = "#b4570b", lwd = 2)
```

**Interpreta:** en escala logarítmica la curva tiene dos pendientes. ¿Cuál corresponde a cada raíz?

:::note Este modelo nunca oscila
El discriminante es $(k_{10}+k_{12}+k_{21})^2 - 4k_{10}k_{21} \ge (k_{10}-k_{21})^2 \ge 0$. Con constantes positivas las raíces siempre son reales. Un modelo que produjera oscilaciones aquí tendría un error, porque las cantidades serían negativas.
:::

## Oscilaciones amortiguadas

El platillo de una balanza se comporta como una masa $m$ unida a un resorte de constante $K$, con un amortiguador de coeficiente $b$. La segunda ley de Newton da

$$
m\,x'' + b\,x' + K\,x = 0.
$$

Aquí $x$ es la distancia a la posición de equilibrio. Se distinguen tres regímenes:

| Régimen | Condición | Comportamiento |
| --- | --- | --- |
| Subamortiguado | $b^2 < 4mK$ | Oscila y se detiene poco a poco |
| Crítico | $b^2 = 4mK$ | Vuelve sin oscilar, lo más rápido posible |
| Sobreamortiguado | $b^2 > 4mK$ | Vuelve sin oscilar, más despacio |

### Ejemplo 2. ¿Qué amortiguador conviene?

Con $m = 0.5$ kg y $K = 8$ N/m, el valor crítico es $b = 2\sqrt{mK} = 4$ N·s/m. Desplazamos el platillo 5 mm y lo soltamos.

```r
m <- 0.5; K <- 8; x0 <- 5      # x0 en mm

x <- function(t, b) {
  s <- b / (2 * m); D <- s^2 - K / m
  if (abs(D) < 1e-9) return(x0 * (1 + s * t) * exp(-s * t))
  if (D > 0) {
    r1 <- -s + sqrt(D); r2 <- -s - sqrt(D)
    return(x0 * (r1 * exp(r2 * t) - r2 * exp(r1 * t)) / (r1 - r2))
  }
  w <- sqrt(-D)
  x0 * exp(-s * t) * (cos(w * t) + s / w * sin(w * t))
}

par_libro()
t <- seq(0, 5, by = 0.01)
plot(t, x(t, 1), type = "l", lwd = 3, col = "#4b5fa8", lty = 4, ylim = c(-3, 5),
     xlab = "Tiempo (s)", ylab = "Desplazamiento (mm)", main = "Respuesta del platillo")
lines(t, x(t, 4), lwd = 3, col = "#0f6b5c")
lines(t, x(t, 10), lwd = 3, col = "#b4570b", lty = 2)
abline(h = 0, col = "#999999")
legend("topright", c("b = 1, subamortiguado", "b = 4, crítico", "b = 10, sobreamortiguado"),
       lwd = 3, lty = c(4, 1, 2), col = c("#4b5fa8", "#0f6b5c", "#b4570b"), bty = "n")

# Último instante en que se aleja más de 0.1 mm del equilibrio
espera <- function(b) max(t[abs(x(t, b)) > 0.1])
sapply(c(subamortiguado = 1, critico = 4, sobreamortiguado = 10), espera)
```

**Interpreta:** ¿qué valor de $b$ elegirías para pesar muchas muestras seguidas?

:::warning Errores frecuentes
- **Usar la fórmula de Bateman con $k_a = k$.** Corresponde a la raíz doble y su fórmula es otra.
- **Suponer que la raíz mayor en valor absoluto gobierna el final.** Es al revés: la más cercana a cero decae más lento.
- **Confundir $b$ con $s = b/(2m)$.** El decaimiento es $e^{-bt/(2m)}$.
:::

## Practica

### Base

**1.** Un fármaco oral tiene $k_a = 1\ \text{h}^{-1}$ y $k = 0.1\ \text{h}^{-1}$. ¿A las cuántas horas llega al máximo?

```r
respuesta <- NA
comprobar("1.5-a", respuesta)
```

**2.** Halla el amortiguamiento crítico, en N·s/m, si $m = 0.5$ kg y $K = 2$ N/m.

```r
respuesta <- NA
comprobar("1.5-b", respuesta)
```

### Ampliación

**3.** Una formulación de liberación prolongada reduce $k_a$ de 1.2 a 0.4. Cambia ese valor en el ejemplo 1 y compara $t_{\text{máx}}$, $C_{\text{máx}}$ y la duración sobre 4 mg/L. ¿Qué se gana y qué se pierde?

<details>
<summary>Pista</summary>

Revisa primero si la curva llega a 4 mg/L. Si `uniroot()` da error porque los extremos tienen el mismo signo, el mensaje te está diciendo algo sobre el fármaco.

</details>

**4.** Muestra que el AUC de la vía oral es $\dfrac{FD}{kV}$ y que no depende de $k_a$. Usa la técnica de [1.1](integracion.md) y verifica con `integrate(C, 0, Inf)`.

### Reto

**5.** El paciente toma la tableta cada 8 horas. Como la ecuación es lineal, la concentración total es la **suma** de las curvas desplazadas. Grafica 48 horas y estima el máximo y el mínimo cuando el tratamiento se estabiliza.

<details>
<summary>Pista</summary>

Define `Cd <- function(t) ifelse(t < 0, 0, C(t))` y suma `Cd(t - 0)`, `Cd(t - 8)`, `Cd(t - 16)` y así sucesivamente.

</details>

## Para cerrar

Compara la tableta y la balanza. ¿Qué papel cumplen en cada una las dos raíces? ¿Por qué una puede oscilar y la otra no?
