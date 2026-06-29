import { Link } from 'react-router-dom'

const VARIANTS = {
  solid: 'bg-tinta text-white hover:bg-black',
  outline: 'border border-tinta/25 text-tinta hover:border-tinta',
  light: 'bg-white text-tinta border border-black/10 hover:border-black/30',
}

// Botón/enlace tipo pill minimalista. `to` → react-router Link; si no, <a>.
export default function Pill({
  to,
  href,
  variant = 'solid',
  className = '',
  children,
  ...rest
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-tight transition-colors duration-300 ${VARIANTS[variant]} ${className}`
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
