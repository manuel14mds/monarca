import Reveal from '../variante1/Reveal.jsx'
import { reconocimientos } from '../../data/variante3.js'

export default function Reconocimientos() {
  return (
    <section className="bg-monarca-azul px-5 py-14 text-white">
      <Reveal className="mx-auto max-w-5xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-monarca-naranja">
          {reconocimientos.label}
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {reconocimientos.items.map((c) => (
            <li key={c} className="text-base font-medium text-white/85 sm:text-lg">
              {c}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
