---
title: "2.5 Aplicaciones de matrices y sistemas"
sidebar_label: "2.5 Aplicaciones de matrices y sistemas"
description: Análisis de mezclas por espectrofotometría, planeación, balance de reacciones, compartimentos y cadenas de Markov.
---

Un analgésico combina paracetamol y cafeína. El espectrofotómetro mide la absorbancia **total**, sin decir cuánto aporta cada uno. Con una sola lectura no se pueden separar. Con dos, sí.

## Cómo plantear un sistema

1. **Nombra** las incógnitas con sus unidades.
2. **Escribe** una ecuación por cada balance o medición.
3. **Ordena** los coeficientes: una columna por incógnita, una fila por ecuación.
4. **Resuelve** y comprueba en las ecuaciones originales.
5. **Interpreta:** ¿los valores son posibles?

## Dos fármacos en una sola muestra

Según la ley de Beer, con celda de 1 cm, la absorbancia es *absortividad × concentración*. Si las sustancias no interactúan, los aportes se suman:

$$
\begin{pmatrix}A_{243}\\A_{273}\end{pmatrix}
= \begin{pmatrix}0.066 & 0.012\\0.016 & 0.050\end{pmatrix}
\begin{pmatrix}c_P\\c_C\end{pmatrix}.
$$

Las filas son longitudes de onda, en nm. Las columnas son paracetamol y cafeína, con concentraciones en mg/L.

**Predice:** ¿funcionaría el método si eligiéramos dos longitudes de onda en las que ambos fármacos absorben en la misma proporción?

```recorrido mezcla
## El paracetamol
12 mg/L de paracetamol. Absorbe sobre todo cerca de 243 nm.
## La cafeína
5 mg/L de cafeína, con máximo cerca de 273 nm. Las curvas se traslapan: en ninguna longitud de onda aparece una sola.
## Lo que mide el equipo
El instrumento registra la **suma**. A partir de una lectura no se sabe cuánto aporta cada fármaco.
## Dos lecturas, dos ecuaciones
$A_{243} = 0.852$ y $A_{273} = 0.442$. Son dos ecuaciones con dos incógnitas.

> Se eligen los máximos porque allí las dos proporciones son muy distintas.
## Hazlo tú
Cambia la cafeína. Las **dos** lecturas se mueven, por eso no basta con mirar solo 273 nm.
```

### Solución

Aquí $\det K = 0.066\cdot0.050 - 0.012\cdot0.016 = 0.003108$, distinto de cero. La solución es única:

$$
\mathbf{c} = K^{-1}\mathbf{A} = (12,\; 5)\ \text{mg/L}.
$$

```r
K <- matrix(c(0.066, 0.012,
              0.016, 0.050), nrow = 2, byrow = TRUE,
            dimnames = list(c("243 nm", "273 nm"), c("paracetamol", "cafeina")))
lectura <- c(0.852, 0.442)

solve(K, lectura)
```

### ¿Qué tan confiable es?

Toda lectura tiene error. Simulamos mil mediciones con un error típico de 0.005 en cada absorbancia:

```r
set.seed(1)
simular <- function(K, conc, n = 1000) {
  A <- as.vector(K %*% conc)
  t(replicate(n, solve(K, A + rnorm(2, sd = 0.005))))
}
buena <- simular(K, c(12, 5))

# Dos longitudes de onda casi proporcionales
K2   <- matrix(c(0.050, 0.020,
                 0.045, 0.019), nrow = 2, byrow = TRUE)
mala <- simular(K2, c(12, 5))

round(rbind(maximos = apply(buena, 2, sd), proporcionales = apply(mala, 2, sd)), 2)
```

**Interpreta:** la tabla muestra la desviación de cada concentración, en mg/L. El segundo sistema también tiene solución única, pero es casi inútil. Un determinante cercano a cero, comparado con el tamaño de las entradas, es una señal de alerta.

## Planear la producción

Una planta fabrica lotes de tabletas, cápsulas y jarabe. Cada lote consume horas de tres equipos, y se quieren usar **todas** las horas del mes:

