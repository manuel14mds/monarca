import { createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Variante1 from './pages/Variante1.jsx'
import Variante2 from './pages/Variante2.jsx'
import Variante3 from './pages/Variante3.jsx'

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/variante-1', element: <Variante1 /> },
  { path: '/variante-2', element: <Variante2 /> },
  { path: '/variante-3', element: <Variante3 /> },
])
