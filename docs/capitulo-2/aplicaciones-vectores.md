---
title: "2.2 Aplicaciones de vectores"
sidebar_label: "2.2 Aplicaciones de vectores"
description: Costo de una fórmula, comparación de espectros, factor f2 de disolución y ángulos de enlace.
---

El laboratorio de control de calidad recibe un polvo sin etiqueta. Su espectro se parece al de un patrón, pero todas las lecturas son la mitad. ¿Es otra sustancia o la misma más diluida? Un espectro es un vector de absorbancias, y la respuesta está en su **dirección**.

## Costo de una fórmula

Si $\mathbf{q}$ son las cantidades y $\mathbf{p}$ los precios unitarios, el costo es $\mathbf{q}\cdot\mathbf{p}$: cada cantidad por su precio, y luego la suma.

```r
q <- c(activo = 325, excipiente = 50, lubricante = 5)   # mg por tableta
p <- c(0.09, 0.01, 0.04)                                # pesos por mg

c(por_tableta = sum(q * p), lote_10000 = 10000 * sum(q * p))
round(100 * q * p / sum(q * p), 1)                      # % del costo
```

**Interpreta:** ¿qué ingrediente conviene negociar primero con el proveedor?

## ¿Son la misma sustancia?

**Predice:** si diluyes una muestra a la mitad, ¿qué cambia en su vector de absorbancias: la norma, la dirección o ambas?

```recorrido espectros
## El patrón
Cada punto de la curva es una lectura. Todas juntas forman un vector con muchas componentes.
## La muestra diluida
Todas las lecturas bajan a la mitad: es $0.5\,\mathbf{p}$. La distancia al patrón es grande, pero el coseno es 1.

> Diluir cambia la norma, no la dirección.
## Otra sustancia
La altura es parecida, pero la forma es distinta. El coseno baja: el vector apunta hacia otro lado.
## Hazlo tú
Contamina la muestra con la otra sustancia. ¿A partir de qué porcentaje el coseno baja de 0.95?
```

La **similitud de coseno** mide el parecido en la forma sin que influya la concentración:

$$
s(\mathbf{a},\mathbf{b}) = \frac{\mathbf{a}\cdot\mathbf{b}}{\lVert\mathbf{a}\rVert\,\lVert\mathbf{b}\rVert}.
$$

Como las absorbancias no son negativas, $s$ va de 0 a 1. Vale 1 cuando un vector es múltiplo del otro.

```r
patron  <- c(0.12, 0.35, 0.50, 0.28, 0.06)
muestra <- c(0.06, 0.17, 0.26, 0.14, 0.03)
otra    <- c(0.55, 0.40, 0.16, 0.05, 0.01)

norma   <- function(x) sqrt(sum(x^2))
coseno  <- function(a, b) sum(a * b) / (norma(a) * norma(b))

data.frame(comparacion = c("muestra", "otra"),
           distancia = round(c(norma(patron - muestra), norma(patron - otra)), 3),
           coseno    = round(c(coseno(patron, muestra), coseno(patron, otra)), 4))
```

**Interpreta:** un coseno alto indica formas parecidas, no identidad comprobada. Dos sustancias con el mismo cromóforo pueden dar espectros casi iguales. ¿Qué otra prueba pedirías?

## ¿Se disuelven igual dos tabletas?

Para comparar un genérico con el producto de referencia se mide el porcentaje disuelto en varios tiempos. Cada perfil es un vector. El **factor de similitud** $f_2$ depende de la distancia entre ambos:

$$
f_2 = 50\,\log_{10}\!\left(\frac{100}{\sqrt{1 + \dfrac{\lVert\mathbf{R}-\mathbf{T}\rVert^2}{n}}}\right).
$$

Si los perfiles son idénticos, la distancia es 0 y $f_2 = 100$. El criterio habitual acepta $f_2 \ge 50$, que equivale a una diferencia media cercana al 10 %.

