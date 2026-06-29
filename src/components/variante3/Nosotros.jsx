import Reveal from '../variante1/Reveal.jsx'
import Pill from './Pill.jsx'
import { nosotros } from '../../data/variante3.js'

export default function Nosotros() {
  return (
    <section className="bg-white px-5 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="text-3xl font-medium leading-tight tracking-tight text-monarca-azul sm:text-4xl">
            {nosotros.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-monarca-azul/70">
            {nosotros.body}
          </p>
          <div className="mt-8">
            <Pill href="#contacto" variant="outlineDark">
              {nosotros.cta}
            </Pill>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <img
            src={nosotros.image}
            alt="Trofeos terminados por El Monarca"
            loading="lazy"
            className="aspect-[4/3] w-full rounded object-cover"
          />
        </Reveal>
      </div>
    </section>
  )
}
