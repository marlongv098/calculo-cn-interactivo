---
id: intro
slug: /
title: Notas de clase Cálculo CN
sidebar_label: Introducción
description: Notas interactivas de cálculo y ecuaciones diferenciales con R para estudiantes de química farmacéutica.
---

**Marlon Gómez**

Un paciente recibe 500 mg de un antibiótico por vía oral. ¿Cuánto fármaco habrá en su sangre dentro de tres horas? ¿Cuándo llegará al máximo? ¿Cada cuánto hay que repetir la dosis?

Ninguna de esas preguntas se responde con una sola medición. Se responden con un **modelo**: una ecuación que dice cómo cambia una cantidad y que, al resolverse, predice su valor en cualquier momento. Estas notas enseñan a plantear esos modelos, a resolverlos a mano y a comprobarlos con R.

## Por qué cálculo en química farmacéutica

La derivada describe la rapidez con que algo cambia. La integral acumula ese cambio. Con esas dos ideas se estudian problemas que encontrarás en el laboratorio, en la planta y en la clínica:

| Situación | Lo que cambia | Herramienta |
| --- | --- | --- |
| Exposición total a un fármaco | Concentración en plasma | Integral definida (área bajo la curva) |
| Eliminación de un medicamento | Cantidad en el cuerpo | Ecuación de primer orden |
| Enfriamiento de un jarabe antes de envasar | Temperatura | Ley de enfriamiento de Newton |
| Preparación de una solución en un tanque | Masa de soluto | Problema de mezclas |
| Vigencia de un radiofármaco | Actividad | Decaimiento radiactivo |
| Absorción de una tableta | Concentración que sube y luego baja | Ecuación de segundo orden |

## Los capítulos

El **[capítulo 1](capitulo-1/index.md)** sigue una cantidad en el tiempo, con integrales y ecuaciones diferenciales. El **[capítulo 2](capitulo-2/index.md)** trabaja con muchas cantidades a la vez, con vectores, matrices y sistemas: comparar espectros, planear un pedido de materia prima o separar los fármacos de una mezcla. El **[capítulo 3](capitulo-3/index.md)** estudia cantidades que dependen de varias variables y busca la mejor combinación: la temperatura y el pH de mayor rendimiento, o el envase con menos material.

Al terminar el capítulo 1 podrás:

1. Elegir y aplicar una técnica de integración: sustitución, partes o fracciones parciales.
2. Resolver ecuaciones diferenciales de primer orden separables y lineales.
3. Modelar enfriamiento, mezclas y decaimiento radiactivo, e interpretar el resultado con sus unidades.
4. Resolver ecuaciones homogéneas de segundo orden en sus tres casos.
5. Usar R para calcular, graficar y verificar cada solución.

Al terminar el capítulo 2 podrás:

1. Operar con vectores y usar distancias y ángulos para comparar datos.
2. Multiplicar matrices y reconocer cuándo existe la inversa.
3. Resolver sistemas con Gauss-Jordan e interpretar si tienen una, ninguna o infinitas soluciones.

Al terminar el capítulo 3 podrás:

1. Interpretar superficies, curvas de nivel, derivadas parciales y gradientes.
2. Reconocer las superficies cuádricas por sus trazas.
3. Optimizar con puntos críticos y con multiplicadores de Lagrange.

## Cómo usar estas notas

Cada sección sigue el mismo orden: una situación, una predicción, el cálculo a mano, la verificación en R y la interpretación. **Haz la predicción antes de seguir leyendo**, aunque te equivoques: comparar lo que esperabas con lo que ocurre es parte del aprendizaje.

El código se ejecuta aquí mismo, sin instalar nada. Pruébalo: cambia la dosis o la constante y vuelve a ejecutar.

```r
dosis <- 100      # concentración inicial, mg/L
k     <- 0.2      # constante de eliminación, 1/h
horas <- c(0, 2, 4, 8, 12)

round(dosis * exp(-k * horas), 1)
```

- **Ejecutar** corre la celda. También sirve `Ctrl + Enter`.
- **Ejecutar hasta aquí** corre, en orden, todas las celdas anteriores de la página. Úsalo si R dice que no encuentra un objeto.
- **Restablecer** recupera el código original.

La primera ejecución descarga R en el navegador y puede tardar. Las siguientes son inmediatas.

## Antes de empezar

Necesitas derivar funciones básicas, manejar exponenciales y logaritmos, y leer una gráfica. Si no has usado R, revisa primero [R básico](apendices/r-basico.md) y [Funciones en R](apendices/funciones-en-r.md).

:::caution Los datos son didácticos
Las dosis y constantes de estas notas se eligieron para que las cuentas sean claras. No deben usarse para decisiones clínicas.
:::

[Empezar el capítulo 1](capitulo-1/index.md) · [Ir al capítulo 2](capitulo-2/index.md) · [Ir al capítulo 3](capitulo-3/index.md)
