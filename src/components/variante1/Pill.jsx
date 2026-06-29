import { Link } from 'react-router-dom'

const VARIANTS = {
  solid: 'bg-monarca-azul text-crema hover:bg-monarca-azul/90',
  ghost:
    'border border-monarca-azul/30 text-monarca-azul hover:border-monarca-azul hover:bg-monarca-azul hover:text-crema',
  light: 'bg-white text-monarca-azul shadow-sm hover:bg-crema',
  accent: 'bg-monarca-naranja text-monarca-azul hover:brightness-105',
}

// Botón/enlace tipo pill. `to` → react-router Link; si no, <a>.
export default function Pill({
  to,
  href,
  variant = 'solid',
  className = '',
  children,
  ...rest
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ${VARIANTS[variant]} ${className}`
  if (to)
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  return (
    <a href={href ?? '#'} className={cls} {...rest}>
      {children}
    </a>
  )
}
