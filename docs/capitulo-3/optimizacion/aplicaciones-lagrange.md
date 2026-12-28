---
title: "3.4.4 Aplicaciones de multiplicadores de Lagrange"
sidebar_label: "3.4.4 Aplicaciones de Lagrange"
description: Presupuestos, combinación de mediciones, corrección de mezclas, forma de una cápsula y regiones seguras de operación.
---

En el laboratorio casi nada es libre: hay un presupuesto, una masa total, un volumen o un límite de seguridad. En cada problema, distingue primero **qué se optimiza** y **qué se debe cumplir**.

## 1. Repartir un presupuesto

Un laboratorio procesa muestras con horas de personal, $x$, y kits de reactivo, $y$. La cantidad procesada se modela como

$$
Q(x,y) = 10\,x^{0.6}\,y^{0.4}.
$$

La hora cuesta 2 y el kit cuesta 5, en decenas de miles de pesos. El presupuesto es 100: $2x + 5y = 100$.

**Predice:** si el kit es más caro, ¿habrá que gastar menos dinero en kits que en personal?

Las condiciones de Lagrange son

$$
\frac{0.6\,Q}{x} = 2\lambda, \qquad \frac{0.4\,Q}{y} = 5\lambda.
$$

Al despejar, $2x = \dfrac{0.6\,Q}{\lambda}$ y $5y = \dfrac{0.4\,Q}{\lambda}$. El dinero gastado en cada recurso es proporcional a su **exponente**:

$$
2x = 0.6\cdot100 = 60, \qquad 5y = 0.4\cdot100 = 40
\;\Longrightarrow\; x = 30,\;\; y = 8.
$$

El precio del kit no cambia cuánto dinero se le asigna, solo cuántos se compran.

```r
Q <- function(x, y) 10 * x^0.6 * y^0.4
compra <- function(B) optimize(function(x) Q(x, (B - 2 * x) / 5), c(0, B / 2), maximum = TRUE)

mejor <- compra(100)
c(horas = mejor$maximum, kits = (100 - 2 * mejor$maximum) / 5, muestras = mejor$objective)

lambda <- 0.6 * Q(30, 8) / (2 * 30)
c(lambda = lambda, aumento_real = compra(101)$objective - mejor$objective)
```

**Interpreta:** $\lambda$ dice cuántas muestras más se procesan por cada unidad adicional de presupuesto. ¿Cómo usarías ese número para pedir recursos?

## 2. Combinar mediciones

Tres equipos miden la misma concentración con varianzas 1, 2 y 3. ¿Cómo promediarlos para que el resultado tenga la menor varianza? Si los errores son independientes, se minimiza

$$
f(w_1,w_2,w_3) = w_1^2 + 2w_2^2 + 3w_3^2 \quad\text{con}\quad w_1+w_2+w_3 = 1.
$$

En general, con varianzas $\sigma_i^2$, la condición es $2\sigma_i^2w_i = \lambda$. Por tanto, los pesos son **inversamente proporcionales a la varianza**:

$$
w_i = \frac{1/\sigma_i^2}{\sum_j 1/\sigma_j^2}.
$$

Aquí resultan $\frac{6}{11}$, $\frac{3}{11}$ y $\frac{2}{11}$. Las condiciones y la restricción forman un sistema lineal de cuatro ecuaciones:

```r
varianzas <- c(1, 2, 3)
M <- rbind(cbind(diag(2 * varianzas), -1),
           c(1, 1, 1, 0))
sol <- solve(M, c(0, 0, 0, 1))
w <- sol[1:3]

rbind(lagrange = w, formula = (1 / varianzas) / sum(1 / varianzas))
c(varianza_optima = sum(w^2 * varianzas), promedio_simple = sum(varianzas) / 9)
```

**Interpreta:** la varianza óptima es menor que la del mejor equipo por sí solo. ¿Por qué ayuda incluir uno menos preciso?

## 3. Corregir una mezcla, con dos restricciones

