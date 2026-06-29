import Reveal from '../variante1/Reveal.jsx'
import Stars from '../variante1/Stars.jsx'
import { cita } from '../../data/variante3.js'

export default function Cita() {
  return (
    <section className="bg-monarca-azul px-5 py-24 text-white sm:py-32">
      <Reveal className="mx-auto max-w-4xl text-center">
        <div className="flex justify-center">
          <Stars count={cita.rating} />
        </div>
        <blockquote className="mt-6 text-2xl font-medium leading-snug tracking-tight sm:text-4xl">
          “{cita.text}”
        </blockquote>
        <p className="mt-8 text-sm uppercase tracking-[0.2em] text-white/60">
          — {cita.author}
        </p>
      </Reveal>
    </section>
  )
}
