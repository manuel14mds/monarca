import Reveal from './Reveal.jsx'
import Pill from './Pill.jsx'
import { destacado } from '../../data/variante1.js'

export default function Destacado() {
  return (
    <section className="bg-crema px-5 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] bg-monarca-azul text-crema lg:grid lg:grid-cols-2">
            <div className="relative h-64 sm:h-80 lg:h-auto">
              <img
                src={destacado.image}
                alt="Trofeos de campeón terminados a medida"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-8 sm:p-12 lg:flex lg:flex-col lg:justify-center">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-monarca-naranja">
                {destacado.overline}
              </p>
              <h2 className="v1-display mt-4 text-3xl leading-tight sm:text-4xl">
                {destacado.title}
              </h2>
              <p className="mt-5 leading-relaxed text-crema/80">
                {destacado.body}
              </p>
              <div className="mt-8">
                <Pill href="#contacto" variant="accent">
                  Pedí el tuyo
                </Pill>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
