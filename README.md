# Notas de clase Cálculo CN

Autor: Marlon Gómez

Notas interactivas con R para estudiantes de química farmacéutica.

**Leer el libro:** https://marlongv098.github.io/calculo-cn-interactivo/

## Editar

El contenido está en `docs/`, en archivos `.md`. Cada cambio en la rama `main` se publica solo.

| Bloque en el `.md` | Resultado |
| --- | --- |
| ` ```r ` | Celda de R que se edita y se ejecuta en la página |
| ` ```r fijo ` | Código R que solo se muestra |
| ` ```recorrido nombre ` | Explicación por pasos. Cada `## título` es un paso |

- Las ecuaciones en bloque llevan `$$` en su propia línea, antes y después.
- Las figuras de los recorridos están en `src/figuras/index.js`. Cada paso puede dibujar una gráfica, matrices o una superficie en 3D.
- Las respuestas de `comprobar()` están en `static/r/ayudas.R`.

## Trabajar en tu computador

Requiere Node 20 o superior.

```
npm install
npm start      # vista previa
npm test       # ejecuta todo el código R del libro
npm run build
```
