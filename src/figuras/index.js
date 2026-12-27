// Figuras de los recorridos. dibujar(paso, valor) recibe el número de paso (desde 0) y,
// en el último paso, el valor del control deslizante.
const { exp, log, sqrt, cos, sin } = Math;
// Punto decimal, igual que en R y en el texto. El «+ 0» evita que aparezca −0.
const r2 = (v) => String(Number(v.toFixed(2)) + 0).replace('-', '−');

const conc = (t) => 100 * exp(-0.2 * t);
const auc = 500 * (1 - exp(-2));

const area = {
  titulo: 'Exposición a un fármaco',
  control: { etiqueta: 'n', unidad: 'rectángulos', min: 1, max: 40, paso: 1, inicial: 12 },
  dibujar(p, v) {
    const n = v ?? [0, 2, 5, 20, 12][p];
    const h = 10 / (n || 1);
    const barras = Array.from({ length: p === 0 ? 0 : n }, (_, k) => ({ de: k * h, hasta: (k + 1) * h, alto: conc((k + 0.5) * h) }));
    const suma = barras.reduce((s, b) => s + b.alto * h, 0);
    return {
      x: [0, 10], y: [0, 110], ejeX: 'Tiempo (h)', ejeY: 'Concentración (mg/L)',
      descripcion: `Curva de concentración decreciente con ${barras.length} rectángulos debajo`,
      curvas: [{ f: conc }], barras,
      datos: p === 0 ? [['C(0)', '100 mg/L'], ['C(10)', `${r2(conc(10))} mg/L`]]
        : [['Rectángulos', n], ['Suma', `${r2(suma)} mg·h/L`], ['Área exacta', `${r2(auc)} mg·h/L`], ['Error', `${r2(100 * Math.abs(suma - auc) / auc)} %`]],
    };
  },
};

const direcciones = {
  titulo: 'Infusión intravenosa: A′ = 40 − 0.2 A',
  control: { etiqueta: 'A(0)', unidad: 'mg', min: 0, max: 400, paso: 10, inicial: 100 },
  dibujar(p, v) {
    const g = (A) => 40 - 0.2 * A;
    const sol = (A0) => (t) => 200 + (A0 - 200) * exp(-0.2 * t);
    const segmentos = [];
    for (let t = 1; t < 25; t += 2) for (let A = 20; A < 400; A += 40) {
      // El segmento mide lo mismo en pantalla: se corrige la escala de los ejes.
      const m = g(A) * (25 / 400) * 0.6;
      const d = 0.75 / sqrt(1 + m * m);
      segmentos.push([t - d, A - g(A) * d, t + d, A + g(A) * d]);
    }
    const base = { x: [0, 25], y: [0, 400], ejeX: 'Tiempo (h)', ejeY: 'Cantidad A (mg)', segmentos, descripcion: 'Campo de direcciones de la infusión con sus soluciones' };
    if (p === 0) return { ...base, datos: [['Pendiente en A = 0', '40 mg/h'], ['Pendiente en A = 300', '−20 mg/h']] };
    if (p === 1) return { ...base, curvas: [{ f: sol(0) }], puntos: [{ x: 0, y: 0 }], datos: [['A(0)', '0 mg'], ['A(5)', `${r2(sol(0)(5))} mg`]] };
    if (p === 2) return { ...base, curvas: [0, 100, 300, 400].map((a) => ({ f: sol(a) })), datos: [['Curvas dibujadas', 4], ['Todas tienden a', '200 mg']] };
    if (p === 3) return { ...base, curvas: [{ f: () => 200, color: 'c2', nombre: 'Equilibrio' }, ...[0, 400].map((a) => ({ f: sol(a), tenue: true }))], datos: [['Equilibrio R/k', '200 mg'], ['Pendiente allí', 0]] };
    return { ...base, curvas: [{ f: () => 200, color: 'c2', nombre: 'Equilibrio' }, { f: sol(v), nombre: 'Tu solución' }], puntos: [{ x: 0, y: v }], datos: [['A(0)', `${v} mg`], ['A(5)', `${r2(sol(v)(5))} mg`], ['A(20)', `${r2(sol(v)(20))} mg`]] };
  },
};

