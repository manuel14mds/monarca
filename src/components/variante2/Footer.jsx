import Logo from '../Logo.jsx'
import { ubicaciones } from '../../data/variante2.js'

export default function Footer() {
  return (
    <footer id="contacto" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto max-w-6xl rounded-[1.75rem] bg-tinta px-6 py-14 text-white sm:px-12 sm:py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-xs">
            <Logo variant="imagotype" className="h-10 w-[120px] text-white" />
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Fabricación de trofeos, medallas y reconocimientos a precio de
              fábrica. Montevideo, Uruguay.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {ubicaciones.map((u) => (
              <div key={u.titulo}>
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/40">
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
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          Trofeos El Monarca S.R.L. — Todos los derechos reservados
        </div>
      </div>
    </footer>
  )
}
