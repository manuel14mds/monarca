import Reveal from '../variante1/Reveal.jsx'
import Pill from './Pill.jsx'
import Chip from './Chip.jsx'
import { mission } from '../../data/variante2.js'

export default function Esencia() {
  return (
    <section className="rounded-[1.75rem] bg-white px-6 py-14 ring-1 ring-black/5 sm:px-12 sm:py-20">
      <div className="grid gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <Chip>{mission.label}</Chip>
        </Reveal>
        <Reveal delay={100} className="md:col-span-8">
          <p className="text-xl leading-relaxed text-tinta sm:text-2xl">
            {mission.body}
          </p>
          <div className="mt-8">
            <Pill href="#" variant="outline">
              {mission.cta}
            </Pill>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