const enfriamiento = {
  titulo: 'Un jarabe que se enfría',
  control: { etiqueta: 'k', unidad: '1/min', min: 0.02, max: 0.2, paso: 0.01, inicial: 0.07 },
  dibujar(p, v) {
    const k = v ?? log(2) / 10;
    const T = (t) => 20 + 60 * exp(-k * t);
    const t25 = log(12) / k;
    const base = { x: [0, 60], y: [0, 90], ejeX: 'Tiempo (min)', ejeY: 'Temperatura (°C)', descripcion: 'Temperatura del jarabe que baja hacia los 20 °C del ambiente' };
    const amb = { f: () => 20, color: 'c2', nombre: 'Ambiente' };
    if (p === 0) return { ...base, curvas: [amb], puntos: [{ x: 0, y: 80, texto: '80 °C' }], datos: [['Jarabe', '80 °C'], ['Ambiente', '20 °C'], ['Diferencia', '60 °C']] };
    if (p === 1) return { ...base, curvas: [amb, { f: (t) => 80 - 60 * k * t, tenue: true, hasta: 14, nombre: 'Rapidez inicial' }], puntos: [{ x: 0, y: 80 }], datos: [['Rapidez al inicio', `${r2(60 * k)} °C/min`]] };
    if (p === 2) return { ...base, curvas: [amb, { f: T, nombre: 'Jarabe' }], puntos: [{ x: 10, y: 50, texto: '50 °C a los 10 min' }], datos: [['k', '0.0693 1/min'], ['Diferencia a 10 min', '30 °C'], ['Diferencia a 20 min', '15 °C']] };
    const puntos = t25 <= 60 ? [{ x: t25, y: 25, texto: `25 °C a los ${r2(t25)} min`, dy: t25 > 40 ? 36 : -12, ancla: t25 > 40 ? 'end' : 'start', dx: 6 }] : [];
    return { ...base, curvas: [amb, { f: T, nombre: 'Jarabe' }], puntos, datos: [['k', `${v ?? '0.0693'} 1/min`], ['Llega a 25 °C en', `${r2(t25)} min`]] };
  },
};

function amortiguado(b, m = 1, K = 4, x0 = 1) {
  const s = b / (2 * m);
  const d = s * s - K / m;
  if (Math.abs(d) < 1e-9) return (t) => x0 * (1 + s * t) * exp(-s * t);
  if (d > 0) {
    const r1 = -s + sqrt(d); const rb = -s - sqrt(d);
    return (t) => (x0 * (r1 * exp(rb * t) - rb * exp(r1 * t))) / (r1 - rb);
  }
  const w = sqrt(-d);
  return (t) => x0 * exp(-s * t) * (cos(w * t) + (s / w) * sin(w * t));
}

const casos = {
  titulo: 'y″ + b y′ + 4 y = 0,  y(0) = 1,  y′(0) = 0',
  control: { etiqueta: 'b', unidad: '', min: 0, max: 8, paso: 0.5, inicial: 2 },
  dibujar(p, v) {
    const b = v ?? [0, 5, 4, 1, 2][p];
    const d = b * b - 16;
    const s = -b / 2;
    const raices = d > 0 ? `${r2(s + sqrt(d) / 2)} y ${r2(s - sqrt(d) / 2)}` : d === 0 ? `${r2(s)} (doble)` : `${r2(s)} ± ${r2(sqrt(-d) / 2)} i`;
    const caso = d > 0 ? 'Reales distintas' : d === 0 ? 'Real doble' : 'Complejas';
    const previas = p === 2 && v == null ? [5] : p === 3 ? [5, 4] : [];
    return {
      x: [0, 8], y: [-1.1, 1.1], ejeX: 't', ejeY: 'y(t)', descripcion: `Solución con b = ${b}, raíces ${raices}`,
      curvas: [...previas.map((q) => ({ f: amortiguado(q), tenue: true })), { f: amortiguado(b) }],
      datos: [['b', b], ['Discriminante', r2(d)], ['Raíces', raices], ['Caso', caso]],
    };
  },
};

