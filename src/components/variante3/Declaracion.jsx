import Reveal from '../variante1/Reveal.jsx'
import { declaracion } from '../../data/variante3.js'

export default function Declaracion() {
  return (
    <section className="bg-crema px-5 py-20 sm:py-28">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="text-2xl font-semibold tracking-tight text-monarca-azul sm:text-3xl">
          {declaracion.lead}
        </p>
        <p className="mt-6 text-lg leading-relaxed text-monarca-azul/70">
          {declaracion.body}
        </p>
      </Reveal>
    </section>
  )
}
