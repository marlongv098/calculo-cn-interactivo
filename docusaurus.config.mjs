import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { themes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
export default {
  title: 'Notas de clase Cálculo CN',
  tagline: 'Notas interactivas con R para química farmacéutica',
  favicon: 'img/icono.svg',
  url: 'https://marlongv098.github.io',
  baseUrl: '/calculo-cn-interactivo/',
  organizationName: 'marlongv098',
  projectName: 'calculo-cn-interactivo',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'es', locales: ['es'] },
  // Los archivos .md se leen como Markdown normal, no como MDX.
  markdown: { format: 'detect' },
  presets: [
    ['classic', {
      docs: {
        routeBasePath: '/',
        sidebarPath: './sidebars.mjs',
        remarkPlugins: [remarkMath],
        rehypePlugins: [[rehypeKatex, { strict: false }]],
      },
      blog: false,
      theme: { customCss: './src/css/libro.css' },
    }],
  ],
  themes: [
    ['@easyops-cn/docusaurus-search-local', { hashed: true, language: ['es'], indexBlog: false, docsRouteBasePath: '/' }],
  ],
  themeConfig: {
    docs: { sidebar: { hideable: true } },
    navbar: {
      title: 'Notas de clase Cálculo CN',
      logo: { alt: '', src: 'img/icono.svg' },
      items: [
        {
          type: 'dropdown',
          label: 'Capítulos',
          position: 'left',
          items: [
            { to: '/capitulo-1/', label: '1. Integrales y ecuaciones diferenciales' },
            { to: '/capitulo-2/', label: '2. Vectores, matrices y sistemas' },
            { to: '/capitulo-3/', label: '3. Funciones de varias variables' },
          ],
        },
        { to: '/apendices/r-basico/', label: 'R básico', position: 'left' },
        { href: 'https://github.com/marlongv098/calculo-cn-interactivo', label: 'GitHub', position: 'right' },
      ],
    },
    tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
    prism: { theme: themes.oneLight, darkTheme: themes.oneDark, additionalLanguages: ['r'] },
  },
};
