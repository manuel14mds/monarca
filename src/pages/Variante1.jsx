import { Link } from 'react-router-dom'
import Header from '../components/variante1/Header.jsx'
import Hero from '../components/variante1/Hero.jsx'
import Intro from '../components/variante1/Intro.jsx'
import Productos from '../components/variante1/Productos.jsx'
import Destacado from '../components/variante1/Destacado.jsx'
import Clientes from '../components/variante1/Clientes.jsx'
import Testimonios from '../components/variante1/Testimonios.jsx'
import Footer from '../components/variante1/Footer.jsx'

// Variante 1 — Boutique editorial (Etapa 2).
export default function Variante1() {
  return (
    <div className="bg-crema font-sans text-monarca-azul">
      <Header />
      <main>
        <Hero />
        <Intro />
        <Productos />
        <Destacado />
        <Clientes />
        <Testimonios />
      </main>
      <Footer />

      {/* Acceso de vuelta al selector de variantes (herramienta de preview) */}
      <Link
        to="/"
        className="fixed bottom-4 left-4 z-[60] inline-flex items-center gap-1.5 rounded-full bg-monarca-azul/90 px-4 py-2 text-xs font-semibold text-crema shadow-lg backdrop-blur transition-colors hover:bg-monarca-azul"
      >
        ← Variantes
      </Link>
    </div>
  )
}
