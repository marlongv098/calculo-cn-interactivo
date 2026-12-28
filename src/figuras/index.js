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

// ---------- Capítulo 3 ----------
const niveles = {
  titulo: 'Superficie corporal según peso y estatura',
  control: { etiqueta: 'Peso', unidad: 'kg', min: 40, max: 110, paso: 5, inicial: 75 },
  dibujar(p, v) {
    const S = (w, h) => sqrt((w * h) / 3600);
    const w = v ?? 60;
    const nivel = (c, extra) => ({ f: (x) => (3600 * c * c) / x, ...extra });
    const base = { x: [40, 110], y: [140, 200], ejeX: 'Peso (kg)', ejeY: 'Estatura (cm)', descripcion: 'Plano de peso y estatura con curvas de igual superficie corporal' };
    const paciente = { x: w, y: 165, texto: `S = ${r2(S(w, 165))} m²`, ancla: w > 85 ? 'end' : 'start', dx: w > 85 ? -9 : 9 };
    const datos = [['Peso', `${w} kg`], ['Estatura', '165 cm'], ['S', `${r2(S(w, 165))} m²`]];
    if (p === 0) return { ...base, puntos: [paciente], datos };
    if (p === 1) return { ...base, y: [1.2, 2.4], ejeY: 'S (m²)', descripcion: 'Superficie corporal en función del peso con estatura fija', curvas: [{ f: (x) => S(x, 165), nombre: 'S con estatura de 165 cm' }], puntos: [{ x: 60, y: S(60, 165) }], datos };
    if (p === 2) return { ...base, curvas: [nivel(S(60, 165), { nombre: 'S = 1.66 m²' })], puntos: [paciente, { x: 55, y: 180 }, { x: 66, y: 150 }], datos: [['60 kg, 165 cm', '1.66 m²'], ['55 kg, 180 cm', `${r2(S(55, 180))} m²`], ['66 kg, 150 cm', `${r2(S(66, 150))} m²`]] };
    const mapa = [1.4, 1.6, 1.8, 2, 2.2].map((c) => nivel(c, { tenue: p === 4 }));
    const rotulos = [[1.4, 145], [1.6, 160], [1.8, 170], [2, 180], [2.2, 190]].map(([c, h]) => ({ x: (3600 * c * c) / h, y: h, texto: String(c), color: 'c1', dx: 7, dy: -7 }));
    if (p === 3) return { ...base, curvas: mapa, puntos: rotulos, datos: [['Curvas', 'S = 1.4 a 2.2'], ['Separación', '0.2 m²']] };
    return { ...base, curvas: mapa, rectas: [{ y: 165 }], puntos: [paciente], datos: [...datos, ['Dosis a 75 mg/m²', `${r2(75 * S(w, 165))} mg`]] };
  },
};

const parciales = {
  titulo: 'z = 4 − x²/2 − y²/4',
  control: { etiqueta: 'x', unidad: '', min: -1.5, max: 1.5, paso: 0.25, inicial: 0.5 },
  dibujar(p, v) {
    const a = v ?? 1;
    const f = (x, y) => 4 - (x * x) / 2 - (y * y) / 4;
    const z = f(a, 1);
    const plano = (x, y) => z - a * (x - a) - 0.5 * (y - 1);
    const corteX = { f: (t) => [t, 1, f(t, 1)], t: [-2, 2] };
    const corteY = { f: (t) => [1, t, f(1, t)], t: [-2, 2] };
    const tanX = { f: (t) => [t, 1, plano(t, 1)], t: [a - 1.4, a + 1.4], n: 20, color: 'c3' };
    const tanY = { f: (t) => [1, t, plano(1, t)], t: [-0.6, 2.6], n: 20, color: 'c3' };
    return {
      superficie: {
        mallas: [{ f: (x, y) => [x, y, f(x, y)], u: [-2, 2], v: [-2, 2] }, ...(p === 3 ? [{ f: (x, y) => [x, y, plano(x, y)], u: [0, 2], v: [0, 2], n: [5, 5], color: 'c3' }] : [])],
        lineas: [[], [corteX, tanX], [corteY, tanY], [], [corteX, tanX]][p],
        puntos: [{ p: [a, 1, z] }], limites: [[-2, 2], [-2, 2], [0, 4.6]], escalaZ: 0.7, giroInicial: -125,
        descripcion: 'Superficie en forma de cúpula con el punto estudiado',
      },
      datos: [['Punto', `(${r2(a)}, 1, ${r2(z)})`], ...(p === 1 || p > 2 ? [['f_x', r2(-a)]] : []), ...(p === 2 || p === 3 ? [['f_y', '−0.5']] : [])],
    };
  },
};

