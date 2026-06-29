import Reveal from '../variante1/Reveal.jsx'
import { novedades } from '../../data/variante3.js'

export default function Novedades() {
  return (
    <section className="bg-crema px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 flex items-end justify-between">
          <h2 className="text-3xl font-medium tracking-tight text-monarca-azul sm:text-4xl">
            Novedades
          </h2>
          <a
            href="#"
            className="hidden text-sm font-semibold uppercase tracking-[0.15em] text-monarca-naranja sm:inline-flex sm:items-center sm:gap-2"
          >
            Ver todo <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-3">
          {novedades.map((n, i) => (
            <Reveal key={n.title} delay={i * 90}>
              <article className="group">
                <div className="overflow-hidden rounded">
                  <img
                    src={n.image}
                    alt={n.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-monarca-naranja">
                  {n.tag}
                </p>
                <h3 className="mt-2 text-lg font-medium leading-snug text-monarca-azul">
                  {n.title}
                </h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
