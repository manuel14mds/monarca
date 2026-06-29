import { hero } from '../../data/variante3.js'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-monarca-azul">
      <img
        src={hero.image}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-monarca-azul/80" />

      <div className="relative mx-auto flex min-h-[80svh] max-w-4xl flex-col items-center justify-center px-5 py-24 text-center text-white">
        <p
          className="v1-load text-xs font-semibold uppercase tracking-[0.28em] text-white/70"
          style={{ animationDelay: '0.1s' }}
        >
          {hero.kicker}
        </p>
        <h1
          className="v1-load mt-6 max-w-3xl text-4xl font-medium leading-[1.12] tracking-tight sm:text-6xl"
          style={{ animationDelay: '0.25s' }}
        >
          {hero.title}
        </h1>
        <a
          href="#catalogo"
          className="v1-load mt-10 inline-flex items-center gap-2 text-sm font-medium text-monarca-naranja"
          style={{ animationDelay: '0.4s' }}
        >
          {hero.cta}
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  )
}
