---
title: "3.4 Optimización de funciones de varias variables"
sidebar_label: "3.4 Optimización"
slug: /capitulo-3/optimizacion/
description: Qué es optimizar en varias variables y cuándo usar puntos críticos o multiplicadores de Lagrange.
---

Optimizar es encontrar la combinación que da el mejor resultado: el mayor rendimiento, el menor costo o el menor error. Antes de calcular, responde dos preguntas:

1. **¿Qué quiero maximizar o minimizar?** Es la función objetivo, $f(x,y)$.
2. **¿Soy libre de elegir $x$ y $y$?** Si deben cumplir una condición, hay una **restricción**, $g(x,y) = c$.

| Situación | Restricción | Método |
| --- | --- | --- |
| Temperatura y pH de mayor rendimiento | Ninguna | [3.4.1 Extremos relativos](extremos-relativos.md) |
| Recta que mejor ajusta una curva de calibración | Ninguna | [3.4.2 Aplicaciones de extremos relativos](aplicaciones-extremos-relativos.md) |
| Dos fármacos con un límite de toxicidad | Carga tóxica fija | [3.4.3 Multiplicadores de Lagrange](multiplicadores-lagrange.md) |
| Frasco de 500 mL con el menor material | Volumen fijo | [3.4.3 Multiplicadores de Lagrange](multiplicadores-lagrange.md) |
| Corregir una mezcla cambiándola lo menos posible | Masa total y contenido de activo | [3.4.4 Aplicaciones de Lagrange](aplicaciones-lagrange.md) |

## Relativo y absoluto

Un máximo **relativo** es el mejor valor entre los puntos cercanos. Un máximo **absoluto** es el mejor de todo el dominio. En un paisaje, cada cima es un máximo relativo. Solo la más alta es el absoluto.

**Teorema (Weierstrass).** Una función continua en una región **cerrada y acotada** alcanza su máximo y su mínimo absolutos. Pueden estar en el interior o en el borde.

De ahí sale un procedimiento para esas regiones:

1. Halla los puntos críticos del interior, con 3.4.1.
2. Halla los candidatos del borde, con 3.4.3 o parametrizándolo.
3. Evalúa $f$ en todos y compara.

En [3.4.4](aplicaciones-lagrange.md) lo aplicarás a una región segura de operación.

**Predice:** la función $f(x,y) = x + y$ no tiene ningún punto crítico. ¿Puede tener un máximo en el disco $x^2+y^2 \le 1$?

```r
# Exploración: evalúa f en muchos puntos del disco
f <- function(x, y) x + y
malla <- expand.grid(x = seq(-1, 1, by = 0.01), y = seq(-1, 1, by = 0.01))
malla <- malla[malla$x^2 + malla$y^2 <= 1, ]
malla$f <- f(malla$x, malla$y)
malla[which.max(malla$f), ]
```

**Interpreta:** ¿el mejor punto está en el interior o en el borde? En 3.4.3 lo hallarás de forma exacta.
