import Logo from '../Logo.jsx'
import { ubicaciones } from '../../data/variante1.js'

export default function Footer() {
  return (
    <footer id="contacto" className="bg-monarca-azul px-5 py-16 text-crema sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-xs">
            <Logo variant="imagotype" className="h-12 w-[144px] text-crema" />
            <p className="mt-5 text-sm leading-relaxed text-crema/70">
              Fabricación de trofeos, medallas y reconocimientos a precio de
              fábrica. Montevideo, Uruguay.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {ubicaciones.map((u) => (
              <div key={u.titulo}>
                <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-monarca-naranja">
                  {u.titulo}
                </h3>
                <div className="mt-4 h-px w-10 bg-crema/20" />
                <p className="v1-display mt-4 text-lg">{u.direccion}</p>
                <ul className="mt-3 space-y-1 text-sm text-crema/80">
                  {u.telefonos.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <ul className="mt-3 space-y-1 text-sm text-crema/65">
                  {u.horarios.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-crema/15 pt-6 text-center text-xs text-crema/50">
          Trofeos El Monarca S.R.L. — Todos los derechos reservados
        </div>
      </div>
    </footer>
  )
}
