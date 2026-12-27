---
title: "3.4.2 Multiplicadores de Lagrange"
sidebar_label: "3.4.2 Multiplicadores de Lagrange"
description: Optimización con restricciones, interpretación del multiplicador y aplicaciones, con R.
---

Dos fármacos se potencian entre sí. En un modelo sencillo, el efecto de combinar $x$ mg del primero y $y$ mg del segundo es $E(x,y) = xy$. El segundo es el doble de tóxico, y la carga total está limitada: $x + 2y = 20$. ¿Qué combinación da el mayor efecto?

Sin límite, la respuesta sería «cada vez más». La **restricción** es la que hace interesante el problema.

**Predice:** ¿conviene gastar el límite solo en el fármaco menos tóxico?

```recorrido lagrange
## La restricción
Solo se permiten los puntos de la recta $x + 2y = 20$.
## Un efecto alcanzable
La curva $xy = 20$ corta la recta en dos puntos. Entre ellos hay combinaciones mejores.
## Un efecto imposible
La curva $xy = 80$ no toca la recta. Pide más de lo que el límite permite.
## El óptimo
La mejor curva, $xy = 50$, apenas **toca** la recta en $(10, 5)$. Allí los dos gradientes son paralelos.
## Hazlo tú
Recorre la restricción. Las flechas $\nabla E$ y $\nabla g$ solo se alinean en el óptimo.
```

## El método

Para hallar los extremos de $f$ sujetos a $g = c$, resuelve

$$
\boxed{\;\nabla f = \lambda\,\nabla g, \qquad g = c\;}
$$

El número $\lambda$ se llama **multiplicador de Lagrange**. Se exige que $\nabla g \ne \mathbf{0}$ sobre la restricción.

### Por qué funciona

Recorre la restricción con una curva $\mathbf{r}(t)$ que pasa por el extremo.

- Como $f(\mathbf{r}(t))$ tiene un extremo, su derivada es cero: $\nabla f\cdot\mathbf{r}' = 0$.
- Como $g(\mathbf{r}(t)) = c$ no cambia, $\nabla g\cdot\mathbf{r}' = 0$.

Los dos gradientes son perpendiculares a la misma dirección $\mathbf{r}'$. En el plano, eso los obliga a ser paralelos. En más variables, el mismo razonamiento se aplica a todas las curvas contenidas en la restricción.

### Ejemplo 1. Los dos fármacos

$\nabla E = (y, x)$ y $\nabla g = (1, 2)$:

$$
y = \lambda, \qquad x = 2\lambda, \qquad x + 2y = 20
\;\Longrightarrow\; 4\lambda = 20,\;\; \lambda = 5.
$$

La combinación es $x = 10$ mg y $y = 5$ mg, con $E = 50$. En los extremos de la recta, $(20,0)$ y $(0,10)$, el efecto es 0. Por eso es un **máximo**.

```r
x <- seq(0, 20, by = 0.01)
y <- (20 - x) / 2                       # la restricción
E <- x * y
c(x = x[which.max(E)], y = y[which.max(E)], efecto = max(E))
```

## Qué significa λ

$\lambda$ indica cuánto mejora el óptimo si la restricción se relaja un poco:

$$
\lambda = \frac{d f_{\text{óptimo}}}{dc}.
$$

En el ejemplo, $\lambda = 5$. Si el límite pasa de 20 a 21, el efecto aumenta cerca de 5 unidades.

```r
mejor <- function(limite) optimize(function(x) x * (limite - x) / 2, c(0, limite), maximum = TRUE)$objective
c(con_20 = mejor(20), con_21 = mejor(21), aumento = mejor(21) - mejor(20))
```

**Interpreta:** el aumento no es exactamente 5. ¿Por qué? ¿Qué pasaría con un cambio más pequeño?

### Ejemplo 2. Un frasco con el menor material

Un envase cilíndrico cerrado debe contener 500 cm³. Se minimiza $A = 2\pi r^2 + 2\pi rh$ con $\pi r^2h = 500$.

$$
\begin{aligned}
4\pi r + 2\pi h &= \lambda\,2\pi rh\\
2\pi r &= \lambda\,\pi r^2
\end{aligned}
$$

De la segunda, como $r\neq0$, $\lambda = 2/r$. Al sustituir en la primera: $4\pi r + 2\pi h = 4\pi h$, es decir, $h = 2r$. **La altura es igual al diámetro.** Con el volumen:

$$
2\pi r^3 = 500 \;\Longrightarrow\; r = \sqrt[3]{\frac{250}{\pi}} \approx 4.30\ \text{cm}, \quad h \approx 8.60\ \text{cm}.
$$

