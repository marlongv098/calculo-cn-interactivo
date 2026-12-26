---
title: "1.3 Aplicaciones de primer orden"
sidebar_label: "1.3 Aplicaciones de primer orden"
description: Enfriamiento de Newton, problemas de mezclas y decaimiento radiactivo con ejemplos de química farmacéutica.
---

Un jarabe sale del tanque de preparación a 80 °C y solo puede envasarse a 25 °C. Una solución salina debe llegar al 90 % de su concentración final. Un radiofármaco se prepara por la mañana y se usa por la tarde. Los tres problemas parecen distintos, pero comparten el mismo modelo.

## Un método para todos

1. **Nombra** la cantidad que cambia y sus unidades.
2. **Plantea** el balance: cambio = lo que entra − lo que sale.
3. **Resuelve** la ecuación con la condición inicial.
4. **Calibra** la constante con un dato medido.
5. **Interpreta:** revisa unidades, valor inicial y comportamiento a largo plazo.

## Enfriamiento de Newton

La rapidez con que cambia la temperatura es proporcional a la diferencia con el ambiente:

$$
\frac{dT}{dt} = -k\,(T - T_a).
$$

**Predice:** si el jarabe tardó 10 minutos en bajar de 80 °C a 50 °C, ¿tardará otros 10 minutos en bajar de 50 °C a 20 °C, que es la temperatura del cuarto?

```recorrido enfriamiento
## La diferencia es lo que importa
El jarabe está a 80 °C y el cuarto a 20 °C. La diferencia, 60 °C, es lo que impulsa el enfriamiento.
## Al inicio se enfría rápido
La rapidez inicial es $60k$. Si se mantuviera, la temperatura seguiría la recta.

> No se mantiene: al enfriarse, la diferencia disminuye y la rapidez también.
## La diferencia se reduce a la mitad
En 10 minutos la diferencia pasa de 60 a 30 °C. En los 10 siguientes pasa de 30 a 15 °C.

El jarabe llega a 35 °C a los 20 minutos, no a 20 °C.
## Hazlo tú
Un $k$ mayor equivale a agitar o a usar un recipiente con más superficie. ¿Qué $k$ permite envasar antes de 20 minutos?
```

### Solución

Con $u = T - T_a$ la ecuación se convierte en $u' = -k\,u$, que ya conoces. Por tanto

$$
T(t) = T_a + (T_0 - T_a)\,e^{-kt}.
$$

**Calibramos** con el dato $T(10) = 50$:

$$
50 = 20 + 60\,e^{-10k}
\;\Longrightarrow\;
k = \frac{\ln 2}{10} \approx 0.0693\ \text{min}^{-1}.
$$

**Respondemos:** el jarabe llega a 25 °C cuando $5 = 60\,e^{-kt}$, es decir,

$$
t = \frac{\ln 12}{k} \approx 35.8\ \text{min}.
$$

```r
Ta <- 20; T0 <- 80
k  <- log((T0 - Ta) / (50 - Ta)) / 10       # calibración con T(10) = 50
Temp <- function(t) Ta + (T0 - Ta) * exp(-k * t)

t25 <- uniroot(function(t) Temp(t) - 25, c(0, 200))$root
c(k = k, minutos = t25)

par_libro()
curve(Temp, 0, 60, lwd = 3, col = "#0f6b5c", ylim = c(0, 85),
      xlab = "Tiempo (min)", ylab = "Temperatura (°C)", main = "Enfriamiento del jarabe")
abline(h = c(Ta, 25), lty = c(2, 3), col = c("#b4570b", "#555555"))
points(t25, 25, pch = 16, cex = 1.4, col = "#b4570b")
```

**Interpreta:** según el modelo, ¿el jarabe llega alguna vez a exactamente 20 °C? ¿Y en la práctica?

## Mezclas

Un tanque contiene un volumen $V$ de solución bien agitada. Entra líquido con cierta concentración y sale mezcla. Si $A(t)$ es la masa de soluto,

$$
\frac{dA}{dt} = \underbrace{c_{\text{ent}}\,q_{\text{ent}}}_{\text{masa que entra}} - \underbrace{\frac{A}{V(t)}\,q_{\text{sal}}}_{\text{masa que sale}}.
$$

Cada término es *concentración × caudal*, así que sus unidades son g/min.

### Ejemplo 1. Volumen constante

Un tanque tiene 100 L de agua. Entran 5 L/min de solución salina de 9 g/L y salen 5 L/min. ¿Cuándo alcanza el 90 % de la concentración final?

El volumen no cambia, de modo que

$$
\frac{dA}{dt} = 45 - \frac{A}{20},\quad A(0) = 0
\;\Longrightarrow\;
A(t) = 900\,\big(1 - e^{-t/20}\big).
$$

A largo plazo hay 900 g en 100 L: los 9 g/L de la entrada. El 90 % se alcanza cuando $e^{-t/20} = 0.1$, en $t = 20\ln 10 \approx 46$ min.

**Interpreta:** el número $V/q = 20$ min es el tiempo que tarda en renovarse un volumen de tanque. ¿Por qué no basta con ese tiempo para llenar el tanque de solución a 9 g/L?

### Ejemplo 2. Volumen variable

Ahora entran 6 L/min de la misma solución y salen 4 L/min. El volumen crece: $V(t) = 100 + 2t$.

$$
\frac{dA}{dt} = 54 - \frac{4A}{100+2t} = 54 - \frac{2A}{50+t}.
$$

La ecuación ya no es separable, pero sí lineal. El factor integrante es $\mu = (50+t)^2$ y, con $A(0) = 0$,

