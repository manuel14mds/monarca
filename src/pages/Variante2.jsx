import { Link } from 'react-router-dom'
import Header from '../components/variante2/Header.jsx'
import Hero from '../components/variante2/Hero.jsx'
import Esencia from '../components/variante2/Esencia.jsx'
import Productos from '../components/variante2/Productos.jsx'
import Wordmark from '../components/variante2/Wordmark.jsx'
import Clientes from '../components/variante2/Clientes.jsx'
import Testimonios from '../components/variante2/Testimonios.jsx'
import Footer from '../components/variante2/Footer.jsx'

// Variante 2 — Minimalista de galería (Etapa 3).
export default function Variante2() {
  return (
    <div className="min-h-svh bg-niebla font-grotesk text-tinta">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-3 px-3 pt-3 pb-3 sm:gap-5 sm:px-5 sm:pt-5 sm:pb-5">
        <Hero />
        <Esencia />
        <Productos />
        <Wordmark />
        <Clientes />
        <Testimonios />
      </main>
      <Footer />

      {/* Acceso de vuelta al selector de variantes (herramienta de preview) */}
      <Link
        to="/"
        className="fixed bottom-4 left-4 z-[60] inline-flex items-center gap-1.5 rounded-full bg-tinta px-4 py-2 text-xs font-medium text-white shadow-lg transition-colors hover:bg-black"
      >
        ← Variantes
      </Link>
    </div>
  )
}