const oral = {
  titulo: 'Dosis por vía oral',
  control: { etiqueta: 'ka', unidad: '1/h', min: 0.1, max: 3, paso: 0.1, inicial: 0.6 },
  dibujar(p, v) {
    const k = 0.2; const ka = v ?? 1.2;
    const igual = Math.abs(ka - k) < 1e-9;
    const C = (t) => (igual ? 10 * k * t * exp(-k * t) : ((10 * ka) / (ka - k)) * (exp(-k * t) - exp(-ka * t)));
    const tm = igual ? 1 / k : log(ka / k) / (ka - k);
    const intestino = (t) => 10 * exp(-ka * t);
    const base = { x: [0, 24], y: [0, 14], ejeX: 'Tiempo (h)', ejeY: 'Concentración (mg/L)', descripcion: 'Concentración plasmática tras una dosis oral: sube, llega a un máximo y baja' };
    const gut = { f: intestino, color: 'c2', nombre: 'Por absorber' };
    const pl = { f: C, nombre: 'En plasma' };
    if (p === 0) return { ...base, curvas: [gut], datos: [['Dosis absorbible / V', '10 mg/L'], ['ka', '1.2 1/h']] };
    if (p === 1) return { ...base, curvas: [gut, pl], datos: [['ka', '1.2 1/h'], ['k', '0.2 1/h']] };
    if (p === 2) return { ...base, curvas: [{ f: (t) => 12 * exp(-0.2 * t), tenue: true, nombre: '12 e^(−0.2 t)' }, { f: (t) => 12 * exp(-1.2 * t), color: 'c2', nombre: '12 e^(−1.2 t)' }, pl], datos: [['Raíces', '−0.2 y −1.2'], ['Caso', 'Reales distintas']] };
    const punto = { x: tm, y: C(tm), texto: `máximo: ${r2(C(tm))} mg/L`, dy: -10 };
    return { ...base, curvas: [pl], puntos: [punto], rectas: [{ x: tm }], datos: [['ka', `${v ?? '1.2'} 1/h`], ['t máx', `${r2(tm)} h`], ['C máx', `${r2(C(tm))} mg/L`], ['Caso', igual ? 'Raíz doble' : 'Reales distintas']] };
  },
};

const PI = Math.PI;
const punto = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const norma = (a) => sqrt(punto(a, a));

const vectores = {
  titulo: 'Operaciones con dos vectores del plano',
  control: { etiqueta: 'Ángulo de v', unidad: 'grados', min: 0, max: 360, paso: 5, inicial: 120 },
  dibujar(p, valor) {
    const u = [4, 0];
    const t = (valor ?? 60) * (PI / 180);
    const v = [3 * cos(t), 3 * sin(t)];
    const s = [u[0] + v[0], u[1] + v[1]];
    const par = (a) => `(${r2(a[0])}, ${r2(a[1])})`;
    const O = [0, 0];
    // Los rangos conservan la misma escala en ambos ejes.
    const base = { x: [-3.6, 7.4], y: [-3.2, 3.49], ejeX: 'x', ejeY: 'y', descripcion: `Vectores u = ${par(u)} y v = ${par(v)}` };
    const fu = { de: O, a: u, texto: 'u', lado: -1 };
    const fv = { de: O, a: v, color: 'c2', texto: 'v' };
    if (p === 0) return { ...base, flechas: [fu, fv], datos: [['Norma de u', 4], ['Norma de v', 3]] };
    if (p === 1) return { ...base, descripcion: 'El vector u y el vector 1.4 u, en la misma dirección', flechas: [{ de: O, a: [5.6, 0], color: 'c3' }, fu], puntos: [{ x: 5.6, y: 0, texto: '1.4 u', dx: 4, dy: -12 }], datos: [['u', par(u)], ['1.4 u', '(5.6, 0)'], ['Norma de 1.4 u', 5.6]] };
    const suma = [fu, fv, { de: u, a: s, color: 'c2', tenue: true }, { de: v, a: s, tenue: true }, { de: O, a: s, color: 'c3', texto: 'u + v' }];
    return { ...base, flechas: suma, datos: [['u + v', par(s)], ['Norma de u + v', r2(norma(s))], ...(p === 3 ? [['u · v', r2(punto(u, v))]] : [['Norma de u + norma de v', 7]])] };
  },
};