$$
A(t) = 18\,(50+t) - \frac{18\cdot 50^3}{(50+t)^2}.
$$

Comprobamos la fórmula con `deSolve`, un paquete de R que resuelve ecuaciones diferenciales de forma numérica. Recibe solo la ecuación y la condición inicial:

```r
library(deSolve)

tanque <- function(t, A, p) list(9 * 6 - 4 * A / (100 + 2 * t))
num    <- ode(y = c(A = 0), times = seq(0, 50, by = 10), func = tanque, parms = NULL)

formula <- function(t) 18 * (50 + t) - 18 * 50^3 / (50 + t)^2

data.frame(minuto = num[, "time"],
           deSolve = round(num[, "A"], 3),
           formula = round(formula(num[, "time"]), 3),
           g_por_L = round(num[, "A"] / (100 + 2 * num[, "time"]), 3))
```

## Decrecimiento radiactivo

Cada núcleo radiactivo tiene la misma probabilidad de desintegrarse por unidad de tiempo. Por eso la actividad disminuye en proporción a sí misma:

$$
\frac{dA}{dt} = -\lambda A
\;\Longrightarrow\;
A(t) = A_0\,e^{-\lambda t} = A_0\,2^{-t/T_{1/2}},
\qquad \lambda = \frac{\ln 2}{T_{1/2}}.
$$

| Radionúclido | Periodo de semidesintegración | Uso |
| --- | --- | --- |
| Flúor-18 | 109.8 min | Tomografía por emisión de positrones |
| Tecnecio-99m | 6.01 h | Gammagrafía |
| Yodo-131 | 8.02 días | Tratamiento de tiroides |

### Ejemplo 3. Preparar a las 8 para usar a las 14

Un estudio necesita 740 MBq de tecnecio-99m a las 14:00. ¿Qué actividad debe tener la jeringa si se prepara a las 8:00?

Pasan 6 horas, casi un periodo completo, así que **esperamos cerca del doble**:

$$
A_0 = 740\cdot 2^{6/6.01} \approx 1478\ \text{MBq}.
$$

```r
semivida <- 6.01
A0 <- 740 * 2^(6 / semivida)
A  <- function(t) A0 * 2^(-t / semivida)

c(preparar = A0, a_las_14 = A(6), a_las_24_h = A(24))

par_libro()
curve(A, 0, 24, lwd = 3, col = "#0f6b5c", ylim = c(0, 1500), xaxt = "n",
      xlab = "Horas desde la preparación", ylab = "Actividad (MBq)", main = "Tecnecio-99m")
axis(1, at = seq(0, 24, by = 6))
points(6, A(6), pch = 16, cex = 1.4, col = "#b4570b")
```

### Hallar la constante a partir de mediciones

Como $\ln A = \ln A_0 - \lambda t$, los datos deben caer sobre una recta de pendiente $-\lambda$. El ajuste lineal aprovecha todas las mediciones, no solo dos.

```r
horas <- c(0, 2, 4, 6, 8, 10)
MBq   <- c(1002, 789, 634, 498, 399, 315)

ajuste <- lm(log(MBq) ~ horas)
lambda <- -coef(ajuste)[["horas"]]
c(lambda = lambda, semivida = log(2) / lambda)
```

## Un solo modelo

| Problema | Cantidad que decae | Constante | A largo plazo |
| --- | --- | --- | --- |
| Enfriamiento | $T - T_a$ | $k$ | $T_a$ |
| Mezcla con volumen fijo | $A - c_{\text{ent}}V$ | $q/V$ | $c_{\text{ent}}V$ |
| Radiactividad | $A$ | $\lambda$ | 0 |
| Infusión | $A - R/k$ | $k$ | $R/k$ |

En los cuatro, **la distancia al equilibrio decae de forma exponencial**.

:::warning Errores frecuentes
- **Aplicar la exponencial a la temperatura completa.** Lo que decae es $T - T_a$.
- **Usar $V$ constante** cuando los caudales de entrada y salida son distintos.
- **Mezclar unidades:** $k$ en $\text{min}^{-1}$ con $t$ en horas.
- **Confundir masa con concentración.** El balance se plantea con masa.
:::

## Practica

### Base

**1.** ¿A qué temperatura está el jarabe a los 20 minutos?

```r
respuesta <- NA
comprobar("1.3-a", respuesta)
```

**2.** En el ejemplo 1 de mezclas, ¿a los cuántos minutos la concentración es la mitad de la final?

```r
respuesta <- NA
comprobar("1.3-b", respuesta)
```

<details>
<summary>Pista</summary>

Resuelve $1 - e^{-t/20} = \tfrac12$.

</details>

### Ampliación

**3.** El mismo estudio con tecnecio-99m se prepara a las 6:00 para usarse a las 14:00. ¿Con qué actividad, en MBq?

```r
respuesta <- NA
comprobar("1.3-c", respuesta)
```

**4.** El cuarto de envasado sube a 24 °C. Sin calcular, di si es viable esperar a que el jarabe llegue a 25 °C. Luego usa el código y decide qué cambiarías en el proceso.

### Reto

**5.** El tanque del ejemplo 2 tiene capacidad para 200 L. Halla en qué momento se llena y qué concentración tiene entonces. Después modifica el modelo para que, al llenarse, los dos caudales sean de 6 L/min.

<details>
<summary>Verifica la primera parte</summary>

Se llena a los 50 minutos con 1575 g de sal, es decir, 7.875 g/L.

</details>

## Para cerrar

Elige un proceso de tu carrera que no esté en esta sección y completa la tabla «Un solo modelo» con una fila nueva. ¿Qué supuesto tendría que fallar para que el modelo dejara de servir?
