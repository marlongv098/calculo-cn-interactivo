// Copia webR (R compilado para el navegador) a static/webr, para que el libro
// lo sirva desde su propio sitio. La carpeta no se guarda en el repositorio.
import { cpSync, existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const origen = 'node_modules/webr';
const destino = 'static/webr';
const { version } = JSON.parse(readFileSync(`${origen}/package.json`, 'utf8'));
const marca = `${destino}/VERSION`;

if (!existsSync(marca) || readFileSync(marca, 'utf8') !== version) {
  mkdirSync(destino, { recursive: true });
  for (const f of ['webr.js', 'webr-worker.js', 'R.js', 'R.wasm', 'libRblas.so', 'libRlapack.so', 'vfs']) {
    cpSync(`${origen}/dist/${f}`, `${destino}/${f}`, { recursive: true });
  }
  writeFileSync(marca, version);
}
console.log(`webR ${version} listo en ${destino}`);