```r
V <- 500
area <- function(r) 2 * pi * r^2 + 2 * V / r          # h despejada del volumen
r <- (V / (2 * pi))^(1 / 3)
c(radio = r, altura = 2 * r, area = area(r), numerico = optimize(area, c(1, 20))$minimum)

par_libro()
curve(area, 2, 9, lwd = 3, col = "#0f6b5c", xlab = "Radio (cm)", ylab = "Material (cm²)",
      main = "Frascos de 500 mL")
points(r, area(r), pch = 19, cex = 1.6, col = "#b4570b")
```

**Interpreta:** la curva es casi plana cerca del mínimo. ¿Qué libertad le da eso a quien diseña el envase?

### Ejemplo 3. Combinar tres mediciones

Tres equipos miden la misma concentración con varianzas 1, 2 y 3. Se busca el promedio ponderado con la menor varianza. Si los errores son independientes, hay que minimizar

$$
f(w_1,w_2,w_3) = w_1^2 + 2w_2^2 + 3w_3^2 \quad\text{con}\quad w_1+w_2+w_3 = 1.
$$

Las condiciones $2w_1 = \lambda$, $4w_2 = \lambda$, $6w_3 = \lambda$ y la restricción forman un sistema lineal de cuatro ecuaciones:

```r
varianzas <- c(1, 2, 3)
M <- rbind(cbind(diag(2 * varianzas), -1),
           c(1, 1, 1, 0))
sol <- solve(M, c(0, 0, 0, 1))
w <- sol[1:3]

round(c(w = w, lambda = sol[4]), 4)
c(varianza_optima = sum(w^2 * varianzas), promedio_simple = sum(varianzas) / 9)
```

Los pesos resultan $\frac{6}{11}, \frac{3}{11}, \frac{2}{11}$: **inversamente proporcionales a la varianza**. El equipo más preciso cuenta más, pero ninguno se descarta.

### Ejemplo 4. Un máximo y un mínimo a la vez

Volvamos al disco de 3.4: los extremos de $x+y$ sobre el borde $x^2+y^2 = 1$ cumplen $1 = 2\lambda x$ y $1 = 2\lambda y$, de donde $x = y$ y $x = \pm\frac{1}{\sqrt2}$.

- En $\left(\frac{1}{\sqrt2},\frac{1}{\sqrt2}\right)$: $x+y = \sqrt2$, el máximo.
- En $\left(-\frac{1}{\sqrt2},-\frac{1}{\sqrt2}\right)$: $x+y = -\sqrt2$, el mínimo.

El método entrega candidatos. **Compararlos es tu trabajo.**

:::warning Errores frecuentes
- **Olvidar la restricción.** Sin ella sobran incógnitas.
- **Igualar $\nabla f$ a cero.** Con restricción, lo normal es que no sea cero en el óptimo.
- **Dividir entre $x$ o entre $\lambda$ sin revisar si pueden ser cero.**
- **Dar por hecho que el resultado es un máximo.** Compara con otros puntos de la restricción.
- **No mirar los extremos.** Si las cantidades no pueden ser negativas, revisa también dónde valen cero.
:::

## Practica

### Base

**1.** Maximiza $xy$ sujeto a $3x+y = 12$, con $x,y\ge0$. Escribe $(x,y)$.

```r
respuesta <- c(NA, NA)
comprobar("3.4.2-a", respuesta)
```

**2.** ¿Cuál es el valor máximo de $3x+4y$ sobre el círculo $x^2+y^2 = 25$?

```r
respuesta <- NA
comprobar("3.4.2-b", respuesta)
```

### Ampliación

**3.** ¿Qué radio, en cm, debe tener un frasco cilíndrico cerrado de 1000 cm³ para usar el menor material?

```r
respuesta <- NA
comprobar("3.4.2-c", respuesta)
```

**4.** Dos métodos miden la misma concentración con varianzas 1 y 4. ¿Qué pesos, que sumen 1, dan la menor varianza?

```r
respuesta <- c(NA, NA)
comprobar("3.4.2-d", respuesta)
```

<details>
<summary>Pista</summary>

De $2w_1 = \lambda$ y $8w_2 = \lambda$ sale $w_1 = 4w_2$.

</details>

### Reto

**5.** Halla el punto del plano $x+2y+2z = 9$ más cercano al origen. Minimiza el cuadrado de la distancia. ¿Qué relación tiene la respuesta con el vector $(1,2,2)$?

<details>
<summary>Verifica</summary>

El punto es $(1,2,2)$, a distancia 3. El camino más corto es perpendicular al plano.

</details>

## Para cerrar

Compara los dos métodos de 3.4 en una frase cada uno. ¿Cómo decides cuál usar al leer un problema?
