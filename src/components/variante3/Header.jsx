import { useState } from 'react'
import Logo from '../Logo.jsx'
import Pill from './Pill.jsx'
import { nav } from '../../data/variante3.js'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-monarca-azul/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" aria-label="Trofeos El Monarca — inicio">
          <Logo variant="imagotype" className="h-8 w-24 text-white" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {nav.map((i) => (
            <a
              key={i}
              href="#"
              className="text-sm text-white/80 transition-colors hover:text-white"
            >
              {i}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Pill href="#contacto" variant="outlineLight" className="px-5 py-2.5">
            Contacto
          </Pill>
        </div>

        <button
          type="button"
          className="text-white md:hidden"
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
        <nav className="border-t border-white/10 px-5 pb-4 md:hidden" aria-label="Principal móvil">
          <ul className="flex flex-col">
            {nav.map((i) => (
              <li key={i}>
                <a
                  href="#"
                  className="block py-2.5 text-base text-white/90"
                  onClick={() => setOpen(false)}
                >
                  {i}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