```r
f2 <- function(ref, prueba) 50 * log10(100 / sqrt(1 + sum((ref - prueba)^2) / length(ref)))

tiempo     <- c(10, 15, 20, 30)          # min
referencia <- c(28, 51, 71, 88)          # % disuelto
generico_1 <- c(22, 44, 66, 85)
generico_2 <- c(10, 28, 50, 70)

c(generico_1 = f2(referencia, generico_1), generico_2 = f2(referencia, generico_2))

par_libro()
plot(tiempo, referencia, type = "b", pch = 16, lwd = 3, col = "#0f6b5c", ylim = c(0, 100),
     xlab = "Tiempo (min)", ylab = "Disuelto (%)", main = "Perfiles de disolución")
lines(tiempo, generico_1, type = "b", pch = 17, lwd = 2, col = "#4b5fa8")
lines(tiempo, generico_2, type = "b", pch = 15, lwd = 2, col = "#b4570b")
legend("bottomright", c("Referencia", "Genérico 1", "Genérico 2"), pch = c(16, 17, 15),
       col = c("#0f6b5c", "#4b5fa8", "#b4570b"), lwd = 2, bty = "n")
```

:::note El cálculo no es toda la norma
La guía regulatoria también fija cuántas unidades ensayar, la variabilidad permitida y qué tiempos incluir. Por ejemplo, no se debe usar más de un punto después del 85 % disuelto.
:::

## Geometría de una molécula

Las coordenadas de los átomos permiten calcular longitudes y ángulos de enlace. En el agua, con el oxígeno en el origen y las distancias en ångströms:

$$
\mathbf{h}_1 = (0.757,\; 0.586,\; 0), \qquad \mathbf{h}_2 = (-0.757,\; 0.586,\; 0).
$$

El ángulo H–O–H es el ángulo entre esos dos vectores:

$$
\cos\theta = \frac{-0.757^2 + 0.586^2}{0.757^2+0.586^2} \approx -0.251
\;\Longrightarrow\; \theta \approx 104.5^\circ.
$$

```r
O  <- c(0, 0, 0)
H1 <- c( 0.757, 0.586, 0)
H2 <- c(-0.757, 0.586, 0)

enlace <- function(a, b) sqrt(sum((a - b)^2))
angulo <- function(a, centro, b) {
  x <- a - centro; y <- b - centro
  acos(sum(x * y) / sqrt(sum(x^2) * sum(y^2))) * 180 / pi
}
c(OH = enlace(O, H1), HH = enlace(H1, H2), HOH = angulo(H1, O, H2))
```

El mismo cálculo, con las coordenadas de una proteína, sirve para medir a qué distancia queda un fármaco de un aminoácido del sitio activo.

:::warning Errores frecuentes
- **Comparar con distancia cuando interesa la forma.** Una dilución parecería otra sustancia.
- **Comparar con coseno cuando interesa la cantidad.** Una dosis doble daría coseno 1.
- **Restar vectores con tiempos distintos.** Las componentes deben corresponder a la misma medición.
- **Medir el ángulo desde el origen** y no desde el átomo central.
:::

## Practica

### Base

**1.** Una tableta tiene 500 mg de activo, 120 mg de excipiente y 10 mg de lubricante. Los precios son 0.08, 0.01 y 0.05 pesos por mg. ¿Cuánto cuestan los ingredientes de una tableta?

```r
respuesta <- NA
comprobar("2.2-a", respuesta)
```

**2.** Calcula la similitud de coseno entre $(1,2,2)$ y $(2,2,1)$.

```r
respuesta <- NA
comprobar("2.2-b", respuesta)
```

### Ampliación

**3.** Un perfil de referencia es $(20, 50, 75, 90)$ y el de prueba es $(18, 45, 71, 88)$. Calcula $f_2$ y di si cumple el criterio.

```r
respuesta <- NA
comprobar("2.2-c", respuesta)
```

<details>
<summary>Pista</summary>

La suma de los cuadrados de las diferencias es $4+25+16+4 = 49$, y $n = 4$.

</details>

**4.** Construye un perfil de prueba que difiera de la referencia exactamente en 10 puntos en cada tiempo. ¿Qué $f_2$ obtienes? Explica por qué el límite se fijó en 50.

### Reto

**5.** Un perfil de prueba está siempre por **encima** de la referencia y otro siempre por **debajo**, con las mismas diferencias. ¿Los distingue $f_2$? ¿Los distinguiría un médico? Propón una medida que sí los separe.

## Para cerrar

Para cada caso, di si usarías distancia o coseno y por qué: identificar una sustancia, comprobar la dosis de una tableta, comparar dos lotes.
