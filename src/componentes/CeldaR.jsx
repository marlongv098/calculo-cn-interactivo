import React, { useEffect, useId, useRef, useState } from 'react';
import { Highlight, Prism } from 'prism-react-renderer';
import { usePrismTheme } from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { ejecutar } from './motorR';

function Imagen({ bitmap, n }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    c.width = bitmap.width;
    c.height = bitmap.height;
    c.getContext('2d').drawImage(bitmap, 0, 0);
  }, [bitmap]);
  return <canvas ref={ref} className="celda-grafico" role="img" aria-label={`Gráfico ${n} generado por la celda`} />;
}

function traducirError(mensaje) {
  const m = mensaje.match(/object '(.+?)' not found|could not find function "(.+?)"/);
  if (m) return `R no conoce «${m[1] || m[2]}». Puede venir de una celda anterior: usa «Ejecutar hasta aquí».`;
  if (/fetch|network|import/i.test(mensaje)) return 'No se pudo descargar R. Revisa tu conexión y vuelve a intentarlo.';
  return null;
}

export default function CeldaR({ codigo: original }) {
  const baseUrl = useBaseUrl('/');
  const tema = usePrismTheme();
  const id = useId();
  const raiz = useRef(null);
  const [codigo, setCodigo] = useState(original);
  const [estado, setEstado] = useState('');
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState(null);

  async function correr() {
    setError(null);
    setEstado('En espera…');
    try {
      const r = await ejecutar(baseUrl, codigo, setEstado);
      setResultado(r);
      return true;
    } catch (e) {
      setResultado(null);
      setError(String(e.message || e));
      return false;
    } finally {
      setEstado('');
    }
  }

  // Cada celda publica su función en el DOM para poder ejecutar las anteriores en orden.
  useEffect(() => { raiz.current.correrCelda = correr; });

  async function correrHastaAqui() {
    const celdas = [...document.querySelectorAll('.celda-r')];
    for (const c of celdas.slice(0, celdas.indexOf(raiz.current) + 1)) {
      if (!(await c.correrCelda())) break;
    }
  }

  function tecla(e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || e.shiftKey)) {
      e.preventDefault();
      correr();
    }
  }

  const ayuda = error && traducirError(error);
  const vacio = resultado && !resultado.salidas.length && !resultado.imagenes.length;
  return (
    <div className="celda-r" ref={raiz}>
      <div className="celda-barra">
        <span className="celda-lenguaje">R</span>
        <span className="celda-estado" role="status">{estado}</span>
        {codigo !== original && (
          <button type="button" className="celda-boton" onClick={() => { setCodigo(original); setResultado(null); setError(null); }}>Restablecer</button>
        )}
        <button type="button" className="celda-boton" onClick={correrHastaAqui} disabled={!!estado}>Ejecutar hasta aquí</button>
        <button type="button" className="celda-boton celda-principal" onClick={correr} disabled={!!estado}>Ejecutar</button>
      </div>
      <div className="celda-editor">
        <Highlight prism={Prism} theme={tema} code={codigo} language="r">
          {({ tokens, getLineProps, getTokenProps }) => (
            <pre aria-hidden="true">
              {tokens.map((linea, i) => (
                <div key={i} {...getLineProps({ line: linea })}>
                  {linea.map((t, j) => <span key={j} {...getTokenProps({ token: t })} />)}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
        <textarea
          id={id}
          aria-label="Código R editable. Control y Enter para ejecutar."
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          onKeyDown={tecla}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          wrap="off"
        />
      </div>
      {(resultado || error) && (
        <div className="celda-salida">
          {vacio && <p className="celda-vacio">Listo. Esta celda no imprime nada.</p>}
          {resultado && resultado.salidas.length > 0 && (
            <pre>{resultado.salidas.map((s, i) => <span key={i} className={s.tipo}>{s.texto}{'\n'}</span>)}</pre>
          )}
          {resultado && resultado.imagenes.map((b, i) => <Imagen key={i} bitmap={b} n={i + 1} />)}
          {error && <div className="celda-error"><pre>{error}</pre>{ayuda && <p>{ayuda}</p>}</div>}
        </div>
      )}
    </div>
  );
}
