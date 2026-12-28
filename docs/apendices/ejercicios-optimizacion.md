---
title: "Apéndice E. Ejercicios de optimización con R"
sidebar_label: E. Ejercicios de optimización
description: Seis problemas aplicados de extremos relativos y multiplicadores de Lagrange para resolver con R.
---

Seis problemas del [capítulo 3](../capitulo-3/index.md) con datos nuevos. Los tres primeros se resuelven con derivadas parciales y matriz hessiana. Los otros tres tienen restricciones.

| Problema | Nivel | Repasa |
| --- | --- | --- |
| E.1 Las mejores condiciones de una reacción | Base | [3.5.1](../capitulo-3/optimizacion/extremos-relativos.md) |
| E.2 Una caja para transportar frascos | Base | [3.5.2](../capitulo-3/optimizacion/aplicaciones-extremos-relativos.md) |
| E.3 La barrera entre dos formas | Ampliación | [3.5.2](../capitulo-3/optimizacion/aplicaciones-extremos-relativos.md) |
| E.4 Tres laboratorios, un resultado | Ampliación | [3.5.4](../capitulo-3/optimizacion/aplicaciones-lagrange.md) |
| E.5 El óptimo no es seguro | Reto | [3.5.4](../capitulo-3/optimizacion/aplicaciones-lagrange.md) |
| E.6 Una cápsula con tapas costosas | Reto | [3.5.4](../capitulo-3/optimizacion/aplicaciones-lagrange.md) |

## Cómo trabajar cada problema

1. **Plantea** en papel: qué se optimiza, con qué variables y bajo qué restricciones.
2. **Predice** el resultado antes de ejecutar.
3. **Calcula** completando la celda. Reemplaza cada `NA`.
4. **Comprueba** con `comprobar()` y clasifica el punto o compáralo con otros.
5. **Interpreta** en una frase, con unidades.

Ejecuta primero esta celda. Es la función de 3.5.2, que clasifica un punto crítico:

```r
hessiana <- function(f, x, y) {
  ev <- function(e) eval(e, list(x = x, y = y))
  H <- matrix(c(ev(D(D(f, "x"), "x")), ev(D(D(f, "x"), "y")),
                ev(D(D(f, "x"), "y")), ev(D(D(f, "y"), "y"))), 2)
  delta <- H[1, 1] * H[2, 2] - H[1, 2]^2
  tipo  <- if (delta < 0) "silla" else if (delta == 0) "no decide" else if (H[1, 1] > 0) "mínimo" else "máximo"
  cat("gradiente:", round(c(ev(D(f, "x")), ev(D(f, "y"))), 6), "\n")
  print(H)
  cat("Delta =", delta, ":", tipo, "\n")
}
```

## Base

### E.1 Las mejores condiciones de una reacción

El rendimiento de una reacción, en porcentaje, se modela con las variables codificadas $x = \dfrac{T-70}{10}$, donde $T$ es la temperatura en °C, y $y = t - 3$, donde $t$ es el tiempo en horas:

$$
R(x,y) = 70 + 9x + 4y - 2x^2 - y^2 - xy.
$$

Halla la temperatura, el tiempo y el rendimiento máximo.

```r
R <- quote(70 + 9 * x + 4 * y - 2 * x^2 - y^2 - x * y)

# El gradiente igual a cero es un sistema lineal: usa solve()
p <- c(NA, NA)

# hessiana(R, p[1], p[2])

respuesta <- c(NA, NA, NA)   # temperatura, tiempo, rendimiento
comprobar("E.1", respuesta)
```

**Interpreta:** si el control falla, ¿qué es peor: 10 °C de más o una hora de más? Responde con la hessiana.

<details>
<summary>Pista</summary>

El sistema es $4x + y = 9$, $\;x + 2y = 4$. Al final, deshaz la codificación.

</details>

### E.2 Una caja para transportar frascos

Una caja cerrada debe tener 2000 cm³. El cartón de la base y de la tapa cuesta 2 pesos por cm² y el de los lados, 1 peso por cm². Halla el largo, el ancho y el alto más económicos, y el costo.

```r
# Con el volumen, elimina la altura y escribe el costo solo con x, y
Costo <- quote(NA)

respuesta <- c(NA, NA, NA, NA)   # largo, ancho, alto, costo
comprobar("E.2", respuesta)
```

**Comprueba:** usa `hessiana()` para clasificar el punto y `optim()` para buscarlo sin derivadas.

**Interpreta:** ¿cuánto más costaría un cubo con el mismo volumen?

<details>
<summary>Pista</summary>

La altura es $\dfrac{2000}{xy}$. El costo queda $4xy + \dfrac{4000}{x} + \dfrac{4000}{y}$.

</details>

## Ampliación

### E.3 La barrera entre dos formas

La energía de una molécula, en kJ/mol, depende de dos coordenadas de giro:

$$
E(x,y) = x^4 - 4x^2 + x + 2y^2 + 2xy.
$$

Tiene dos formas estables y una silla entre ellas. ¿Cuánta energía necesita para salir de la forma **más estable**?