const gradiente = {
  titulo: 'f(x, y) = x²/4 + y²',
  control: { etiqueta: 'Ángulo de u', unidad: 'grados', min: 0, max: 360, paso: 5, inicial: 20 },
  dibujar(p, v) {
    const elipse = (c, extra) => ({ puntos: Array.from({ length: 73 }, (_, k) => [2 * sqrt(c) * cos((k * PI) / 36), sqrt(c) * sin((k * PI) / 36)]), ...extra });
    const P = [2, 1];
    const g = { de: P, a: [3, 3], color: 'c2', texto: '∇f' };
    // Los rangos conservan la misma escala en ambos ejes para que se vea el ángulo recto.
    const base = { x: [-4.4, 4.6], y: [-2.2, 3.27], ejeX: 'x', ejeY: 'y', descripcion: 'Curvas de nivel elípticas y el vector gradiente en el punto (2, 1)', trazos: [0.5, 1, 3, 4].map((c) => elipse(c, { tenue: true })).concat(elipse(2)), puntos: [{ x: 2, y: 1 }] };
    if (p === 0) return { ...base, datos: [['f(2, 1)', 2]] };
    if (p === 1) return { ...base, flechas: [g], datos: [['∇f(2, 1)', '(1, 2)'], ['Norma', r2(sqrt(5))]] };
    if (p === 2) return { ...base, trazos: [...base.trazos, { puntos: [[0, 2], [4, 0]], color: 'c3' }], flechas: [g], datos: [['Dirección de la curva', '(2, −1)'], ['Producto punto', '(1)(2) + (2)(−1) = 0']] };
    const t = (v ?? 20) * (PI / 180);
    const u = [cos(t), sin(t)];
    return { ...base, flechas: [{ ...g, tenue: true }, { de: P, a: [2 + u[0], 1 + u[1]], color: 'c3', texto: 'u', lado: -1 }], datos: [['u', `(${r2(u[0])}, ${r2(u[1])})`], ['Derivada hacia u', r2(u[0] + 2 * u[1])], ['Máximo posible', r2(sqrt(5))]] };
  },
};

const trazas = {
  titulo: 'z = x²/4 + y²',
  control: { etiqueta: 'Altura c', unidad: '', min: 0, max: 4, paso: 0.25, inicial: 2 },
  dibujar(p, v) {
    const c = v ?? 2;
    const lineas = [[], [{ f: (t) => [t, 0, (t * t) / 4], t: [-4, 4] }], [{ f: (t) => [0, t, t * t], t: [-2, 2] }], [{ f: (t) => [2 * sqrt(c) * cos(t), sqrt(c) * sin(t), c], t: [0, 2 * PI], n: 60 }]][p];
    return {
      superficie: {
        mallas: [{ f: (r, t) => [2 * r * cos(t), r * sin(t), r * r], u: [0, 2], v: [0, 2 * PI], n: [10, 32] }],
        lineas, limites: [[-4, 4], [-2, 2], [0, 4]], giroInicial: -140, elevacion: 28, descripcion: 'Paraboloide elíptico con una de sus trazas',
      },
      datos: [[['Vértice', '(0, 0, 0)']], [['Traza', 'z = x²/4']], [['Traza', 'z = y²']], [['c', r2(c)], ['Semieje en x', r2(2 * sqrt(c))], ['Semieje en y', r2(sqrt(c))]]][p],
    };
  },
};

const galeria = {
  titulo: 'Otras tres cuádricas',
  dibujar(p) {
    const giro = { v: [0, 2 * PI], n: [14, 30] };
    const mallas = [
      { f: (a, t) => [2 * sin(a) * cos(t), sin(a) * sin(t), 1.5 * cos(a)], u: [0, PI], ...giro },
      { f: (z, t) => [2 * cos(t), sin(t), z], u: [-1.5, 1.5], ...giro },
      { f: (x, y) => [x, y, (x * x - y * y) / 2], u: [-1.8, 1.8], v: [-1.8, 1.8] },
    ][p];
    const linea = [
      [{ f: (t) => [2 * cos(t), sin(t), 0], t: [0, 2 * PI] }],
      [-0.75, 0.75].map((z) => ({ f: (t) => [2 * cos(t), sin(t), z], t: [0, 2 * PI] })),
      [{ f: (t) => [t, 0, (t * t) / 2], t: [-1.8, 1.8] }, { f: (t) => [0, t, (-t * t) / 2], t: [-1.8, 1.8], color: 'c3' }],
    ][p];
    return {
      superficie: { mallas: [mallas], lineas: linea, limites: [[-2, 2], [-2, 2], [-1.6, 1.6]], descripcion: ['Elipsoide', 'Cilindro elíptico', 'Paraboloide hiperbólico'][p] },
      datos: [[['Semiejes', '2, 1 y 1.5']], [['Variable ausente', 'z']], [['Traza y = 0', 'z = x²/2'], ['Traza x = 0', 'z = −y²/2']]][p],
    };
  },
};

