import React from 'react';

const num = (v) => String(v).replace('-', '−');

// Una o varias matrices con filas, columnas o entradas resaltadas.
// Cada una: { nombre, datos, filas, columnas, corte, fila, columna, celda, marcadas }
function Matriz({ nombre, datos, filas, columnas, corte, fila, columna, celda, marcadas = [] }) {
  const activa = (i, j) => (celda ? celda[0] === i && celda[1] === j : fila === i || columna === j || marcadas.includes(i));
  return (
    <div className="matriz">
      {nombre && <p className="matriz-nombre">{nombre}</p>}
      <table>
        {columnas && <thead><tr>{filas && <td />}{columnas.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>}
        <tbody>
          {datos.map((f, i) => (
            <tr key={i}>
              {filas && <th scope="row">{filas[i]}</th>}
              {f.map((v, j) => (
                <td key={j} className={[activa(i, j) && 'activa', j === corte && 'corte', j === 0 && 'primera', j === f.length - 1 && 'ultima', i === 0 && 'arriba', i === datos.length - 1 && 'abajo'].filter(Boolean).join(' ')}>
                  {v === null ? '' : num(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Matrices({ matrices }) {
  return <div className="matrices">{matrices.map((m, k) => <Matriz key={m.nombre || k} {...m} />)}</div>;
}