const campana = (centro, ancho2, alto) => (l) => alto * exp(-((l - centro) ** 2) / ancho2);

const espectros = {
  titulo: 'Un espectro es un vector de absorbancias',
  control: { etiqueta: 'Otra sustancia', unidad: '%', min: 0, max: 100, paso: 5, inicial: 20 },
  dibujar(p, v) {
    const patron = campana(265, 420, 0.8);
    const otra = campana(290, 500, 0.75);
    const c = (v ?? 0) / 100;
    const muestra = [null, (l) => 0.5 * patron(l), otra, (l) => (1 - c) * patron(l) + c * otra(l)][p];
    const nm = Array.from({ length: 21 }, (_, k) => 220 + 5 * k);
    const base = { x: [220, 320], y: [0, 1], ejeX: 'Longitud de onda (nm)', ejeY: 'Absorbancia', descripcion: 'Espectro del patrón y de la muestra' };
    const pat = { f: patron, nombre: 'Patrón' };
    if (!muestra) return { ...base, curvas: [pat], puntos: nm.map((x) => ({ x, y: patron(x) })), datos: [['Componentes', nm.length], ['Separación', '5 nm']] };
    const a = nm.map(patron); const b = nm.map(muestra);
    return {
      ...base, curvas: [pat, { f: muestra, color: 'c2', nombre: ['', 'Muestra diluida', 'Otra sustancia', 'Muestra contaminada'][p] }],
      datos: [['Distancia', r2(norma(a.map((x, i) => x - b[i])))], ['Coseno', String(Number((punto(a, b) / norma(a) / norma(b)).toFixed(3)))]],
    };
  },
};

const producto = {
  titulo: 'De la receta y el plan al pedido de materia prima',
  dibujar(p) {
    const G = [[250, 500], [100, 180], [5, 10]];
    const Q = [[2, 1], [1, 3]];
    const filas = ['Activo', 'Excipiente', 'Lubricante'];
    const semanas = ['Sem. 1', 'Sem. 2'];
    const paso = [null, [0, 0], [0, 1], [1, 0], null][p];
    const hechas = [0, 1, 2, 3, 6][p];
    const R = G.map((g, i) => Q[0].map((_, j) => (2 * i + j < hechas ? g[0] * Q[0][j] + g[1] * Q[1][j] : null)));
    return {
      matrices: [
        { nombre: 'G: gramos por mil tabletas', datos: G, filas, columnas: ['T250', 'T500'], fila: paso?.[0] },
        { nombre: 'Q: miles de tabletas', datos: Q, filas: ['T250', 'T500'], columnas: semanas, columna: paso?.[1] },
        { nombre: 'GQ: gramos por semana', datos: R, filas, columnas: semanas, celda: paso },
      ],
      datos: [['Tamaños', '(3×2)(2×2) = 3×2']],
    };
  },
};

const rectas = {
  titulo: 'Dos frascos de alcohol, dos condiciones',
  control: { etiqueta: 'Concentración del segundo frasco', unidad: '%', min: 20, max: 80, paso: 5, inicial: 60 },
  dibujar(p, v) {
    const [c1, c2] = [[95, 50], [95, 50], [50, 50], [70, 70], [95, v ?? 60]][p];
    const vol = { f: (x) => 500 - x, nombre: 'Volumen total' };
    const alc = { f: (x) => (35000 - c1 * x) / c2, color: 'c2', nombre: 'Alcohol puro' };
    const base = { x: [0, 750], y: [0, 750], ejeX: `x: frasco al ${c1} % (mL)`, ejeY: `y: frasco al ${c2} % (mL)`, descripcion: 'Rectas del volumen total y del alcohol puro' };
    if (p === 0) return { ...base, curvas: [vol], datos: [['Ecuación', 'x + y = 500']] };
    if (p === 2) return { ...base, curvas: [vol, alc], datos: [['Rectas', 'Paralelas'], ['Soluciones', 'Ninguna']] };
    if (p === 3) return { ...base, curvas: [vol, alc], datos: [['Rectas', 'La misma'], ['Soluciones', 'Infinitas']] };
    const x = (35000 - 500 * c2) / (c1 - c2) + 0;
    const y = 500 - x;
    const marco = p === 4 ? { x: [-400, 750], y: [0, 900], rectas: [{ x: 0 }] } : {};
    return { ...base, ...marco, curvas: [vol, alc], puntos: [{ x, y, texto: `(${r2(x)}, ${r2(y)})` }], datos: [['x', `${r2(x)} mL`], ['y', `${r2(y)} mL`], ['¿Se puede preparar?', x >= 0 ? 'Sí' : 'No']] };
  },
};

