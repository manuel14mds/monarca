import Pill from './Pill.jsx'
import { hero } from '../../data/variante1.js'

export default function Hero() {
  return (
    <section id="top" className="px-4 pt-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]">
        <img
          src={hero.image}
          alt="Trofeos dorados fabricados por El Monarca"
          fetchPriority="high"
          className="h-[80svh] min-h-[460px] w-full object-cover sm:h-[78vh]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-monarca-azul/90 via-monarca-azul/35 to-monarca-azul/5" />

        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-12">
          <p
            className="v1-load text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-crema/85"
            style={{ animationDelay: '0.1s' }}
          >
            {hero.overline}
          </p>
          <h1
            className="v1-display v1-load mt-4 max-w-2xl text-4xl leading-[1.04] text-crema sm:text-6xl"
            style={{ animationDelay: '0.25s' }}
          >
            {hero.title}
          </h1>
          <p
            className="v1-load mt-5 max-w-md text-base leading-relaxed text-crema/85 sm:text-lg"
            style={{ animationDelay: '0.4s' }}
          >
            {hero.subtitle}
          </p>
          <div
            className="v1-load mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: '0.55s' }}
          >
            <Pill href="#productos" variant="light">
              Ver catálogo
            </Pill>
            <Pill
              href="#contacto"
              variant="ghost"
              className="border-crema/40 text-crema hover:border-crema hover:bg-crema hover:text-monarca-azul"
            >
              Contacto
            </Pill>
          </div>
        </div>
      </div>
    </section>
  )
}
