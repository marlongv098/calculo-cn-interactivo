import React from 'react';

// Gráfica SVG sencilla: curvas, áreas, rectángulos, segmentos y puntos en coordenadas del problema.
const W = 560;
const H = 360;
const M = { i: 54, d: 16, a: 16, b: 46 };

export default function Figura({ x, y, ejeX, ejeY, curvas = [], areas = [], barras = [], segmentos = [], puntos = [], rectas = [], flechas = [], trazos = [], errores = [], descripcion }) {
  const px = (v) => M.i + ((v - x[0]) / (x[1] - x[0])) * (W - M.i - M.d);
  const py = (v) => H - M.b - ((v - y[0]) / (y[1] - y[0])) * (H - M.a - M.b);
  const f2 = (n) => n.toFixed(1);
  const muestra = (f, a = x[0], b = x[1], n = 160) => Array.from({ length: n + 1 }, (_, k) => {
    const t = a + ((b - a) * k) / n;
    return [t, f(t)];
  }).filter(([, v]) => Number.isFinite(v));
  const trazo = (p) => p.map(([a, b], k) => `${k ? 'L' : 'M'}${f2(px(a))} ${f2(py(b))}`).join('');
  const marcas = ([a, b]) => {
    const bruto = (b - a) / 5;
    const pot = 10 ** Math.floor(Math.log10(bruto));
    const paso = [1, 2, 2.5, 5, 10].map((m) => m * pot).find((m) => m >= bruto - 1e-12);
    const r = [];
    for (let v = Math.ceil(a / paso - 1e-9) * paso; v <= b + 1e-9; v += paso) r.push(Number(v.toFixed(6)));
    return r;
  };
  const cero = y[0] < 0 && y[1] > 0 ? 0 : y[0];
  const conRotulo = curvas.filter((c) => c.nombre);
  return (
    <figure className="figura">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={descripcion}>
        <defs><clipPath id="marco-figura"><rect x={M.i} y={M.a} width={W - M.i - M.d} height={H - M.a - M.b} /></clipPath></defs>
        {marcas(y).map((v) => (
          <g key={v}><line className="rejilla" x1={M.i} x2={W - M.d} y1={py(v)} y2={py(v)} /><text className="marca" x={M.i - 8} y={py(v) + 4} textAnchor="end">{String(v).replace('-', '−')}</text></g>
        ))}
        {marcas(x).map((v) => <text key={v} className="marca" x={px(v)} y={H - M.b + 18} textAnchor="middle">{String(v).replace('-', '−')}</text>)}
        <g clipPath="url(#marco-figura)">
          {areas.map((a, k) => (
            <path key={k} className={`area ${a.color || 'c1'}`} d={`${trazo([[a.de, 0], ...muestra(a.f, a.de, a.hasta), [a.hasta, 0]])}Z`} />
          ))}
          {barras.map((b, k) => <rect key={k} className="barra" x={px(b.de)} width={px(b.hasta) - px(b.de)} y={py(b.alto)} height={py(0) - py(b.alto)} />)}
          {rectas.map((r, k) => (r.y !== undefined
            ? <line key={k} className="guia" x1={M.i} x2={W - M.d} y1={py(r.y)} y2={py(r.y)} />
            : <line key={k} className="guia" x1={px(r.x)} x2={px(r.x)} y1={M.a} y2={H - M.b} />))}
          {segmentos.map((s, k) => <line key={k} className="pendiente" x1={px(s[0])} y1={py(s[1])} x2={px(s[2])} y2={py(s[3])} />)}
          {errores.map((s, k) => <line key={k} className="error" x1={px(s[0])} y1={py(s[1])} x2={px(s[2])} y2={py(s[3])} />)}
          {trazos.map((c, k) => <path key={k} className={`curva ${c.color || 'c1'} ${c.tenue ? 'tenue' : ''}`} d={trazo(c.puntos)} />)}
          {curvas.map((c, k) => <path key={k} className={`curva ${c.color || 'c1'} ${c.tenue ? 'tenue' : ''}`} d={trazo(muestra(c.f, c.de, c.hasta))} />)}
        </g>
        <line className="eje" x1={M.i} x2={W - M.d} y1={py(cero)} y2={py(cero)} />
        <line className="eje" x1={M.i} x2={M.i} y1={M.a} y2={H - M.b} />
        {flechas.map((v, k) => {
          // La punta se dibuja a mano para que herede el color en ambos temas.
          const [x1, y1, x2, y2] = [px(v.de[0]), py(v.de[1]), px(v.a[0]), py(v.a[1])];
          const largo = Math.hypot(x2 - x1, y2 - y1);
          if (largo < 1) return null;
          const [ux, uy] = [(x2 - x1) / largo, (y2 - y1) / largo];
          const [bx, by] = [x2 - 13 * ux, y2 - 13 * uy];
          const lado = v.lado ?? 1;
          return (
            <g key={k} className={`flecha ${v.color || 'c1'} ${v.tenue ? 'tenue' : ''}`}>
              <line x1={x1} y1={y1} x2={bx} y2={by} />
              <path d={`M${f2(x2)} ${f2(y2)}L${f2(bx - 6 * uy)} ${f2(by + 6 * ux)}L${f2(bx + 6 * uy)} ${f2(by - 6 * ux)}Z`} />
              {v.texto && <text className="rotulo-punto" x={v.punta ? x2 + 16 * ux : (x1 + x2) / 2 + 16 * lado * uy} y={v.punta ? y2 + 14 * uy + 4 : (y1 + y2) / 2 - 16 * lado * ux + 5} textAnchor="middle">{v.texto}</text>}
            </g>
          );
        })}
        {puntos.map((p, k) => (
          <g key={k}><circle className={`punto ${p.color || 'c2'}`} cx={px(p.x)} cy={py(p.y)} r="5" />
            {p.texto && <text className="rotulo-punto" x={px(p.x) + (p.dx ?? 9)} y={py(p.y) + (p.dy ?? -9)} textAnchor={p.ancla || 'start'}>{p.texto}</text>}</g>
        ))}
        <text className="titulo-eje" x={(M.i + W - M.d) / 2} y={H - 8} textAnchor="middle">{ejeX}</text>
        <text className="titulo-eje" transform={`translate(14 ${(M.a + H - M.b) / 2}) rotate(-90)`} textAnchor="middle">{ejeY}</text>
      </svg>
      {conRotulo.length > 0 && (
        <figcaption>{conRotulo.map((c) => <span key={c.nombre}><i className={`${c.color || 'c1'} ${c.tenue ? 'tenue' : ''}`} />{c.nombre}</span>)}</figcaption>
      )}
    </figure>
  );
}