const gauss = {
  titulo: 'Tres premezclas, 10 kg de producto',
  dibujar(p) {
    const pasos = [
      { M: [[1, 1, 1, 10], [2, 5, 10, 45], [1, 3, 2, 18]], cambian: [] },
      { M: [[1, 1, 1, 10], [0, 3, 8, 25], [0, 2, 1, 8]], cambian: [1, 2] },
      { M: [[1, 1, 1, 10], [0, 1, 7, 17], [0, 2, 1, 8]], cambian: [1] },
      { M: [[1, 0, -6, -7], [0, 1, 7, 17], [0, 0, -13, -26]], cambian: [0, 2] },
      { M: [[1, 0, -6, -7], [0, 1, 7, 17], [0, 0, 1, 2]], cambian: [2] },
      { M: [[1, 0, 0, 5], [0, 1, 0, 3], [0, 0, 1, 2]], cambian: [0, 1] },
    ];
    const { M, cambian } = pasos[p];
    return {
      matrices: [{ nombre: cambian.length ? 'Resaltadas: filas que cambiaron' : 'Matriz aumentada', datos: M, filas: ['F₁', 'F₂', 'F₃'], columnas: ['x', 'y', 'z', 'total'], corte: 3, marcadas: cambian }],
      datos: [['Pivotes listos', [1, 1, 1, 2, 3, 3][p]]],
    };
  },
};

const mezcla = {
  titulo: 'Paracetamol y cafeína en la misma celda',
  control: { etiqueta: 'Cafeína', unidad: 'mg/L', min: 0, max: 15, paso: 1, inicial: 10 },
  dibujar(p, v) {
    const cafe = v ?? 5;
    // Curvas ajustadas para coincidir con las absortividades del texto a 243 y 273 nm.
    const P = campana(243, 900 / log(0.066 / 0.016), 12 * 0.066);
    const C = campana(273, 900 / log(0.050 / 0.012), cafe * 0.050);
    const S = (l) => P(l) + C(l);
    const base = { x: [215, 305], y: [0, 1.2], ejeX: 'Longitud de onda (nm)', ejeY: 'Absorbancia', descripcion: 'Espectros del paracetamol, de la cafeína y de su mezcla' };
    const a = { f: P, nombre: 'Paracetamol', tenue: p > 1 };
    const b = { f: C, nombre: 'Cafeína', color: 'c2', tenue: p > 1 };
    const s = { f: S, nombre: 'Mezcla', color: 'c3' };
    const f3 = (y) => y.toFixed(3);
    if (p === 0) return { ...base, curvas: [a], datos: [['A a 243 nm', f3(P(243))], ['A a 273 nm', f3(P(273))]] };
    if (p === 1) return { ...base, curvas: [a, b], datos: [['Cafeína a 243 nm', f3(C(243))], ['Cafeína a 273 nm', f3(C(273))]] };
    if (p === 2) return { ...base, curvas: [a, b, s], datos: [['Se observa', 'solo la suma']] };
    return { ...base, curvas: [a, b, s], rectas: [{ x: 243 }, { x: 273 }], puntos: [{ x: 243, y: S(243), dy: -12 }, { x: 273, y: S(273), dy: -12 }], datos: [['Paracetamol', '12 mg/L'], ['Cafeína', `${cafe} mg/L`], ['A a 243 nm', f3(S(243))], ['A a 273 nm', f3(S(273))]] };
  },
};

export default { area, direcciones, enfriamiento, casos, oral, vectores, espectros, producto, rectas, gauss, mezcla };
