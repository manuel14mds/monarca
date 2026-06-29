import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Stars from './Stars.jsx'
import { testimonios } from '../../data/variante1.js'

export default function Testimonios() {
  return (
    <section className="v1-grain bg-crema px-5 py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading
            center
            overline="Testimonios"
            title="¿Qué opinan nuestros clientes?"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {testimonios.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="h-full rounded-3xl border border-monarca-azul/10 bg-white p-8 shadow-sm">
                <Stars count={t.rating} />
                <blockquote className="v1-display mt-5 text-xl italic leading-relaxed text-monarca-azul sm:text-2xl">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold uppercase tracking-wider text-monarca-azul/60">
                  {t.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
