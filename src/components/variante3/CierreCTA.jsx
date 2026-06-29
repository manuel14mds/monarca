import Reveal from '../variante1/Reveal.jsx'
import Pill from './Pill.jsx'
import { cierre } from '../../data/variante3.js'

export default function CierreCTA() {
  return (
    <section className="bg-monarca-azul px-5 py-20 text-center text-white sm:py-28">
      <Reveal className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
          {cierre.title}
        </h2>
        <div className="mt-9 flex justify-center">
          <Pill href="#contacto" variant="light">
            {cierre.cta}
          </Pill>
        </div>
      </Reveal>
    </section>
  )
}
