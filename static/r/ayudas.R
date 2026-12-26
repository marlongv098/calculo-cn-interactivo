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
    list(v = sqrt(0.5 * 2), m = "Falta el factor 2: b = 2 * sqrt(m * K).")))
)

comprobar <- function(id, valor, tol = 0.005) {
  r <- .respuestas[[id]]
  if (is.null(r)) stop("No existe el ejercicio ", id, call. = FALSE)
  if (is.null(valor) || !is.numeric(valor) || anyNA(valor)) {
    cat("\u270f\ufe0f  Escribe tu respuesta en lugar de NA y vuelve a ejecutar.\n")
    return(invisible(FALSE))
  }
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
