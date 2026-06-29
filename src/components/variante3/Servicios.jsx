import Reveal from '../variante1/Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'
import { servicios } from '../../data/variante3.js'

export default function Servicios() {
  return (
    <section className="bg-crema px-5 py-20 sm:py-28">
      <Reveal>
        <SectionTitle
          center
          overline={servicios.overline}
          title={servicios.title}
          className="mx-auto max-w-2xl"
        />
      </Reveal>

      <Reveal delay={100} className="mx-auto mt-12 max-w-4xl">
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {servicios.items.map((s) => (
            <li
              key={s}
              className="border-t border-monarca-azul/15 py-3 text-sm text-monarca-azul/80"
            >
              {s}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={150} className="mt-12 text-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-monarca-naranja"
        >
          {servicios.cta}
          <span aria-hidden="true">→</span>
        </a>
      </Reveal>
    </section>
  )
}
