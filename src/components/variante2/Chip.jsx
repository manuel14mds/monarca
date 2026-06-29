// Chip de categoría con paréntesis "( ... )" y flecha opcional ↗.
export default function Chip({ children, arrow = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/85 px-3 py-1 text-xs font-medium text-tinta backdrop-blur-sm ${className}`}
    >
      <span>
        <span className="text-tinta/40">( </span>
        {children}
        <span className="text-tinta/40"> )</span>
      </span>
      {arrow && (
        <svg
          viewBox="0 0 16 16"
          className="h-3 w-3 text-tinta/60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  )
}
