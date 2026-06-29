import { useState } from 'react'
import Logo from '../Logo.jsx'
import Pill from './Pill.jsx'
import { nav } from '../../data/variante1.js'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-monarca-azul/10 bg-crema/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" aria-label="Trofeos El Monarca — inicio" className="shrink-0">
          <Logo variant="imagotype" className="h-9 w-[108px] text-monarca-azul" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {nav.map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-monarca-azul/75 transition-colors hover:text-monarca-azul"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <button
            type="button"
            aria-label="Buscar"
            className="text-monarca-azul/70 transition-colors hover:text-monarca-azul"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </button>
          <Pill href="#contacto" variant="solid" className="px-5 py-2.5">
            Contacto
          </Pill>
        </div>

        <button
          type="button"
          className="text-monarca-azul md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-monarca-azul/10 bg-crema px-5 py-3 md:hidden" aria-label="Principal móvil">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="block py-2.5 text-base font-medium text-monarca-azul"
                  onClick={() => setOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