const familia = {
  titulo: 'x² + y² − z² = k',
  control: { etiqueta: 'k', unidad: '', min: -2, max: 2, paso: 0.25, inicial: 0.5 },
  dibujar(p, v) {
    const k = v ?? [1, 0, -1, 0.5][p];
    const f = (z, t) => { const r = sqrt(Math.max(0, z * z + k)); return [r * cos(t), r * sin(t), z]; };
    const m = { f, v: [0, 2 * PI], n: [k > 0 ? 16 : 8, 30] };
    const z0 = sqrt(Math.max(0, -k));
    const mallas = k > 0 ? [{ ...m, u: [-2, 2] }] : [{ ...m, u: [-2, -z0] }, { ...m, u: [z0, 2] }];
    return {
      superficie: {
        mallas, lineas: k > 0 ? [{ f: (t) => f(0, t), t: [0, 2 * PI] }] : [], limites: [[-2.45, 2.45], [-2.45, 2.45], [-2, 2]], elevacion: 18,
        descripcion: `Superficie x² + y² − z² = ${k}`,
      },
      datos: [['k', r2(k)], ['Superficie', k > 0 ? 'Hiperboloide de una hoja' : k === 0 ? 'Cono' : 'Hiperboloide de dos hojas'], ...(k > 0 ? [['Radio de la cintura', r2(sqrt(k))]] : k < 0 ? [['Separación entre hojas', r2(2 * z0)]] : [])],
    };
  },
};

const criticos = {
  titulo: 'Tres maneras de tener el gradiente en cero',
  control: { etiqueta: 'b', unidad: '', min: -3, max: 3, paso: 0.5, inicial: -1 },
  dibujar(p, v) {
    const b = v ?? 1;
    const f = [(x, y) => x * x + y * y, (x, y) => -x * x - y * y, (x, y) => x * x - y * y, (x, y) => x * x + b * x * y + y * y][p];
    const D = [4, 4, -4, 4 - b * b][p];
    const diagonal = b > 0 ? -1 : 1;
    const lineas = p === 3 ? [{ f: (t) => [t, diagonal * t, f(t, diagonal * t)], t: [-1.06, 1.06] }]
      : [{ f: (t) => [t, 0, f(t, 0)], t: [-1.5, 1.5] }, { f: (t) => [0, t, f(0, t)], t: [-1.5, 1.5], color: 'c3' }];
    return {
      superficie: {
        mallas: [{ f: (r, t) => [r * cos(t), r * sin(t), f(r * cos(t), r * sin(t))], u: [0, 1.5], v: [0, 2 * PI], n: [9, 32] }],
        lineas, puntos: [{ p: [0, 0, 0] }], limites: [[-1.5, 1.5], [-1.5, 1.5], [[0, 2.4], [-2.4, 0], [-2.4, 2.4], [-1.2, 5.7]][p]], escalaZ: p === 3 ? 0.45 : 0.6,
        descripcion: 'Superficie con un punto crítico en el origen',
      },
      datos: [['Δ', r2(D)], ['Punto crítico', D < 0 ? 'Silla' : D === 0 ? 'El criterio no decide' : p === 1 ? 'Máximo' : 'Mínimo'], ...(p === 3 ? [['Curva marcada', b > 0 ? 'y = −x' : 'y = x']] : [])],
    };
  },
};

