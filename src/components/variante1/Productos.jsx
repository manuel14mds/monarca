import Reveal from './Reveal.jsx'
import Pill from './Pill.jsx'
import SectionHeading from './SectionHeading.jsx'
import { productos } from '../../data/variante1.js'

function Tile({ p, className = '' }) {
  return (
    <a
      href="#"
      className={`group relative block overflow-hidden rounded-3xl ${className}`}
    >
      <img
        src={p.image}
        alt={p.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-monarca-azul/90 via-monarca-azul/15 to-transparent" />
      <span className="absolute left-4 top-4 rounded-full bg-crema/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-monarca-azul">
        {p.tag}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="v1-display text-xl text-crema sm:text-2xl">{p.name}</h3>
        <p className="mt-1 max-w-sm text-sm text-crema/80">{p.desc}</p>
      </div>
    </a>
  )
}

export default function Productos() {
  return (
    <section id="productos" className="bg-white px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            overline="01 — Catálogo"
            title="Descubre nuestros productos y servicios"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-3">
            {productos.map((p) => (
              <Tile
                key={p.name}
                p={p}
                className={`h-72 lg:h-auto ${
                  p.feature ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              />
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-10 text-center">
            <Pill href="#" variant="ghost">
              Ver todos los productos
            </Pill>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
