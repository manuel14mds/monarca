import { Link } from 'react-router-dom'
import Header from '../components/variante3/Header.jsx'
import Hero from '../components/variante3/Hero.jsx'
import Declaracion from '../components/variante3/Declaracion.jsx'
import Reconocimientos from '../components/variante3/Reconocimientos.jsx'
import Mosaico from '../components/variante3/Mosaico.jsx'
import Servicios from '../components/variante3/Servicios.jsx'
import Nosotros from '../components/variante3/Nosotros.jsx'
import Cita from '../components/variante3/Cita.jsx'
import Novedades from '../components/variante3/Novedades.jsx'
import CierreCTA from '../components/variante3/CierreCTA.jsx'
import Footer from '../components/variante3/Footer.jsx'

// Variante 3 — Institucional editorial (Etapa 4).
export default function Variante3() {
  return (
    <div className="font-franklin text-monarca-azul">
      <Header />
      <main>
        <Hero />
        <Declaracion />
        <Reconocimientos />
        <Mosaico />
        <Servicios />
        <Nosotros />
        <Cita />
        <Novedades />
        <CierreCTA />
      </main>
      <Footer />

      {/* Acceso de vuelta al selector de variantes (herramienta de preview) */}
      <Link
        to="/"
        className="fixed bottom-4 left-4 z-[60] inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-monarca-azul shadow-lg ring-1 ring-monarca-azul/15 transition-colors hover:bg-crema"
      >
        ← Variantes
      </Link>
    </div>
  )
}