| Horas por lote | Tabletas | Cápsulas | Jarabe | Disponibles |
| --- | --- | --- | --- | --- |
| Mezclado | 10 | 12 | 15 | 960 |
| Envasado | 6 | 8 | 12 | 660 |
| Control de calidad | 12 | 12 | 18 | 1080 |

```r
H <- matrix(c(10, 12, 15,
               6,  8, 12,
              12, 12, 18), nrow = 3, byrow = TRUE,
            dimnames = list(NULL, c("tabletas", "capsulas", "jarabe")))
horas <- c(mezclado = 960, envasado = 660, control = 1080)

solve(H, horas)

# ¿Y si mezclado se queda sin 80 horas por mantenimiento?
solve(H, horas - c(80, 0, 0))
```

**Interpreta:** el segundo resultado incluye un número negativo de lotes. El sistema sigue teniendo solución, pero el plan no existe: con esas horas es imposible ocupar los tres equipos por completo.

## Balancear una reacción

La oxidación de la glucosa, $x_1\,\text{C}_6\text{H}_{12}\text{O}_6 + x_2\,\text{O}_2 \to x_3\,\text{CO}_2 + x_4\,\text{H}_2\text{O}$, conserva cada elemento:

$$
\begin{aligned}
\text{C:}\quad & 6x_1 - x_3 = 0\\
\text{H:}\quad & 12x_1 - 2x_4 = 0\\
\text{O:}\quad & 6x_1 + 2x_2 - 2x_3 - x_4 = 0
\end{aligned}
$$

Hay cuatro incógnitas y tres ecuaciones. El sistema tiene **infinitas soluciones**, como debe ser: si una ecuación química está balanceada, su doble también. Fijamos $x_1 = 1$ y resolvemos las demás:

```r
# Columnas: O2, CO2, H2O. El aporte de la glucosa (x1 = 1) pasa al otro lado.
M <- matrix(c(0, -1,  0,
              0,  0, -2,
              2, -2, -1), nrow = 3, byrow = TRUE)
glucosa <- c(C = 6, H = 12, O = 6)

c(glucosa = 1, setNames(solve(M, -glucosa), c("O2", "CO2", "H2O")))
```

La reacción es $\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \to 6\,\text{CO}_2 + 6\,\text{H}_2\text{O}$.

## Equilibrio en dos compartimentos

En [1.5](../capitulo-1/aplicaciones-segundo-orden.md) viste cómo se reparte un fármaco entre sangre y tejidos. Si se administra por goteo a razón constante $R$, con el tiempo las cantidades dejan de cambiar. En ese **estado estacionario** las derivadas son cero y las ecuaciones diferenciales se vuelven un sistema lineal:

$$
\begin{pmatrix}k_{10}+k_{12} & -k_{21}\\ -k_{12} & k_{21}\end{pmatrix}
\begin{pmatrix}A_1\\A_2\end{pmatrix} = \begin{pmatrix}R\\0\end{pmatrix}.
$$

```r
k10 <- 0.2; k12 <- 0.5; k21 <- 0.3     # 1/h
R0  <- 40                               # mg/h

E <- matrix(c(k10 + k12, -k21,
              -k12,       k21), nrow = 2, byrow = TRUE)
setNames(solve(E, c(R0, 0)), c("sangre", "tejidos"))   # mg
```

**Interpreta:** en sangre quedan 200 mg, la misma cantidad que obtuviste en 1.2 con un solo compartimento. ¿Por qué los tejidos no cambian ese valor?

## Pacientes que siguen el tratamiento

De un mes a otro, el 90 % de los pacientes que toman bien su medicamento sigue haciéndolo, y el 30 % de los que lo habían abandonado lo retoma. La **matriz de transición** tiene en cada columna el estado actual y en cada fila el siguiente:

$$
P = \begin{pmatrix}0.9&0.3\\0.1&0.7\end{pmatrix}, \qquad \mathbf{x}_{n+1} = P\,\mathbf{x}_n.
$$