const lagrange = {
  titulo: 'Maximizar E = xy con x + 2y = 20',
  control: { etiqueta: 'x', unidad: 'mg', min: 2, max: 18, paso: 1, inicial: 5 },
  dibujar(p, v) {
    // Misma escala en ambos ejes: así los gradientes se ven perpendiculares a las curvas.
    const base = { x: [0, 24.66], y: [0, 15], ejeX: 'x: fármaco 1 (mg)', ejeY: 'y: fármaco 2 (mg)', descripcion: 'Recta de la restricción y curvas de igual efecto' };
    const recta = { f: (x) => (20 - x) / 2, hasta: 20, color: 'c2', nombre: 'Restricción' };
    const nivel = (c, extra) => ({ f: (x) => c / x, de: 0.5, nombre: `E = ${r2(c)}`, ...extra });
    const flechas = (x, y) => [{ punta: x !== 10, de: [x, y], a: [x + 0.4 * y, y + 0.4 * x], texto: '∇E', lado: 1 }, { punta: x !== 10, de: [x, y], a: [x + 1, y + 2], color: 'c3', texto: '∇g', lado: -1 }];
    if (p === 0) return { ...base, curvas: [recta], datos: [['Solo fármaco 1', '20 mg'], ['Solo fármaco 2', '10 mg']] };
    if (p === 1) { const d = sqrt(60); return { ...base, curvas: [recta, nivel(20)], puntos: [10 - d, 10 + d].map((x) => ({ x, y: (20 - x) / 2 })), datos: [['Efecto', 20], ['Cortes con la recta', 2]] }; }
    if (p === 2) return { ...base, curvas: [recta, nivel(80)], datos: [['Efecto', 80], ['Cortes con la recta', 0]] };
    const x = v ?? 10; const y = (20 - x) / 2;
    return { ...base, curvas: [recta, nivel(x * y)], flechas: flechas(x, y), puntos: [{ x, y }], datos: [['(x, y)', `(${r2(x)}, ${r2(y)}) mg`], ['Efecto', r2(x * y)], ['∇E', `(${r2(y)}, ${r2(x)})`], ['∇g', '(1, 2)'], ['¿Paralelos?', x === 10 ? 'Sí, λ = 5' : 'No']] };
  },
};

const interaccion = {
  titulo: 'Beneficio de combinar dos fármacos',
  control: { etiqueta: 'c', unidad: '', min: 0, max: 3, paso: 0.25, inicial: 1.5 },
  dibujar(p, v) {
    const c = v ?? [1, 1, 3, 1.5][p];
    const B = (x, y) => 13 * x + 11 * y - x * x - y * y - c * x * y;
    const D = 4 - c * c;
    const critico = D === 0 ? null : [(26 - 11 * c) / D, (22 - 13 * c) / D];
    const visible = critico && critico.every((q) => q >= 0);
    // Se dibuja solo la zona de beneficio positivo: hasta R(a) en la dirección de ángulo a.
    const alcance = (a) => (13 * cos(a) + 11 * sin(a)) / (1 + c * sin(a) * cos(a));
    const recta = (pendiente) => {
      // Tramo de la recta por el punto crítico que queda dentro de la zona dibujada.
      const t = Array.from({ length: 261 }, (_, k) => -13 + k / 10).filter((d) => { const [x, y] = [critico[0] + d, critico[1] + pendiente * d]; return x >= 0 && y >= 0 && B(x, y) >= 0; });
      return { f: (d) => { const [x, y] = [critico[0] + d, critico[1] + pendiente * d]; return [x, y, B(x, y)]; }, t: [t[0], t[t.length - 1]] };
    };
    const lineas = visible && p > 0 ? [recta(1), { ...recta(-1), color: 'c3' }] : [];
    return {
      superficie: {
        mallas: [{ f: (q, a) => { const r = q * alcance(a); const [x, y] = [r * cos(a), r * sin(a)]; return [x, y, B(x, y)]; }, u: [0, 1], v: [0, PI / 2], n: [16, 20] }],
        lineas, puntos: visible ? [{ p: [...critico, B(...critico)] }] : [], limites: [[0, 13], [0, 13], [0, 73]], escalaZ: 0.11,
        descripcion: `Superficie del beneficio con c = ${c}`,
      },
      datos: [['c', r2(c)], ['Δ = 4 − c²', r2(D)], ['Punto crítico', critico ? `(${r2(critico[0])}, ${r2(critico[1])})` : 'No hay'], ['Tipo', D > 0 ? 'Máximo' : D < 0 ? 'Silla' : 'No hay'], ...(critico && !visible ? [['Dosis', 'fuera de lo posible']] : [])],
    };
  },
};

