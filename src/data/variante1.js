// Contenido del home (Variante 1 — Boutique editorial).
// Textos e imágenes derivados del sitio actual (claude-docs/current-website.png)
// y de CLAUDE.md. Las imágenes viven en /public/images/variante1/.

export const nav = ['Nuestra Empresa', 'Catálogo', 'Contacto']

export const hero = {
  overline: 'Trofeos El Monarca · Uruguay · desde 1985',
  title: 'Expertos en metalúrgica. Creamos productos de primera calidad.',
  subtitle:
    'Empresa familiar con más de 40 años fabricando trofeos, medallas y reconocimientos a precio de fábrica.',
  image: '/images/variante1/hero.jpg',
}

export const intro = {
  lead: 'Cada pieza, un homenaje.',
  body: 'El Monarca es una empresa familiar con más de 40 años en el mercado. Ofrece a clubes, federaciones, instituciones y público en general sus productos a precio de fábrica: la mejor opción a la hora de elegir productos para competencias, homenajes, agasajos y toda actividad social.',
  stats: [
    { value: '40+', label: 'años de oficio' },
    { value: 'Fábrica', label: 'precio directo' },
    { value: '100%', label: 'personalizable' },
  ],
}

export const productos = [
  {
    name: 'Copas y trofeos',
    tag: 'Catálogo',
    desc: 'Copas, trofeos y bandejas para cada competencia.',
    image: '/images/variante1/copas-trofeos.jpg',
    feature: true,
  },
  {
    name: 'Medallas',
    tag: 'Catálogo',
    desc: 'Oro, plata y bronce para premiar el podio.',
    image: '/images/variante1/medallas.jpg',
  },
  {
    name: 'Plaquetas y placas',
    tag: 'Homenaje',
    desc: 'Plaquetas conmemorativas y placas de homenaje.',
    image: '/images/variante1/plaquetas.jpg',
  },
  {
    name: 'Llaveros e insignias',
    tag: 'Personalizados',
    desc: 'Llaveros, insignias y objetos de arte a medida.',
    image: '/images/variante1/llaveros.jpg',
  },
  {
    name: 'Serigrafía',
    tag: 'Servicios',
    desc: 'Banderines, calcos y vinilos impresos.',
    image: '/images/variante1/serigrafia.jpg',
  },
  {
    name: 'Grabado',
    tag: 'Servicios',
    desc: 'Grabado en todo tipo de materiales.',
    image: '/images/variante1/grabado.jpg',
  },
]

export const destacado = {
  overline: 'Pieza destacada',
  title: 'Trofeos a medida para tu próxima entrega',
  body: 'Diseñamos y fabricamos reconocimientos únicos: elegís el modelo, el material y el grabado, y nosotros nos encargamos del resto, con la terminación premium que distingue a El Monarca.',
  image: '/images/variante1/destacado.jpg',
}

export const clientes = [
  'Liga Universitaria de Deportes',
  'Cutcsa',
  'Intendencia de Montevideo',
]

export const testimonios = [
  {
    name: 'Luis Jacques',
    text: 'Muy buena atención, gran variedad de productos de calidad.',
    rating: 5,
  },
  {
    name: 'Jose Hernández',
    text: 'Muy buena atención y muy lindos trofeos.',
    rating: 5,
  },
]

export const ubicaciones = [
  {
    titulo: 'Exposición y ventas',
    direccion: 'Mercedes 1409',
    telefonos: ['(+598) 2902 5256', '099 810 460'],
    horarios: ['Lunes a viernes: 10:00 a 13:00 / 14:00 a 18:00'],
  },
  {
    titulo: 'Fábrica',
    direccion: 'Guenoas 3415',
    telefonos: ['(+598) 2215 0841', '095 356 046'],
    horarios: ['Lunes a viernes: 8:30 a 18:00', 'Sábados de 9:00 a 12:00'],
  },
]
