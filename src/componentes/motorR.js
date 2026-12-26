// Una sola sesión de R por página abierta. Se descarga al ejecutar la primera celda.
let promesa = null;
let cola = Promise.resolve();
const instalados = new Set();
const base = new Set(['stats', 'graphics', 'grDevices', 'utils', 'methods', 'datasets', 'splines', 'stats4', 'tools', 'parallel', 'compiler', 'grid']);
const REPOSITORIOS = ['https://repo.r-wasm.org/', 'https://cran.r-universe.dev/'];

export function iniciarR(baseUrl) {
  if (!promesa) {
    promesa = (async () => {
      const raiz = new URL(`${baseUrl}webr/`, window.location.origin).href;
      const { WebR } = await import(/* webpackIgnore: true */ `${raiz}webr.js`);
      const R = new WebR({ baseUrl: raiz, interactive: false });
      await R.init();
      const ayudas = await (await fetch(`${baseUrl}r/ayudas.R`)).text();
      await R.evalRVoid(ayudas);
      return R;
    })().catch((e) => { promesa = null; throw e; });
  }
  return promesa;
}

async function instalarPaquetes(R, codigo, avisar) {
  const limpio = codigo.replace(/#.*$/gm, '');
  for (const [, p] of limpio.matchAll(/\b(?:library|require)\(\s*["']?([\w.]+)/g)) {
    if (base.has(p) || instalados.has(p)) continue;
    avisar(`Instalando el paquete ${p}…`);
    await R.installPackages([p], { repos: REPOSITORIOS, quiet: true });
    instalados.add(p);
  }
}

/** Ejecuta código y devuelve { salidas: [{ tipo, texto }], imagenes: [ImageBitmap] }. */
export function ejecutar(baseUrl, codigo, avisar = () => {}) {
  const tarea = async () => {
    avisar('Preparando R… la primera vez tarda unos segundos');
    const R = await iniciarR(baseUrl);
    await instalarPaquetes(R, codigo, avisar);
    avisar('Ejecutando…');
    const refugio = await new R.Shelter();
    try {
      const r = await refugio.captureR(codigo, {
        withAutoprint: true,
        captureStreams: true,
        captureConditions: false,
        captureGraphics: { width: 640, height: 400, pointsize: 14, bg: 'white' },
        env: R.objs.globalEnv,
      });
      return {
        salidas: r.output.filter((o) => o.type === 'stdout' || o.type === 'stderr').map((o) => ({ tipo: o.type, texto: o.data })),
        imagenes: r.images,
      };
    } finally {
      await refugio.purge();
    }
  };
  const resultado = cola.then(tarea);
  cola = resultado.catch(() => {});
  return resultado;
}