En [2.4](../../capitulo-2/sistemas-gauss-jordan.md) la receta fue de 5, 3 y 2 kg de tres premezclas con 2 %, 5 % y 10 % de activo. Ahora se piden 10 kg con **5 %** de activo. Hay muchas recetas posibles. Se busca la **más parecida a la original**:

$$
\min\; (x-5)^2+(y-3)^2+(z-2)^2 \quad\text{con}\quad
\begin{cases}x+y+z = 10\\ 2x+5y+10z = 50\end{cases}
$$

Con dos restricciones hay dos multiplicadores:

$$
\nabla f = \lambda\,\nabla g + \mu\,\nabla h.
$$

Se obtienen cinco ecuaciones lineales con cinco incógnitas, $x, y, z, \lambda, \mu$:

$$
2(x-5) = \lambda + 2\mu, \quad 2(y-3) = \lambda + 5\mu, \quad 2(z-2) = \lambda + 10\mu.
$$

```r
receta <- c(5, 3, 2)
A <- rbind(total = c(1, 1, 1), activo = c(2, 5, 10))

M <- rbind(cbind(2 * diag(3), -t(A)),
           cbind(A, matrix(0, 2, 2)))
nueva <- solve(M, c(2 * receta, 10, 50))[1:3]

round(rbind(receta, nueva, cambio = nueva - receta), 3)
A %*% nueva                                   # cumple las dos condiciones
```

**Interpreta:** ¿qué premezcla aumenta y cuál disminuye más? ¿Qué restricción agregarías para no alterar el lubricante, y cuántas recetas quedarían?

## 4. ¿Por qué las cápsulas no son esferas?

Una cápsula es un cilindro de radio $r$ y longitud $h$ con dos semiesferas en los extremos:

$$
S = 4\pi r^2 + 2\pi rh, \qquad V = \tfrac43\pi r^3 + \pi r^2h.
$$

¿Qué forma gasta menos material para un volumen dado? Lagrange pide

$$
8\pi r + 2\pi h = \lambda(4\pi r^2 + 2\pi rh), \qquad 2\pi r = \lambda\,\pi r^2.
$$

De la segunda, $\lambda = 2/r$. Al sustituir en la primera: $8r + 2h = 8r + 4h$, es decir, $h = 0$. **La forma óptima es una esfera.**

```r
V <- 500                                       # mm^3, es decir, 0.5 mL
r <- c(3, 3.5, 4, 4.5, (3 * V / (4 * pi))^(1 / 3))
h <- (V - 4 / 3 * pi * r^3) / (pi * r^2)

round(data.frame(radio = r, cilindro = h, largo_total = h + 2 * r, diametro = 2 * r,
                 superficie = 4 * pi * r^2 + 2 * pi * r * h), 1)
```

**Interpreta:** la esfera ahorra material, pero mide casi 10 mm de diámetro. Una cápsula alargada es más fácil de tragar. El modelo optimizó lo que le pedimos, no lo que el paciente necesita.

## 5. El mejor rendimiento en una región segura

En [3.4.1](extremos-relativos.md) el rendimiento $R(x,y) = 70 + 10x + 3y - 4x^2 - 3y^2 + 2xy$ alcanzó su máximo en $(1.5, 1)$. Ahora el equipo solo es seguro cerca de las condiciones habituales: $x^2+y^2 \le 1$.

```recorrido region
## El óptimo está fuera
El máximo libre, 79 %, queda fuera de la región segura. Hay que conformarse con menos.
## Un nivel alcanzable
La curva $R = 74$ entra en la región. Se puede mejorar.
## El punto de contacto
La mejor curva de nivel apenas toca el borde. Allí $\nabla R$ y el radio son paralelos.
## Hazlo tú
Recorre el borde y busca el mayor rendimiento.
```

El procedimiento de [3.4](index.md) tiene dos partes:

- **Interior:** el único punto crítico de $R$ es $(1.5, 1)$ y no está en la región. No hay candidatos.
- **Borde:** se resuelve $\nabla R = \lambda(2x, 2y)$ con $x^2+y^2 = 1$.

$$
10 - 8x + 2y = 2\lambda x, \qquad 3 + 2x - 6y = 2\lambda y.
$$

El sistema no es lineal. Conviene recorrer el borde con un ángulo, $x = \cos\theta$, $y = \sin\theta$, y verificar la condición de Lagrange al final:

```r
R <- function(x, y) 70 + 10 * x + 3 * y - 4 * x^2 - 3 * y^2 + 2 * x * y
borde <- function(a) R(cos(a), sin(a))

a <- optimize(borde, c(0, pi / 2), maximum = TRUE, tol = 1e-8)$maximum
x <- cos(a); y <- sin(a)
c(x = x, y = y, rendimiento = R(x, y))
c(temperatura = 60 + 10 * x, pH = 7 + y)

# Condición de Lagrange: los dos cocientes deben dar el mismo lambda
c(lambda_x = (10 - 8 * x + 2 * y) / (2 * x), lambda_y = (3 + 2 * x - 6 * y) / (2 * y))

# optimize() busca un solo máximo: esta gráfica confirma que no hay otro mejor
par_libro()
curve(borde, 0, 2 * pi, lwd = 3, col = "#0f6b5c", xlab = "Ángulo (radianes)",
      ylab = "Rendimiento (%)", main = "Rendimiento sobre el borde")
points(a, borde(a), pch = 19, cex = 1.6, col = "#b4570b")
```

**Interpreta:** $\lambda$ es positivo. Ampliar la región segura mejoraría el rendimiento. ¿Qué significaría un $\lambda$ igual a cero?

:::warning Errores frecuentes
- **Usar un solo multiplicador con dos restricciones.** Hay uno por cada una.
- **Resolver solo el borde.** En una región, revisa también el interior.
- **Aplicar Lagrange con cantidades negativas.** Si una solución da kilogramos negativos, esa premezcla no debe usarse y hay que plantear de nuevo.
- **Interpretar $\lambda$ sin unidades.** Son las de $f$ divididas entre las de la restricción.
:::

## Practica

### Base

**1.** Dos métodos miden la misma concentración con varianzas 1 y 4. ¿Qué pesos, que sumen 1, dan la menor varianza?

```r
respuesta <- c(NA, NA)
comprobar("3.4.4-a", respuesta)
```

**2.** Maximiza $Q = x\,y^2$ con $x + y = 9$ y $x,y>0$. Escribe $(x, y)$.

```r
respuesta <- c(NA, NA)
comprobar("3.4.4-b", respuesta)
```

<details>
<summary>Pista</summary>

Usa la regla de los exponentes: $x$ recibe $\frac13$ del total y $y$ recibe $\frac23$.

</details>

### Ampliación

**3.** Una mezcla tenía 4 kg de A y 2 kg de B. Ahora se necesitan 10 kg en total. ¿Qué receta cambia lo menos posible, en suma de cuadrados?

```r
respuesta <- c(NA, NA)
comprobar("3.4.4-c", respuesta)
```

**4.** Halla el valor máximo de $f(x,y) = x^2 + 2y^2$ en la región $x^2+y^2\le1$. Revisa el interior y el borde.

```r
respuesta <- NA
comprobar("3.4.4-d", respuesta)
```

### Reto

**5.** En la cápsula, exige además que el diámetro no pase de 7 mm. ¿Cuál es ahora la forma óptima para 500 mm³? ¿Necesitas Lagrange para responder?

<details>
<summary>Verifica</summary>

El óptimo libre tiene un diámetro de 9.8 mm, así que el límite manda: $r = 3.5$ mm y $h \approx 8.3$ mm.

</details>

## Para cerrar

Un colega dice: «con restricciones siempre se pierde». ¿Es cierto? Usa el valor de $\lambda$ en tu respuesta.
