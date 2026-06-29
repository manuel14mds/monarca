import { Link } from 'react-router-dom'
import Logo from '../components/Logo.jsx'

// Las descripciones son provisionales: se ajustarán cuando se defina el
// concepto visual de cada variante (Etapas 2, 3 y 4).
const variantes = [
  {
    path: '/variante-1',
    nombre: 'Variante 1 · Boutique editorial',
    descripcion:
      'Estética editorial premium: papel crema, titulares serif (Fraunces), fotografía en tarjetas redondeadas y naranja como acento. Mobile-first.',
  },
  {
    path: '/variante-2',
    nombre: 'Variante 2 · Minimalista de galería',
    descripcion:
      'Minimalismo de paneles blancos flotantes, fotografía protagonista y tipografía grotesca (Schibsted). Tinta carbón con la marca apenas asomando. Mobile-first.',
  },
  {
    path: '/variante-3',
    nombre: 'Variante 3 · Institucional editorial',
    descripcion:
      'Estilo institucional con el azul de marca protagonista a sangre, alternando con crema. Tipografía gótica (Libre Franklin), mosaico de fotos y mucho prestigio. Mobile-first.',
  },
]

export default function Home() {
  return (
    <div className="min-h-svh bg-white text-monarca-azul">
      <header className="bg-monarca-azul px-6 py-5">
        <Logo variant="imagotype" className="h-12 w-48 text-white" />
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-3xl font-semibold">Variantes de diseño</h1>
        <p className="mt-2 text-monarca-azul/70">
          Elegí una de las tres propuestas estéticas para el sitio de Trofeos El
          Monarca.
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {variantes.map((v) => (
            <li
              key={v.path}
              className="rounded-lg border border-monarca-azul/15 p-6"
            >
              <h2 className="text-xl font-semibold">{v.nombre}</h2>
              <p className="mt-2 text-sm text-monarca-azul/70">
                {v.descripcion}
              </p>
              <Link
                to={v.path}
                className="mt-4 inline-block font-medium text-monarca-naranja"
              >
                Ver variante →
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
