import { mosaico } from '../../data/variante3.js'

// Mosaico full-bleed con duotono azul (grayscale + capa azul) para cohesión.
export default function Mosaico() {
  return (
    <section id="catalogo" className="grid grid-cols-2 lg:grid-cols-4">
      {mosaico.map((m) => (
        <div key={m.image} className="group relative aspect-square overflow-hidden lg:aspect-[3/4]">
          <img
            src={m.image}
            alt={m.alt}
            loading="lazy"
            className="h-full w-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-monarca-azul/45 mix-blend-multiply" />
          <div className="absolute inset-0 bg-monarca-azul/15" />
        </div>
      ))}
    </section>
  )
}
