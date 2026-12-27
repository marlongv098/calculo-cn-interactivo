export default {
  libro: [
    'intro',
    {
      type: 'category',
      label: '1. Integrales y ecuaciones diferenciales',
      collapsed: false,
      link: { type: 'doc', id: 'capitulo-1/index' },
      items: [
        'capitulo-1/integracion',
        'capitulo-1/edo-primer-orden',
        'capitulo-1/aplicaciones-primer-orden',
        'capitulo-1/edo-segundo-orden',
        'capitulo-1/aplicaciones-segundo-orden',
      ],
    },
    {
      type: 'category',
      label: '2. Vectores, matrices y sistemas',
      collapsed: false,
      link: { type: 'doc', id: 'capitulo-2/index' },
      items: [
        'capitulo-2/vectores',
        'capitulo-2/aplicaciones-vectores',
        'capitulo-2/matrices',
        'capitulo-2/sistemas-gauss-jordan',
        'capitulo-2/aplicaciones-matrices',
      ],
    },
    { type: 'category', label: 'Apéndices', items: ['apendices/r-basico', 'apendices/funciones-en-r'] },
  ],
};
