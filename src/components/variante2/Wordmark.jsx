import Reveal from '../variante1/Reveal.jsx'
import Pill from './Pill.jsx'
import Chip from './Chip.jsx'
import { wordmark } from '../../data/variante2.js'

export default function Wordmark() {
  return (
    <section className="overflow-hidden rounded-[1.75rem] bg-white px-5 py-12 ring-1 ring-black/5 sm:px-10 sm:py-16">
      <Reveal>
        <div className="flex items-center justify-center gap-2">
          {wordmark.chips.map((c) => (
            <Chip key={c}>{c}</Chip>
          ))}
        </div>

        <h2 className="mt-8 text-center text-[clamp(3rem,17vw,11rem)] font-black leading-[0.82] tracking-tighter text-tinta">
          El Monarca<span className="text-monarca-naranja">.</span>
        </h2>

        <div className="mx-auto -mt-2 w-40 overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/10 sm:w-52">
          <img
            src={wordmark.image}
            alt="Trofeo a medida de El Monarca"
            loading="lazy"
            className="aspect-square w-full object-cover"
          />
        </div>

        <div className="mx-auto mt-8 max-w-md text-center">
          <Chip>para clubes</Chip>
          <p className="mt-3 text-sm leading-relaxed text-tinta/70">
            {wordmark.note}
          </p>
          <div className="mt-5 flex justify-center">
            <Pill href="#contacto" variant="solid">
              {wordmark.cta}
            </Pill>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
