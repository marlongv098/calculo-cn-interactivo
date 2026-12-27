import React, { useId, useState } from 'react';

// Superficies en 3D con proyección ortogonal. Las piezas se dibujan de atrás hacia adelante.
// mallas: [{ f(u, v) -> [x, y, z], u: [a, b], v: [a, b], n: [nu, nv], color }]
// lineas: [{ f(t) -> [x, y, z], t: [a, b], color }]   puntos: [{ p: [x, y, z], texto }]
const W = 560;
const H = 400;
const R = Math.PI / 180;
const valida = (p) => p.every(Number.isFinite);

export default function Superficie({ mallas, lineas = [], puntos = [], limites, escalaZ = 1, giroInicial = -125, elevacion = 24, descripcion }) {
  const [giro, setGiro] = useState(giroInicial);
  const id = useId();
  const [lx, ly, lz] = limites;
  const medio = [lx, ly, lz].map(([a, b]) => (a + b) / 2);
  const [ca, sa, ce, se] = [Math.cos(giro * R), Math.sin(giro * R), Math.cos(elevacion * R), Math.sin(elevacion * R)];
  // El tamaño no depende del giro: se usa el radio de la caja que contiene la figura.
  const radio = Math.hypot(lx[1] - lx[0], ly[1] - ly[0]) / 2;
  const alto = (lz[1] - lz[0]) * escalaZ;
  const s = Math.min((W - 30) / (2 * radio), (H - 30) / (alto * ce + 2 * radio * se));
  const ver = (p) => {
    const [x, y, z] = [p[0] - medio[0], p[1] - medio[1], (p[2] - medio[2]) * escalaZ];
    const fondo = x * sa + y * ca;
    return [W / 2 + s * (x * ca - y * sa), H / 2 - s * (z * ce + fondo * se), fondo * ce - z * se];
  };
  const xy = (q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`;

  const piezas = [];
  mallas.forEach((m, k) => {
    const [nu, nv] = m.n || [16, 16];
    const red = Array.from({ length: nu + 1 }, (_, i) => Array.from({ length: nv + 1 }, (_, j) => m.f(m.u[0] + ((m.u[1] - m.u[0]) * i) / nu, m.v[0] + ((m.v[1] - m.v[0]) * j) / nv)));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const esquinas = [red[i][j], red[i + 1][j], red[i + 1][j + 1], red[i][j + 1]];
      if (!esquinas.every(valida)) continue;
      const q = esquinas.map(ver);
      // Luz: componente de la normal hacia arriba y a la izquierda, igual por ambas caras.
      const [a, b] = [[2, 0], [3, 1]].map(([m1, m0]) => [q[m1][0] - q[m0][0], q[m1][1] - q[m0][1], (q[m1][2] - q[m0][2]) * s]);
      let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const largo = Math.hypot(...n) || 1;
      const lado = n[2] > 0 ? -1 : 1;
      n = n.map((c) => (lado * c) / largo);
      const luz = Math.max(0, -0.4 * n[0] - 0.65 * n[1] - 0.65 * n[2]);
      piezas.push({ clave: `m${k}-${i}-${j}`, fondo: q.reduce((t, p) => t + p[2], 0) / 4, d: `M${q.map(xy).join('L')}Z`, color: m.color || 'c1', mezcla: Math.round(80 - 55 * luz) });
    }
  });
  const trazo = (f, [a, b], n, color, clave, clase = 'traza') => {
    const q = Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n)).map((p) => (valida(p) ? ver(p) : null));
    for (let i = 0; i < n; i++) if (q[i] && q[i + 1]) {
      // Un pequeño adelanto evita que la superficie tape la curva que está sobre ella.
      piezas.push({ clave: `${clave}-${i}`, fondo: (q[i][2] + q[i + 1][2]) / 2 - radio * 0.09, d: `M${xy(q[i])}L${xy(q[i + 1])}`, color, clase });
    }
  };
  lineas.forEach((l, k) => trazo(l.f, l.t, l.n || 48, l.color || 'c2', `l${k}`));
  const origen = [lx, ly, lz].map(([a, b]) => Math.min(Math.max(0, a), b));
  const ejes = [lx, ly, lz].map((l, k) => { const p = [...origen]; p[k] = l[1] + (l[1] - l[0]) * (k === 2 ? 0.05 : 0.1); return p; });
  ejes.forEach((fin, k) => trazo((t) => origen.map((o, i) => o + (fin[i] - o) * t), [0, 1], 14, 'eje3', `e${k}`, 'eje3'));
  piezas.sort((a, b) => b.fondo - a.fondo);

  return (
    <figure className="figura superficie">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={descripcion}>
        {piezas.map((p) => (p.clase
          ? <path key={p.clave} className={`${p.clase} ${p.color}`} d={p.d} />
          : <path key={p.clave} className={`cara ${p.color}`} style={{ '--mezcla': `${p.mezcla}%` }} d={p.d} />))}
        {ejes.map((e, k) => { const q = ver(e); return <text key={k} className="rotulo-punto" x={q[0].toFixed(1)} y={(q[1] - 5).toFixed(1)} textAnchor="middle">{'xyz'[k]}</text>; })}
        {puntos.map((o, k) => {
          const q = ver(o.p);
          return <g key={k}><circle className="punto" cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r="6" />{o.texto && <text className="rotulo-punto" x={(q[0] + 10).toFixed(1)} y={(q[1] - 9).toFixed(1)}>{o.texto}</text>}</g>;
        })}
      </svg>
      <div className="recorrido-control">
        <label htmlFor={id}>Girar la figura</label>
        <input id={id} type="range" min={-180} max={180} step={5} value={giro} onChange={(e) => setGiro(Number(e.target.value))} />
      </div>
    </figure>
  );
}
