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

export default { area, direcciones, enfriamiento, casos, oral };
