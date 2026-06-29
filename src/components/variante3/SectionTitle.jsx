// Encabezado de banda: overline naranja + título centrado en Libre Franklin.
export default function SectionTitle({
  overline,
  title,
  light = false,
  center = false,
  className = '',
}) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      {overline && (
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-monarca-naranja">
          {overline}
        </p>
      )}
      <h2
        className={`mt-3 text-3xl font-medium leading-tight tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-monarca-azul'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}
