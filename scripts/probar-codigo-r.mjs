// Ejecuta, en orden y con webR, todas las celdas de R de cada página.
// Los paquetes externos se sustituyen solo si PAQUETES=no; en ese caso sus celdas se omiten.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { WebR } from 'webr';

const sinPaquetes = process.env.PAQUETES === 'no';
const verTodo = process.argv.includes('--ver');
const R = new WebR({ interactive: false });
await R.init();
await R.evalRVoid('options(device = function(...) pdf(NULL))');
await R.evalRVoid(readFileSync('static/r/ayudas.R', 'utf8'));

const paginas = readdirSync('docs', { recursive: true }).filter((f) => f.endsWith('.md')).sort();
let fallas = 0;
let omitidas = 0;
let total = 0;
for (const p of paginas) {
  await R.evalRVoid('rm(list = setdiff(ls(globalenv()), c("comprobar", "par_libro")), envir = globalenv())');
  const celdas = [...readFileSync(join('docs', p), 'utf8').matchAll(/^```r\n([\s\S]*?)^```/gm)].map((m) => m[1]);
  for (const [i, codigo] of celdas.entries()) {
    total += 1;
    const paquetes = [...codigo.matchAll(/^\s*library\((\w+)\)/gm)].map((m) => m[1]);
    if (paquetes.length && sinPaquetes) { omitidas += 1; continue; }
    const refugio = await new R.Shelter();
    try {
      if (paquetes.length) await R.installPackages(paquetes, { quiet: true, repos: ['https://repo.r-wasm.org/', 'https://cran.r-universe.dev/'] });
      const r = await refugio.captureR(codigo, { withAutoprint: true, captureStreams: true, captureConditions: false, captureGraphics: false, env: R.objs.globalEnv });
      // captureR no lanza los errores de la celda: los escribe en la salida.
      const error = r.output.find((o) => o.type === 'stderr' && /^Error/.test(o.data));
      if (error) throw new Error(error.data);
      if (verTodo) console.log(`--- ${p} #${i + 1}\n${r.output.map((o) => o.data).join('\n')}`);
    } catch (e) {
      fallas += 1;
      console.error(`FALLA ${p}, celda ${i + 1}: ${e.message}`);
    } finally { await refugio.purge(); }
  }
}

// Cada ejercicio debe aceptar su respuesta y reconocer sus errores previstos.
const revision = await R.evalRString(`
  malas <- character()
  for (id in names(.respuestas)) {
    r <- .respuestas[[id]]
    ok <- FALSE
    capture.output(ok <- comprobar(id, r$v))
    if (!isTRUE(ok)) malas <- c(malas, id)
    for (e in r$e) {
      salida <- capture.output(comprobar(id, e$v))
      if (!any(grepl(e$m, salida, fixed = TRUE))) malas <- c(malas, paste(id, "error previsto"))
    }
  }
  paste(malas, collapse = ", ")`);
if (revision) { fallas += 1; console.error(`Ejercicios mal definidos: ${revision}`); }
console.log(`${total} celdas, ${omitidas} omitidas, ${fallas} fallas`);
process.exit(fallas ? 1 : 0);
