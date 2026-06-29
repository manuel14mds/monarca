import Logo from '../Logo.jsx'
import { footerCols, ubicaciones } from '../../data/variante3.js'

export default function Footer() {
  return (
    <footer id="contacto" className="bg-monarca-azul px-5 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo variant="imagotype" className="h-10 w-[120px] text-white" />
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Fabricación de trofeos, medallas y reconocimientos a precio de
              fábrica. Montevideo, Uruguay.
            </p>
          </div>

          {footerCols.map((col) => (
            <div key={col.titulo}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-monarca-naranja">
                {col.titulo}
              </h3>
              <ul className="mt-4 space-y-2">
                {col.items.map((it) => (
                  <li key={it}>
                    <a href="#" className="text-sm text-white/70 transition-colors hover:text-white">
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-2">
          {ubicaciones.map((u) => (
            <div key={u.titulo}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                {u.titulo}
              </h3>
              <p className="mt-3 text-lg font-medium">{u.direccion}</p>
              <ul className="mt-2 space-y-0.5 text-sm text-white/70">
                {u.telefonos.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <ul className="mt-2 space-y-0.5 text-sm text-white/50">
                {u.horarios.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 text-xs text-white/40">
          Trofeos El Monarca S.R.L. — Todos los derechos reservados
        </div>
      </div>
    </footer>
  )
}
