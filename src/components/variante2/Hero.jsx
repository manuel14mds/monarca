import Pill from './Pill.jsx'
import { hero } from '../../data/variante2.js'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden rounded-[1.75rem] bg-niebla ring-1 ring-black/5 sm:rounded-[2.25rem]"
    >
      <img
        src={hero.image}
        alt="Trofeo dorado fabricado por El Monarca"
        fetchPriority="high"
        className="h-[80svh] min-h-[460px] w-full object-cover"
      />
      {/* scrim para legibilidad del título a la izquierda */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/35 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <p
            className="v1-load max-w-[12rem] text-xs font-medium uppercase tracking-wider text-tinta/70"
            style={{ animationDelay: '0.1s' }}
          >
            {hero.kicker}
          </p>
          <div
            className="v1-load hidden w-48 rounded-2xl bg-white/90 p-2.5 shadow-lg ring-1 ring-black/5 backdrop-blur sm:block"
            style={{ animationDelay: '0.5s' }}
          >
            <div className="flex items-center gap-2.5">
              <img
                src={hero.featured.image}
                alt=""
                className="h-12 w-12 shrink-0 rounded-xl object-cover"
              />
              <div>
                <p className="text-[0.6rem] uppercase tracking-wider text-tinta/50">
                  {hero.featured.label}
                </p>
                <p className="text-sm font-medium leading-tight text-tinta">
                  {hero.featured.name}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1
              className="v1-load text-4xl font-semibold leading-[1.02] tracking-tight text-tinta sm:text-6xl"
              style={{ animationDelay: '0.2s' }}
            >
              {hero.title}
            </h1>
            <p
              className="v1-load mt-4 max-w-md text-sm text-tinta/70 sm:text-base"
              style={{ animationDelay: '0.35s' }}
            >
              {hero.subtitle}
            </p>
            <div
              className="v1-load mt-6 flex flex-wrap gap-2"
              style={{ animationDelay: '0.5s' }}
            >
              <Pill href="#productos" variant="solid">
                Ver catálogo
              </Pill>
              <Pill href="#contacto" variant="light">
                Contacto
              </Pill>
            </div>
          </div>

          <div
            className="v1-load hidden w-52 rounded-2xl bg-white/90 p-4 shadow-lg ring-1 ring-black/5 backdrop-blur lg:block"
            style={{ animationDelay: '0.6s' }}
          >
            <p className="text-sm italic leading-snug text-tinta">
              “{hero.quote.text}”
            </p>
            <p className="mt-2 text-xs uppercase tracking-wider text-tinta/50">
              {hero.quote.author}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