```r
E <- quote(x^4 - 4 * x^2 + x + 2 * y^2 + 2 * x * y)

# 1. De E_y = 0 despeja y. Reemplaza en E_x = 0: queda un polinomio en x
# 2. Halla sus tres raíces con polyroot()
# 3. Clasifica cada punto con hessiana() y evalúa su energía

barrera <- NA
comprobar("E.3", barrera)
```

**Interpreta:** ¿desde cuál de las dos formas es más fácil escapar? ¿Qué forma esperas encontrar más a menudo?

<details>
<summary>Pista 1</summary>

$E_y = 4y + 2x = 0$ da $y = -\dfrac{x}{2}$. Entonces $4x^3 - 9x + 1 = 0$.

</details>

<details>
<summary>Pista 2</summary>

`polyroot(c(1, -9, 0, 4))` recibe los coeficientes desde el término independiente. Quédate con la parte real, `Re()`.

</details>

### E.4 Tres laboratorios, un resultado

Tres laboratorios midieron la misma concentración:

| Laboratorio | Resultado (mg/L) | Varianza |
| --- | --- | --- |
| 1 | 10.2 | 1 |
| 2 | 9.6 | 4 |
| 3 | 10.8 | 2 |

Busca los pesos $w_1, w_2, w_3$, que sumen 1, con los que el promedio ponderado tiene la menor varianza, $w_1^2 + 4w_2^2 + 2w_3^2$. Escribe el promedio y su varianza.

```r
medidas   <- c(10.2, 9.6, 10.8)
varianzas <- c(1, 4, 2)

# Las condiciones de Lagrange y la restricción forman un sistema de 4 ecuaciones
w <- c(NA, NA, NA)

comprobar("E.4", c(sum(w * medidas), sum(w^2 * varianzas)))
```

**Interpreta:** compara con el promedio simple. ¿Convendría descartar al laboratorio 2?

<details>
<summary>Pista</summary>

Las condiciones son $2w_1 = \lambda$, $\;8w_2 = \lambda$ y $\;4w_3 = \lambda$. Ordena las incógnitas como $(w_1, w_2, w_3, \lambda)$ y usa `solve()`.

</details>

## Reto

### E.5 El óptimo no es seguro

El reactor del problema E.1 solo es seguro si $x^2 + y^2 \le 2$. Halla $x$, $y$ y el mayor rendimiento permitido.

```r
f <- function(x, y) 70 + 9 * x + 4 * y - 2 * x^2 - y^2 - x * y

# ¿El óptimo de E.1 está dentro de la región? Si no, busca en el borde:
# x = sqrt(2) * cos(a),  y = sqrt(2) * sin(a)

respuesta <- c(NA, NA, NA)   # x, y, rendimiento
comprobar("E.5", respuesta)
```

**Comprueba:** en el punto hallado, $\nabla f = \lambda\,\nabla g$ con $g = x^2+y^2$. Los cocientes $\dfrac{f_x}{2x}$ y $\dfrac{f_y}{2y}$ deben coincidir.

**Interpreta:** ¿cuántos puntos de rendimiento cuesta la seguridad? Usa $\lambda$ para estimar cuánto se ganaría si el límite pasara de 2 a 2.1.

<details>
<summary>Pista</summary>

Escribe el rendimiento como función del ángulo y usa `optimize(..., c(0, 2 * pi), maximum = TRUE)`. Dibújala para confirmar que hay un solo máximo.

</details>

### E.6 Una cápsula con tapas costosas

En 3.5.4 la cápsula con menos material resultó ser una esfera, difícil de tragar. Ahora considera que fabricar las semiesferas cuesta **el doble** por mm² que el cilindro:

$$
\text{Costo} = 2\,(4\pi r^2) + 2\pi rh, \qquad \tfrac43\pi r^3 + \pi r^2h = 500\ \text{mm}^3.
$$

¿Qué radio y qué longitud del cilindro dan el menor costo?

```r
h     <- function(r) NA   # despéjala del volumen
costo <- function(r) NA

respuesta <- c(NA, NA)   # r, h
comprobar("E.6", respuesta)
```

**Comprueba:** resuélvelo también con Lagrange. ¿Qué relación hay entre $h$ y $r$?

**Interpreta:** cambia el factor 2 por 1, 1.5 y 3. ¿Cómo cambia la forma? ¿Cuál parece una cápsula real?

<details>
<summary>Pista</summary>

Con $h = \dfrac{500}{\pi r^2} - \dfrac{4r}{3}$ el costo depende solo de $r$. Usa `optimize()` entre 1 y 4.9 mm. Más allá, $h$ sería negativa.

</details>

## Revisa tu trabajo

| Criterio | Logrado | En proceso |
| --- | --- | --- |
| Planteamiento | Digo qué optimizo y qué restricciones hay | Empiezo por derivar |
| Código | Se entiende y corre completo | Solo sirve para un dato |
| Comprobación | Clasifico el punto o reviso el borde | Me detengo en el gradiente cero |
| Interpretación | Deshago la codificación y uso unidades | Entrego solo el número |

**Para cerrar:** ¿cómo decidiste en cada problema si necesitabas la hessiana o Lagrange?
