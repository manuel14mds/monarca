import Reveal from './Reveal.jsx'
import { intro } from '../../data/variante1.js'

export default function Intro() {
  return (
    <section className="v1-grain bg-crema px-5 py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="v1-display text-2xl italic text-monarca-naranja sm:text-3xl">
            {intro.lead}
          </p>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-6 text-lg leading-relaxed text-monarca-azul/80 sm:text-xl">
            {intro.body}
          </p>
        </Reveal>
        <Reveal delay={150}>
          <div className="mx-auto mt-10 h-px w-16 bg-monarca-naranja" />
          <dl className="mt-10 grid grid-cols-3 gap-4">
            {intro.stats.map((s) => (
              <div key={s.label}>
                <dt className="v1-display text-3xl text-monarca-azul sm:text-4xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-monarca-azul/60">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
