// Contenido del home (Variante 3 — Institucional editorial).
// Reutiliza las imágenes de la V1 (/public/images/variante1/).

const img = (name) => `/images/variante1/${name}.jpg`

export const nav = ['Nuestra Empresa', 'Catálogo', 'Novedades', 'Contacto']

export const hero = {
  kicker: 'Trofeos El Monarca — Uruguay, desde 1985',
  title: 'Expertos en metalúrgica. Productos de primera calidad.',
  cta: 'Conocé más',
  image: img('hero'),
}

export const declaracion = {
  lead: 'Una empresa familiar con más de 40 años de oficio.',
  body: 'Ofrecemos a clubes, federaciones, instituciones y público en general nuestros productos a precio de fábrica: la mejor opción para competencias, homenajes, agasajos y toda actividad social.',
}

export const reconocimientos = {
  label: 'Confían en nosotros',
  items: [
    'Liga Universitaria de Deportes',
    'Cutcsa',
    'Intendencia de Montevideo',
  ],
}

export const mosaico = [
  { image: img('serigrafia'), alt: 'Taller de serigrafía' },
  { image: img('copas-trofeos'), alt: 'Copas y trofeos' },
  { image: img('medallas'), alt: 'Medallas' },
  { image: img('grabado'), alt: 'Grabado en metal' },
]

export const servicios = {
  overline: 'Nuestro catálogo',
  title: 'Descubrí nuestros productos y servicios',
  items: [
    'Copas',
    'Trofeos',
    'Bandejas',
    'Plaquetas',
    'Medallas',
    'Llaveros',
    'Placas de homenaje',
    'Insignias',
    'Objetos de arte',
    'Serigrafía',
    'Banderines',
    'Calcos',
    'Vinilos impresos',
    'Grabado',
  ],
  cta: 'Conocé más',
}

export const nosotros = {
  title: 'Fabricación y comercialización en Uruguay',
  body: 'Fabricamos y comercializamos trofeos, reconocimientos, placas conmemorativas, medallas y artículos personalizados mediante técnicas de grabado, serigrafía e impresión. Más de 40 años de trayectoria, siempre a precio de fábrica.',
  cta: 'Contactanos',
  image: img('destacado'),
}

export const cita = {
  text: 'Muy buena atención, gran variedad de productos de calidad.',
  author: 'Luis Jacques',
  rating: 5,
}

export const novedades = [
  {
    tag: 'Catálogo',
    title: 'Copas y trofeos para cada competencia',
    image: img('copas-trofeos'),
  },
  {
    tag: 'Homenaje',
    title: 'Plaquetas y placas conmemorativas',
    image: img('plaquetas'),
  },
  {
    tag: 'Servicios',
    title: 'Serigrafía: banderines, calcos y vinilos',
    image: img('serigrafia'),
  },
]

export const cierre = {
  title: 'Expertos en metalúrgica. Productos de primera calidad.',
  cta: 'Contacto',
}

export const footerCols = [
  {
    titulo: 'Productos',
    items: ['Copas y trofeos', 'Medallas', 'Plaquetas y placas', 'Llaveros e insignias'],
  },
  { titulo: 'Servicios', items: ['Serigrafía', 'Grabado', 'Personalizados'] },
  { titulo: 'Empresa', items: ['Nuestra Empresa', 'Catálogo', 'Novedades', 'Contacto'] },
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
