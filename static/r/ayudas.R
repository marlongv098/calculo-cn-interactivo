# Funciones que el libro carga antes de ejecutar cualquier celda.
.respuestas <- list(
  "1.1-a" = list(v = 200 * (1 - exp(-2.4)), e = list(
    list(v = 80 * (1 - exp(-2.4)), m = "Falta dividir entre k = 0.4 al integrar la exponencial."),
    list(v = -200 * (1 - exp(-2.4)), m = "Revisa el signo: un área bajo una curva positiva es positiva."),
    list(v = 200, m = "Ese es el valor hasta infinito. Aquí el límite superior es 6."))),
  "1.1-b" = list(v = 2500 / 500, e = list(
    list(v = 500 / 2500, m = "Invertiste el cociente: es AUMC entre AUC."),
    list(v = 2500, m = "Ese es el AUMC. Falta dividir entre el AUC."))),
  "1.1-c" = list(v = 2 * log(2) + log(5 / 6), e = list(
    list(v = 2 * log(2) - log(5 / 6), m = "Revisa el signo del segundo término (B = -1)."))),
  "1.2-a" = list(v = log(4) / 0.2, e = list(
    list(v = -log(4) / 0.2, m = "El tiempo no puede ser negativo. Revisa el signo del logaritmo."),
    list(v = log10(4) / 0.2, m = "Usaste logaritmo en base 10. En R, log() es el natural."))),
  "1.2-b" = list(v = 200, e = list(
    list(v = 10, m = "Multiplicaste R por k. En equilibrio, R = k A."),
    list(v = 40, m = "Esa es la tasa de infusión, no la cantidad en equilibrio."))),
  "1.3-a" = list(v = 60 * exp(-log(2) / 10 * 20) + 20, e = list(
    list(v = 15, m = "Esa es la diferencia con el ambiente. Falta sumar los 20 °C."),
    list(v = 80 * exp(-log(2) / 10 * 20), m = "Olvidaste restar la temperatura ambiente antes de aplicar la exponencial."))),
  "1.3-b" = list(v = 20 * log(2), e = list(
    list(v = 10, m = "El tanque no se llena de forma lineal: la salida también crece."),
    list(v = log(2) / 20, m = "Multiplicaste por 1/20 en lugar de dividir."))),
  "1.3-c" = list(v = 740 * 2^(8 / 6.01), e = list(
    list(v = 740 * 2^(-8 / 6.01), m = "Decaíste en lugar de retroceder: a las 6:00 había más actividad, no menos."))),
  "1.4-a" = list(v = c(-3, -1), orden = TRUE, e = list(
    list(v = c(1, 3), m = "Los signos están invertidos: r^2 + 4r + 3 = (r + 1)(r + 3)."))),
  "1.4-b" = list(v = 6, e = list(
    list(v = 9, m = "Ese es c. Se pide b, con b^2 = 4ac."),
    list(v = 36, m = "Ese es b^2. Falta la raíz cuadrada."))),
  "1.5-a" = list(v = log(1.0 / 0.1) / (1.0 - 0.1), e = list(
    list(v = log10(10) / 0.9, m = "Usaste logaritmo en base 10. En R, log() es el natural."),
    list(v = log(10), m = "Falta dividir entre ka - k."))),
  "1.5-b" = list(v = 2 * sqrt(0.5 * 2), e = list(
    list(v = 4 * 0.5 * 2, m = "Ese es b^2. Falta la raíz cuadrada."),
    list(v = sqrt(0.5 * 2), m = "Falta el factor 2: b = 2 * sqrt(m * K)."))),
  "2.1-a" = list(v = c(5, -8, 14), e = list(
    list(v = c(7, 2, 10), m = "Sumaste v en lugar de restarlo."),
    list(v = c(3, -18, 18), m = "Multiplicaste por 3 toda la diferencia. El 3 solo afecta a u."))),
  "2.1-b" = list(v = 7, e = list(
    list(v = 49, m = "Ese es el cuadrado de la norma. Falta la raíz cuadrada."),
    list(v = 5, m = "Sumaste las componentes. Primero eleva cada una al cuadrado."),
    list(v = sqrt(31), m = "El cuadrado de -3 es 9, no -9. En R escribe (-3)^2."))),
  "2.1-c" = list(v = 3, e = list(
    list(v = -3, m = "Revisa los signos: 3k - 8 - 1 = 0."),
    list(v = 9, m = "Ese es 3k. Falta dividir entre 3."))),
  "2.1-d" = list(v = 60, e = list(
    list(v = pi / 3, m = "Está en radianes. Multiplica por 180 / pi."),
    list(v = 0.5, m = "Ese es el coseno. Falta aplicar acos()."))),
  "2.2-a" = list(v = 41.7, e = list(
    list(v = 630 * 0.14, m = "Multiplicaste las sumas. Cada cantidad lleva su propio precio."))),
  "2.2-b" = list(v = 8 / 9, e = list(
    list(v = 8, m = "Ese es el producto punto. Falta dividir entre las normas."),
    list(v = 8 / 81, m = "Dividiste entre los cuadrados de las normas."))),
  "2.2-c" = list(v = 50 * log10(100 / sqrt(1 + 49 / 4)), e = list(
    list(v = 50 * log10(100 / sqrt(1 + 49)), m = "Falta dividir la suma de cuadrados entre n = 4."),
    list(v = 50 * log(100 / sqrt(1 + 49 / 4)), m = "Usaste logaritmo natural. Aquí es log10()."),
    list(v = 50 * log10(100 / (1 + 49 / 4)), m = "Falta la raíz cuadrada."))),
  "2.3-a" = list(v = 14, e = list(
    list(v = 26, m = "Es ad - bc: los productos se restan."),
    list(v = -14, m = "Invertiste el orden: primero la diagonal principal."))),
  "2.3-b" = list(v = c(17, 39), e = list(
    list(v = c(23, 34), m = "Usaste las columnas de la matriz. Va fila por columna."))),
  "2.3-c" = list(v = 3, e = list(
    list(v = -3, m = "Revisa el signo: el determinante es 4k - 12."),
    list(v = 12, m = "Ese es 4k. Falta dividir entre 4."))),
  "2.4-a" = list(v = c(3, 1), e = list(
    list(v = c(1, 3), m = "Están invertidos: primero x, luego y."))),
  "2.4-b" = list(v = c(1, 2, 3), e = list(
    list(v = c(3, 2, 1), m = "Están en orden inverso: x, y, z."))),
  "2.4-c" = list(v = 4, e = list(
    list(v = 14 / 3, m = "Con ese valor hay solución única. Busca que la izquierda sea el doble y la derecha no."),
    list(v = -4, m = "Revisa el signo: el determinante es a - 4."))),
  "2.4-d" = list(v = c(1000 / 4.5, 500 - 1000 / 4.5), e = list(
    list(v = c(500 - 1000 / 4.5, 1000 / 4.5), m = "Están invertidos: primero el frasco al 95 %."),
    list(v = c(250, 250), m = "Mitad y mitad da 72.5 %, no 70 %."))),
  "2.5-a" = list(v = c(8, 10), e = list(
    list(v = c(10, 8), m = "Están invertidos: primero paracetamol, luego cafeína."),
    list(v = c(0.648 / 0.066, 0.628 / 0.050), m = "Supusiste que en cada longitud de onda absorbe un solo fármaco."))),
  "2.5-b" = list(v = c(1, 3, 2, 3), e = list(
    list(v = c(2, 6, 4, 6), m = "Está balanceada, pero todos los coeficientes se dividen entre 2."),
    list(v = c(1, 3.5, 2, 3), m = "El etanol ya aporta un oxígeno."))),
  "2.5-c" = list(v = c(2, 1) / 3, e = list(
    list(v = c(1, 2) / 3, m = "Están invertidos: es más fácil retomar que abandonar."),
    list(v = c(0.8, 0.2), m = "Esa es la primera columna, no el equilibrio.")))
)

comprobar <- function(id, valor, tol = 0.005) {
  r <- .respuestas[[id]]
  if (is.null(r)) stop("No existe el ejercicio ", id, call. = FALSE)
  if (is.null(valor) || !is.numeric(valor) || anyNA(valor)) {
    cat("\u270f\ufe0f  Escribe tu respuesta en lugar de NA y vuelve a ejecutar.\n")
    return(invisible(FALSE))
  }
  valor <- as.numeric(valor)   # acepta también una matriz columna
  if (isTRUE(r$orden)) valor <- sort(valor)
  igual <- function(a, b) length(a) == length(b) && all(abs(a - b) <= tol * pmax(1, abs(b)))
  if (igual(valor, r$v)) {
    cat("\u2705  Correcto.\n")
    return(invisible(TRUE))
  }
  for (e in r$e) if (igual(valor, e$v)) {
    cat("\u274c  Todavía no.", e$m, "\n")
    return(invisible(FALSE))
  }
  cat("\u274c  Todavía no. Revisa el planteamiento y abre la pista.\n")
  invisible(FALSE)
}

# Dibujo con el mismo estilo en todo el libro
par_libro <- function() par(mar = c(4.2, 4.2, 2.6, 1), las = 1, bty = "l", cex.main = 1.05)
