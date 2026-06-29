import { useState } from 'react'
import Logo from '../Logo.jsx'
import Pill from './Pill.jsx'
import { nav } from '../../data/variante2.js'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between rounded-full bg-white/85 px-4 py-2.5 shadow-sm ring-1 ring-black/5 backdrop-blur-md sm:px-6">
          <a href="#top" aria-label="Trofeos El Monarca — inicio">
            <Logo variant="imagotype" className="h-7 w-[84px] text-tinta" />
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
            {nav.map((i) => (
              <a
                key={i}
                href="#"
                className="text-sm text-tinta/70 transition-colors hover:text-tinta"
              >
                {i}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <Pill href="#contacto" variant="solid">
              Contacto
            </Pill>
          </div>

          <button
            type="button"
            className="text-tinta md:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <nav
            className="mt-2 rounded-3xl bg-white p-3 shadow-sm ring-1 ring-black/5 md:hidden"
            aria-label="Principal móvil"
          >
            <ul className="flex flex-col">
              {nav.map((i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="block rounded-2xl px-4 py-2.5 text-base text-tinta hover:bg-niebla"
                    onClick={() => setOpen(false)}
                  >
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
