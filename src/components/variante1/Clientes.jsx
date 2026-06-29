import Reveal from './Reveal.jsx'
import { clientes } from '../../data/variante1.js'

export default function Clientes() {
  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-monarca-naranja">
            Confían en nosotros
          </p>
        </Reveal>
        <Reveal delay={80}>
          <ul className="mt-8 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
            {clientes.map((c) => (
              <li
                key={c}
                className="v1-display text-lg text-monarca-azul/70 sm:text-xl"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
