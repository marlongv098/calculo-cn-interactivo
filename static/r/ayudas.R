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
    list(v = c(0.8, 0.2), m = "Esa es la primera columna, no el equilibrio."))),
  "3.1-a" = list(v = 2, e = list(
    list(v = 4, m = "Falta la raíz cuadrada."),
    list(v = 0.02, m = "La estatura va en centímetros."))),
  "3.1-b" = list(v = 5 * exp(-1), e = list(
    list(v = 5, m = "Ese es el valor en t = 0. Falta la exponencial."),
    list(v = 5 * exp(1), m = "El exponente es negativo."))),
  "3.1-c" = list(v = 54, e = list(
    list(v = 36, m = "Falta elevar S al cuadrado."),
    list(v = 0.54, m = "La estatura va en centímetros: 150, no 1.5."))),
  "3.2-a" = list(v = c(16, -24), e = list(
    list(v = c(-24, 16), m = "Están invertidas: primero f_x, luego f_y."),
    list(v = c(8, -24), m = "Revisa el signo de -4y cuando y = -1."),
    list(v = c(12, -16), m = "Falta derivar el término -4xy."))),
  "3.2-b" = list(v = 12, e = list(
    list(v = 2, m = "Esa es f_xx. Deriva una vez respecto a x y otra respecto a y."),
    list(v = 36, m = "Esa es f_yy. Deriva una vez respecto a x y otra respecto a y."),
    list(v = 4, m = "Al derivar exp(3y) respecto a y aparece un factor 3."))),
  "3.2-c" = list(v = 7.2, e = list(
    list(v = 36, m = "La dirección debe ser unitaria: divide entre la norma, 5."),
    list(v = sqrt(73), m = "Esa es la derivada máxima, no la de la dirección pedida."))),
  "3.2-d" = list(v = 50 * (2 / 70 + 1 / 170), e = list(
    list(v = 100 * (2 / 70 + 1 / 170), m = "Falta el factor 1/2."),
    list(v = 0.5 * (2 / 70 + 1 / 170), m = "Exprésalo en porcentaje: multiplica por 100."),
    list(v = 1.5, m = "Sumaste kilogramos con centímetros. Usa errores relativos."))),
  "3.3-a" = list(v = 50.7, e = list(
    list(v = 52.3, m = "Revisa el signo: f disminuye cuando aumenta la segunda variable."),
    list(v = 49.2, m = "Falta el aporte de la primera variable."),
    list(v = 51.5, m = "Falta el aporte de la segunda variable."))),
  "3.3-b" = list(v = -0.6, e = list(
    list(v = 0.6, m = "Falta el signo: si k aumenta, la concentración baja."),
    list(v = -3, m = "Esa es la derivada dividida entre C. Falta multiplicar por k."))),
  "3.3-c" = list(v = 2.5 * sqrt(0.004^2 + 0.005^2), e = list(
    list(v = sqrt(0.004^2 + 0.005^2), m = "Ese es el error relativo. Multiplica por 2.5 mg/mL."),
    list(v = 2.5 * 0.009, m = "Sumaste los errores sin elevarlos al cuadrado: es el peor caso."))),
  "3.3-d" = list(v = 6 / 60 + 300 / 3600, e = list(
    list(v = 6 / 60 - 300 / 3600, m = "El volumen disminuye: V' = -1. Los dos términos suman."),
    list(v = 0.1, m = "Falta el efecto de la evaporación."))),
  "3.4-a" = list(v = c(3, 2, 1), e = list(
    list(v = c(9, 4, 1), m = "Esos son los cuadrados de los semiejes."),
    list(v = c(2, 3, 6), m = "Primero divide toda la ecuación entre 36."))),
  "3.4-b" = list(v = 5, e = list(
    list(v = 25, m = "Ese es el radio al cuadrado."),
    list(v = sqrt(7), m = "Revisa el signo: x^2 + y^2 = 16 + 9."))),
  "3.4-c" = list(v = c(2, -3, 1, 5), e = list(
    list(v = c(-2, 3, -1, 5), m = "Los signos del centro están invertidos."),
    list(v = c(2, -3, 1, 25), m = "Ese último número es el radio al cuadrado."),
    list(v = c(2, -3, 1, sqrt(11)), m = "Al completar cuadrados, suma 4 + 9 + 1 al otro lado."))),
  "3.4-d" = list(v = sqrt(2 * 9.81 * 0.1) / 0.2, e = list(
    list(v = 2 * 9.81 * 0.1 / 0.04, m = "Ese es omega al cuadrado."),
    list(v = sqrt(9.81 * 0.1) / 0.2, m = "Falta el factor 2 dentro de la raíz."))),
  "3.5.1-a" = list(v = c(2, -3), e = list(
    list(v = c(-2, 3), m = "Revisa los signos: 2x - 4 = 0 y 2y + 6 = 0."))),
  "3.5.1-b" = list(v = -5, e = list(
    list(v = 1, m = "Falta elevar f_xy al cuadrado: 4 - 9."),
    list(v = 5, m = "El orden es f_xx f_yy menos el cuadrado de f_xy."),
    list(v = 13, m = "El cuadrado de f_xy se resta."))),
  "3.5.1-c" = list(v = c(2, 2, -4), e = list(
    list(v = c(2, 2, 4), m = "El punto es correcto. Vuelve a evaluar f: 8 + 4 - 8 - 8."))),
  "3.5.1-d" = list(v = c(20, 20, 10), e = list(
    list(v = rep(4000^(1 / 3), 3), m = "El cubo es óptimo con tapa. Esta bandeja no la tiene."))),
  "3.5.3-a" = list(v = c(2, 6), e = list(
    list(v = c(6, 2), m = "Están invertidos: primero x, luego y."),
    list(v = c(3, 3), m = "Cumple la restricción, pero no maximiza. Usa y = 3 lambda, x = lambda."))),
  "3.5.3-b" = list(v = 25, e = list(
    list(v = -25, m = "Ese es el mínimo."),
    list(v = 7, m = "El punto (1, 1) no está en el círculo."))),
  "3.5.3-c" = list(v = (500 / pi)^(1 / 3), e = list(
    list(v = (1000 / pi)^(1 / 3), m = "Ese es el óptimo de un frasco sin tapa. Aquí h = 2r."),
    list(v = 2 * (500 / pi)^(1 / 3), m = "Ese es el diámetro."))),
  "3.5.2-a" = list(v = c(2, 2, 3), e = list(
    list(v = c(2, 2, 4), m = "Falta restar el cuadrado de C_xy, que vale 1."),
    list(v = c(2, 2, 12), m = "Ese es el costo mínimo. Se pide Delta."))),
  "3.5.2-b" = list(v = 4, e = list(
    list(v = 2, m = "Esa es la energía de la silla. Réstale la del mínimo, -2."),
    list(v = -4, m = "Resta en el otro orden: silla menos mínimo."))),
  "3.5.2-d" = list(v = 0.12, e = list(
    list(v = 0.24, m = "Falta el factor 1/2."),
    list(v = 0.1, m = "Falta el término cruzado, 2 T_xy h k."),
    list(v = 0.11, m = "El término cruzado aparece dos veces: 2 T_xy h k."))),
  "3.5.2-c" = list(v = c(20, 10, 700), e = list(
    list(v = c(10, 20, 600), m = "Están invertidos: 2x + y = 50."),
    list(v = c(25, 20, 525), m = "Olvidaste el término -xy al derivar."))),
  "3.5.4-a" = list(v = c(0.8, 0.2), e = list(
    list(v = c(0.2, 0.8), m = "Están invertidos: el método más preciso pesa más."),
    list(v = c(0.5, 0.5), m = "El promedio simple no aprovecha que un método es más preciso."),
    list(v = c(2, 1) / 3, m = "Usaste desviaciones. Los pesos van con el inverso de la varianza."))),
  "3.5.4-b" = list(v = c(3, 6), e = list(
    list(v = c(6, 3), m = "Están invertidos: el exponente mayor es el de y."),
    list(v = c(4.5, 4.5), m = "Mitad y mitad solo sirve cuando los exponentes son iguales."))),
  "3.5.4-c" = list(v = c(6, 4), e = list(
    list(v = c(20, 10) / 3, m = "Esa receta conserva la proporción, pero no minimiza la suma de cuadrados."),
    list(v = c(5, 5), m = "Cumple el total, pero se aleja más de la receta original."))),
  "3.5.4-d" = list(v = 2, e = list(
    list(v = 1, m = "Ese es el valor en (1, 0). Hay otro candidato en el borde."),
    list(v = 0, m = "Ese es el mínimo, en el origen."))),
  "C.1" = list(v = 45.5 + 37.3 + 56.1 + 37.6 + 25.2 + 29.2 + 4.5 / 0.2, e = list(
    list(v = 230.9, m = "Falta la cola: el área desde la hora 12 en adelante."))),
  "C.2" = list(v = 15 * log2(68 / 8), e = list(
    list(v = 15 * log2(90 / 30), m = "Falta restar la temperatura del cuarto."),
    list(v = 15 * 60 / 34, m = "El enfriamiento no es lineal: cada vez es más lento."))),
  "C.3" = list(v = 20 * (1 - (100 / 160)^2.5), e = list(
    list(v = 20 * (1 - (100 / 160)^2.5) * 160, m = "Esos son los gramos. Divide entre el volumen."),
    list(v = 100 * 30 / 160, m = "Falta restar el soluto que sale."))),
  "C.4" = list(v = (35 + 5 * log(8)) / 10, e = list(
    list(v = -(35 + 5 * log(8)) / 10, m = "El tiempo es positivo. Revisa el orden de los límites."),
    list(v = 3.5, m = "Supusiste que la enzima siempre está saturada."),
    list(v = log(8) / 2, m = "Supusiste una eliminación de primer orden."))),
  "C.5" = list(v = local({
      f <- function(t) 12 * (exp(-0.2 * t) / (1 - exp(-1.6)) - exp(-1.2 * t) / (1 - exp(-9.6)))
      c(optimize(f, c(0, 8), maximum = TRUE, tol = 1e-9)$objective, f(8))
    }), e = list(
    list(v = c(12 * (6^-0.2 - 6^-1.2), 12 * (exp(-1.6) - exp(-9.6))), m = "Esos valores son de la primera toma. Falta sumar las anteriores."))),
  "C.6" = list(v = 4 * log(50) / sqrt(pi^2 + log(50)^2), e = list(
    list(v = 4, m = "El crítico es el más rápido sin oscilar. Aquí se tolera una oscilación de 0.1 mm."))),
  "D.1" = list(v = c(390, 440, 31, 37150), e = list(
    list(v = c(384, 356, 295, 49030), m = "Usaste la matriz transpuesta. Cada fila de G es un ingrediente."))),
  "D.2" = list(v = 50 * log10(100 / sqrt(1 + c(126, 498) / 4)), e = list(
    list(v = 50 * log(100 / sqrt(1 + c(126, 498) / 4)), m = "Usaste logaritmo natural. Aquí es log10()."),
    list(v = 50 * log10(100 / sqrt(1 + c(126, 498))), m = "Falta dividir entre n = 4."))),
  "D.3" = list(v = c(0.6155, 0.4555, 0.7075) / sqrt(0.3534 * c(1.115, 1.125, 1.4175)), e = list(
    list(v = c(0.6155, 0.4555, 0.7075), m = "Esos son los productos punto. Falta dividir entre las normas."))),
  "D.4" = list(v = c(8, 5, 4), e = list(
    list(v = solve(t(matrix(c(0.066, 0.020, 0.010, 0.025, 0.050, 0.015, 0.008, 0.030, 0.060), 3, byrow = TRUE)), c(0.668, 0.510, 0.454)),
         m = "La matriz quedó transpuesta. Usa byrow = TRUE."))),
  "D.5" = list(v = c(3.5, 10), e = list(
    list(v = c(3.2, 8.4), m = "Ese rango es para 1.8 % de lubricante. Aquí es 2 %."),
    list(v = c(2, 10), m = "Con esos extremos no se cumple el 2 % de lubricante."))),
  "D.6" = list(v = c(0.5, 0.25, 0.25), e = list(
    list(v = c(1, 1, 1) / 3, m = "Cada columna de P suma 1, pero los estados no se reparten por igual."))),
  "E.1" = list(v = c(90, 4, 81), e = list(
    list(v = c(2, 1, 81), m = "Esas son las variables codificadas. Pásalas a °C y horas."))),
  "E.2" = list(v = c(10, 10, 20, 1200), e = list(
    list(v = c(2000^(1 / 3), 2000^(1 / 3), 2000^(1 / 3), 8 * 2000^(2 / 3)), m = "El cubo solo es óptimo si todo el cartón cuesta igual."))),
  "E.3" = list(v = local({
      x <- sort(Re(polyroot(c(1, -9, 0, 4)))); e <- x^4 - 4.5 * x^2 + x
      e[2] - e[1]
    }), e = list(
    list(v = local({
      x <- sort(Re(polyroot(c(1, -9, 0, 4)))); e <- x^4 - 4.5 * x^2 + x
      e[2] - e[3]
    }), m = "Esa es la barrera desde la forma menos estable."))),
  "E.4" = list(v = c(72, 4) / 7, e = list(
    list(v = c(10.2, 7 / 9), m = "Ese es el promedio simple."),
    list(v = c(70.2 / 7, 73 / 49), m = "Los pesos van con el inverso de la varianza, no con la varianza."))),
  "E.5" = list(v = local({
      f <- function(a) { x <- sqrt(2) * cos(a); y <- sqrt(2) * sin(a); 70 + 9 * x + 4 * y - 2 * x^2 - y^2 - x * y }
      a <- optimize(f, c(0, pi / 2), maximum = TRUE, tol = 1e-9)$maximum
      c(sqrt(2) * cos(a), sqrt(2) * sin(a), f(a))
    }), e = list(
    list(v = c(2, 1, 81), m = "Ese punto está fuera de la región: 4 + 1 es mayor que 2."),
    list(v = c(1, 1, 79), m = "Está en el borde, pero no es el mejor. Prueba otros ángulos."))),
  "E.6" = list(v = local({ r <- (500 / (8 * pi - 8 * pi / 3))^(1 / 3); c(r, 4 * r) }), e = list(
    list(v = c((375 / pi)^(1 / 3), 0), m = "Esa es la esfera: el óptimo cuando todo cuesta igual.")))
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
