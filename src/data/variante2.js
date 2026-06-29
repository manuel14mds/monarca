// Contenido del home (Variante 2 — Minimalista de galería).
// Mismo contenido base que la V1, con etiquetas/chips propios.
// Imágenes en /public/images/variante2/.

const img = (name) => `/images/variante2/${name}.jpg`

export const nav = ['Nuestra Empresa', 'Catálogo', 'Reseñas', 'Contacto']

export const hero = {
  kicker: 'Trofeos El Monarca — Uruguay, desde 1985',
  title: 'Expertos en metalúrgica. Productos de primera calidad.',
  subtitle:
    'Empresa familiar con más de 40 años fabricando trofeos, medallas y reconocimientos a precio de fábrica.',
  image: img('hero'),
  featured: {
    label: 'Pieza destacada',
    name: 'Copa El Monarca',
    image: img('copas-trofeos'),
  },
  quote: {
    text: 'Muy buena atención y muy lindos trofeos.',
    author: 'Jose Hernández',
  },
}

export const mission = {
  label: 'Nuestra esencia',
  body: 'El Monarca es una empresa familiar con más de 40 años en el mercado. Ofrece a clubes, federaciones, instituciones y público en general sus productos a precio de fábrica: la mejor opción para competencias, homenajes, agasajos y toda actividad social.',
  cta: 'Conocer más',
}

export const productos = [
  { chip: 'copas', name: 'Copas y trofeos', image: img('copas-trofeos') },
  { chip: 'medallas', name: 'Medallas', image: img('medallas') },
  { chip: 'placas', name: 'Plaquetas y placas', image: img('plaquetas') },
  { chip: 'llaveros', name: 'Llaveros e insignias', image: img('llaveros') },
]

export const servicios = [
  {
    chip: 'serigrafía',
    name: 'Serigrafía',
    desc: 'Banderines, calcos y vinilos impresos.',
    image: img('serigrafia'),
  },
  {
    chip: 'grabado',
    name: 'Grabado',
    desc: 'Grabado en todo tipo de materiales.',
    image: img('grabado'),
  },
]

export const wordmark = {
  word: 'El Monarca',
  chips: ['catálogo', 'a medida'],
  note: 'Para clubes, federaciones e instituciones: trofeos y reconocimientos a medida, con terminación premium.',
  cta: 'Pedí el tuyo',
  image: img('destacado'),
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
