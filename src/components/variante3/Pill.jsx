import { Link } from 'react-router-dom'

const VARIANTS = {
  solid: 'bg-monarca-azul text-white hover:bg-monarca-azul/90',
  light: 'bg-white text-monarca-azul hover:bg-crema',
  outlineLight:
    'border border-white/40 text-white hover:bg-white hover:text-monarca-azul',
  outlineDark:
    'border border-monarca-azul/30 text-monarca-azul hover:bg-monarca-azul hover:text-white',
}

// Botón/enlace institucional (pill en mayúsculas). `to` → Link; si no, <a>.
export default function Pill({
  to,
  href,
  variant = 'solid',
  className = '',
  children,
  ...rest
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-300 ${VARIANTS[variant]} ${className}`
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
