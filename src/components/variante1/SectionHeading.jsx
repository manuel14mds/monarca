// Encabezado de sección: overline en naranja + título serif.
export default function SectionHeading({
  overline,
  title,
  center = false,
  light = false,
  className = '',
}) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      {overline && (
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-monarca-naranja">
          {overline}
        </p>
      )}
      <h2
        className={`v1-display mt-3 text-3xl leading-[1.06] sm:text-4xl ${
          light ? 'text-crema' : 'text-monarca-azul'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}
