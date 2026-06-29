import Reveal from '../variante1/Reveal.jsx'
import Stars from '../variante1/Stars.jsx'
import Chip from './Chip.jsx'
import { testimonios } from '../../data/variante2.js'

export default function Testimonios() {
  return (
    <section className="rounded-[1.75rem] bg-white px-6 py-14 ring-1 ring-black/5 sm:px-12 sm:py-20">
      <Reveal className="mb-10 flex items-end justify-between">
        <h2 className="text-2xl font-semibold tracking-tight text-tinta sm:text-3xl">
          Reseñas
        </h2>
        <Chip>opiniones</Chip>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {testimonios.map((t, i) => (
          <Reveal key={t.name} delay={i * 100}>
            <figure className="h-full rounded-2xl border border-black/10 p-6 sm:p-8">
              <Stars count={t.rating} />
              <blockquote className="mt-4 text-lg leading-relaxed text-tinta sm:text-xl">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 text-xs uppercase tracking-wider text-tinta/50">
                {t.name}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
