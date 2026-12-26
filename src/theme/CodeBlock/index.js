import React from 'react';
import CodeBlock from '@theme-original/CodeBlock';
import CeldaR from '@site/src/componentes/CeldaR';
import Recorrido from '@site/src/componentes/Recorrido';

// En los .md:
//   ```r            celda de R que se puede editar y ejecutar
//   ```r fijo       código R que solo se muestra
//   ```recorrido x  explicación por pasos con la figura x (src/figuras)
export default function CodeBlockLibro(props) {
  const { children, className = '', metastring = '', language } = props;
  const lenguaje = language || (className.match(/language-(\S+)/) || [])[1];
  if (typeof children === 'string') {
    const texto = children.replace(/\n$/, '');
    if (lenguaje === 'r' && !/\bfijo\b/.test(metastring)) return <CeldaR codigo={texto} />;
    if (lenguaje === 'recorrido') return <Recorrido figura={metastring.trim()} texto={texto} />;
  }
  return <CodeBlock {...props} />;
}
