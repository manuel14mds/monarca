/**
 * Logo recoloreable de Trofeos El Monarca.
 *
 * Solo disponemos del logo en blanco (public/logos/). Este componente lo
 * recolorea por CSS sin pedir archivos nuevos:
 *
 *  - mode="mask" (por defecto): usa el PNG blanco como máscara y lo pinta con
 *    `color`. Da el color exacto sobre cualquier fondo. Por defecto toma
 *    `currentColor`, así basta con setear el color de texto vía Tailwind
 *    (p. ej. text-white, text-monarca-azul, text-monarca-naranja).
 *  - mode="filter": deja el PNG tal cual (blanco) o lo invierte a negro con
 *    `invert` para fondos claros. Útil si se quiere conservar el PNG como <img>.
 *
 * El tamaño se controla desde fuera con clases (p. ej. "h-10 w-40").
 */

const LOGO_SRC = {
  isotype: '/logos/white-isotype.png',
  logotype: '/logos/white-logotype.png',
  imagotype: '/logos/white-imagotype.png',
}

export default function Logo({
  variant = 'imagotype',
  mode = 'mask',
  color = 'currentColor',
  invert = false,
  className = '',
  title = 'Trofeos El Monarca',
}) {
  const src = LOGO_SRC[variant] ?? LOGO_SRC.imagotype

  if (mode === 'filter') {
    return (
      <img
        src={src}
        alt={title}
        className={className}
        style={invert ? { filter: 'invert(1)' } : undefined}
      />
    )
  }

  return (
    <span
      role="img"
      aria-label={title}
      className={className}
      style={{
        display: 'inline-block',
        backgroundColor: color,
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
    />
  )
}
