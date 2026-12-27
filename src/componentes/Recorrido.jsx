import React, { useId, useMemo, useState } from 'react';
import katex from 'katex';
import figuras from '@site/src/figuras';
import Figura from './Figura';
import Matrices from './Matrices';
import Superficie from './Superficie';

const escapar = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Markdown mínimo: $fórmula$, **negrita** y *cursiva*.
function enLinea(t) {
  return t.split(/(\$[^$]+\$)/).map((p) => (p.startsWith('$') && p.length > 2
    ? katex.renderToString(p.slice(1, -1), { throwOnError: false, strict: false })
    : escapar(p).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>'))).join('');
}

function leerPasos(texto) {
  return texto.split(/^## /m).slice(1).map((b) => {
    const [titulo, ...resto] = b.split('\n');
    const bloques = resto.join('\n').trim().split(/\n\s*\n/);
    return {
      titulo: titulo.trim(),
      parrafos: bloques.filter((p) => p && !p.startsWith('>')).map((p) => enLinea(p.replace(/\n/g, ' '))),
      nota: bloques.filter((p) => p.startsWith('>')).map((p) => enLinea(p.replace(/^>\s?/gm, '').replace(/\n/g, ' ')))[0],
    };
  });
}

export default function Recorrido({ figura, texto }) {
  const pasos = useMemo(() => leerPasos(texto), [texto]);
  const def = figuras[figura];
  const [i, setI] = useState(0);
  const [valor, setValor] = useState(def?.control?.inicial);
  const id = useId();
  if (!def) throw new Error(`No existe la figura «${figura}» en src/figuras`);
  const paso = pasos[i];
  const ultimo = i === pasos.length - 1;
  const conControl = def.control && ultimo;
  const dibujo = def.dibujar(i, conControl ? valor : null);

  const ir = (n) => setI(Math.max(0, Math.min(pasos.length - 1, n)));
  return (
    <section className="recorrido" aria-label={`Explicación por pasos: ${def.titulo}`}>
      <div className="recorrido-figura">
        <p className="recorrido-nombre">{def.titulo}</p>
        {dibujo.matrices && <Matrices matrices={dibujo.matrices} />}
        {dibujo.superficie && <Superficie {...dibujo.superficie} />}
        {dibujo.x && <Figura {...dibujo} />}
        {conControl && (
          <div className="recorrido-control">
            <label htmlFor={id}>{def.control.etiqueta} = <strong>{valor}</strong> {def.control.unidad}</label>
            <input id={id} type="range" min={def.control.min} max={def.control.max} step={def.control.paso} value={valor} onChange={(e) => setValor(Number(e.target.value))} />
          </div>
        )}
      </div>
      <div className="recorrido-texto">
        <p className="recorrido-cuenta">Paso {i + 1} de {pasos.length}</p>
        <div aria-live="polite" className="recorrido-paso">
          <p className="recorrido-titulo">{paso.titulo}</p>
          {paso.parrafos.map((h, j) => <p key={`${i}-${j}`} dangerouslySetInnerHTML={{ __html: h }} />)}
          {paso.nota && <p className="recorrido-nota" dangerouslySetInnerHTML={{ __html: paso.nota }} />}
        </div>
        {dibujo.datos && (
          <dl className="recorrido-datos">
            {dibujo.datos.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        )}
        <div className="recorrido-botones">
          <button type="button" onClick={() => ir(i - 1)} disabled={i === 0}>Anterior</button>
          <button type="button" className="principal" onClick={() => ir(i + 1)} disabled={ultimo}>{ultimo ? 'Fin' : 'Siguiente'}</button>
        </div>
      </div>
      <ol className="recorrido-linea">
        {pasos.map((p, j) => (
          <li key={p.titulo} className={j <= i ? 'hecho' : ''}>
            <button type="button" aria-current={j === i ? 'step' : undefined} onClick={() => ir(j)}>
              <span className="numero">{j + 1}</span><span className="rotulo">{p.titulo}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