const difusion = {
  titulo: 'Concentración alrededor de un parche',
  control: { etiqueta: 'Posición', unidad: 'grados', min: 0, max: 360, paso: 5, inicial: 0 },
  dibujar(p, v) {
    // C = 80 exp(−(x²/8 + y²/2)); en x = 2√2 cos t, y = √2 sen t se cumple C = 80/e.
    const curva = (q, extra) => ({ puntos: Array.from({ length: 73 }, (_, k) => [2 * sqrt(2 * q) * cos((k * PI) / 36), sqrt(2 * q) * sin((k * PI) / 36)]), ...extra });
    const t = v == null ? PI / 4 : (v * PI) / 180;
    const [x, y] = [2 * sqrt(2) * cos(t), sqrt(2) * sin(t)];
    const C = 80 * exp(-1);
    const g = [(-C * x) / 4, -C * y];
    const n = Math.hypot(...g);
    const u = g.map((q) => (1.3 * q) / n);
    // Los rangos conservan la misma escala en ambos ejes.
    const base = { x: [-4.93, 4.93], y: [-3, 3], ejeX: 'x (mm)', ejeY: 'y (mm)', descripcion: 'Curvas elípticas de igual concentración', trazos: [0.3, 0.6, 1.8, 3].map((q) => curva(q, { tenue: true })).concat(curva(1)), puntos: [{ x: 0, y: 0, texto: 'centro', dy: 20, ancla: 'middle', dx: 0 }, { x, y }] };
    const haciaDentro = { de: [x, y], a: [x + u[0], y + u[1]], color: 'c3', texto: '∇C', tenue: p > 1 };
    const flujo = { de: [x, y], a: [x - u[0], y - u[1]], color: 'c2', texto: 'J', punta: true };
    if (p === 0) return { ...base, datos: [['C en el centro', 80], ['C en la curva marcada', r2(C)]] };
    return { ...base, flechas: p === 1 ? [haciaDentro] : [haciaDentro, flujo], datos: [['Punto', `(${r2(x)}, ${r2(y)}) mm`], ['∇C', `(${r2(g[0])}, ${r2(g[1])})`], ...(p > 1 ? [['Dirección del flujo', `(${r2(-g[0] / n)}, ${r2(-g[1] / n)})`]] : [])] };
  },
};

const region = {
  titulo: 'Rendimiento y región segura',
  control: { etiqueta: 'Ángulo', unidad: 'grados', min: -90, max: 180, paso: 5, inicial: 80 },
  dibujar(p, v) {
    const R = (x, y) => 70 + 10 * x + 3 * y - 4 * x * x - 3 * y * y + 2 * x * y;
    // 79 − R = 4(u − w/4)² + 2.75 w², con u = x − 1.5 y w = y − 1.
    const nivel = (r, extra) => ({ puntos: Array.from({ length: 91 }, (_, k) => {
      const t = (k * PI) / 45; const w = sqrt((79 - r) / 2.75) * sin(t);
      return [1.5 + (sqrt(79 - r) / 2) * cos(t) + w / 4, 1 + w];
    }), ...extra });
    const borde = { puntos: Array.from({ length: 73 }, (_, k) => [cos((k * PI) / 36), sin((k * PI) / 36)]), color: 'c2' };
    let mejor = 0;
    for (let a = 0; a < PI / 2; a += 0.0005) if (R(cos(a), sin(a)) > R(cos(mejor), sin(mejor))) mejor = a;
    const a = v == null ? mejor : (v * PI) / 180;
    const [x, y] = [cos(a), sin(a)];
    const base = { x: [-1.9, 3.03], y: [-1.3, 1.7], ejeX: 'x (temperatura codificada)', ejeY: 'y (pH codificado)', descripcion: 'Curvas de nivel del rendimiento y círculo de la región segura' };
    const libre = { x: 1.5, y: 1, texto: '79 %' };
    const fondo = [78, 76, 72, 68].map((r) => nivel(r, { tenue: true }));
    if (p === 0) return { ...base, trazos: [...fondo, borde], puntos: [libre], datos: [['Máximo libre', '79 %'], ['Distancia al centro', r2(sqrt(3.25))]] };
    if (p === 1) return { ...base, trazos: [nivel(74), borde], puntos: [libre], datos: [['Curva', 'R = 74 %']] };
    const [gx, gy] = [10 - 8 * x + 2 * y, 3 + 2 * x - 6 * y];
    const g = Math.hypot(gx, gy);
    return { ...base, trazos: [nivel(R(x, y)), borde], puntos: [libre, { x, y }], flechas: [{ de: [x, y], a: [x + (0.6 * gx) / g, y + (0.6 * gy) / g], texto: '∇R', punta: true }, { de: [0, 0], a: [x, y], color: 'c3' }], datos: [['(x, y)', `(${r2(x)}, ${r2(y)})`], ['Rendimiento', `${r2(R(x, y))} %`], ...(p === 3 ? [['Mejor posible', `${r2(R(cos(mejor), sin(mejor)))} %`]] : [])] };
  },
};

export default { area, direcciones, enfriamiento, casos, oral, vectores, espectros, producto, rectas, gauss, mezcla, niveles, parciales, gradiente, trazas, galeria, familia, criticos, lagrange, region, interaccion, difusion };
