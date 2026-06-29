import Reveal from '../variante1/Reveal.jsx'
import Chip from './Chip.jsx'
import { productos, servicios } from '../../data/variante2.js'

function Tile({ p }) {
  return (
    <a href="#" className="group block">
      <div className="relative overflow-hidden rounded-[1.4rem] bg-niebla ring-1 ring-black/5">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3 top-3">
          <Chip>{p.chip}</Chip>
        </span>
        <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-tinta ring-1 ring-black/5">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <h3 className="mt-3 text-sm font-medium text-tinta">{p.name}</h3>
    </a>
  )
}

export default function Productos() {
  return (
    <section id="productos" className="py-6 sm:py-10">
      <Reveal className="mb-8 flex items-end justify-between">
        <h2 className="text-2xl font-semibold tracking-tight text-tinta sm:text-3xl">
          Productos y servicios
        </h2>
        <span className="hidden sm:block">
          <Chip>catálogo</Chip>
        </span>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {productos.map((p, i) => (
          <Reveal key={p.name} delay={i * 80}>
            <Tile p={p} />
          </Reveal>
        ))}
      </div>

      <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4">
        {servicios.map((s, i) => (
          <Reveal key={s.name} delay={i * 80}>
            <a
              href="#"
              className="group flex h-full overflow-hidden rounded-[1.4rem] bg-white ring-1 ring-black/5"
            >
              <img
                src={s.image}
                alt={s.name}
                loading="lazy"
                className="h-32 w-28 shrink-0 object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-36 sm:w-44"
              />
              <div className="flex flex-col justify-center p-4 sm:p-6">
                <Chip className="self-start">{s.chip}</Chip>
                <h3 className="mt-2 text-base font-medium text-tinta sm:text-lg">
                  {s.name}
                </h3>
                <p className="mt-1 text-sm text-tinta/60">{s.desc}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
