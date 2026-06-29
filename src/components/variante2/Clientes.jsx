import Reveal from '../variante1/Reveal.jsx'
import { clientes } from '../../data/variante2.js'

export default function Clientes() {
  return (
    <section className="py-8 text-center">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.25em] text-tinta/40">
          Confían en nosotros
        </p>
        <ul className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
          {clientes.map((c) => (
            <li
              key={c}
              className="text-base font-medium text-tinta/70 sm:text-lg"
            >
              {c}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