Cada columna suma 1, porque todo paciente termina en alguno de los dos estados. Esto es una **cadena de Markov**.

```r
P <- matrix(c(0.9, 0.3,
              0.1, 0.7), nrow = 2, byrow = TRUE)

evolucion <- function(x, meses) {
  salida <- x
  for (i in seq_len(meses)) { x <- P %*% x; salida <- cbind(salida, x) }
  salida[1, ]
}

par_libro()
plot(0:12, evolucion(c(1, 0), 12), type = "b", pch = 16, lwd = 3, col = "#0f6b5c",
     ylim = c(0, 1), xlab = "Mes", ylab = "Proporción con adherencia",
     main = "Dos poblaciones, un mismo destino")
lines(0:12, evolucion(c(0.2, 0.8), 12), type = "b", pch = 17, lwd = 3, col = "#b4570b")
legend("bottomright", c("Empieza con 100 %", "Empieza con 20 %"), pch = c(16, 17),
       col = c("#0f6b5c", "#b4570b"), lwd = 3, bty = "n")
```

A largo plazo la proporción deja de cambiar: $P\mathbf{x} = \mathbf{x}$. Junto con $x_1 + x_2 = 1$, es otro sistema lineal:

$$
-0.1x_1 + 0.3x_2 = 0,\quad x_1+x_2 = 1
\;\Longrightarrow\;
\mathbf{x} = (0.75,\; 0.25).
$$

```r
solve(rbind(c(-0.1, 0.3), c(1, 1)), c(0, 1))
```

**Interpreta:** el 75 % no depende de cómo comenzó el grupo. ¿Qué convendría más: subir el 90 % a 95 % o subir el 30 % a 45 %? Compruébalo.

:::warning Errores frecuentes
- **Intercambiar filas y columnas de $K$.** Cada fila es una medición, cada columna una sustancia.
- **Aceptar resultados negativos** en masas, concentraciones o lotes.
- **Creer que una solución única es una solución confiable.** Revisa si las filas son casi proporcionales.
- **Escribir $P$ con los estados actuales en las filas** y multiplicar por la derecha. Decide una convención y verifica qué debe sumar 1.
:::

## Practica

### Base

**1.** Con la misma matriz $K$, otra muestra da $A_{243} = 0.648$ y $A_{273} = 0.628$. Halla las concentraciones de paracetamol y cafeína.

```r
respuesta <- c(NA, NA)
comprobar("2.5-a", respuesta)
```

**2.** Balancea la combustión del etanol, $\text{C}_2\text{H}_6\text{O} + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$. Escribe los cuatro coeficientes enteros más pequeños.

```r
respuesta <- c(NA, NA, NA, NA)
comprobar("2.5-b", respuesta)
```

### Ampliación

**3.** Si la matriz de transición fuera $\begin{pmatrix}0.8&0.4\\0.2&0.6\end{pmatrix}$, ¿qué proporción de cada grupo habría a largo plazo?

```r
respuesta <- c(NA, NA)
comprobar("2.5-c", respuesta)
```

<details>
<summary>Pista</summary>

En equilibrio, los que abandonan igualan a los que retoman: $0.2x_1 = 0.4x_2$, con $x_1+x_2 = 1$.

</details>

**4.** Un paciente necesita cada día 1000 mg de calcio, 15 mg de hierro y 90 mg de vitamina C. Busca la composición de tres suplementos, plantea el sistema y resuélvelo. ¿La solución es razonable?

### Reto

**5.** Se añade una tercera lectura a la mezcla: a 258 nm las absortividades son 0.046 y 0.035, y se mide 0.729. Ahora hay más ecuaciones que incógnitas y, por el error de medición, ninguna solución exacta. `qr.solve(K3, lecturas)` da la mejor aproximación por mínimos cuadrados. Compárala con la solución de dos lecturas y argumenta cuál usarías.

## Para cerrar

Elige una de las cinco aplicaciones. ¿Qué representan las filas, las columnas y las incógnitas? ¿Qué significaría, en ese contexto, que el determinante fuera cero?
