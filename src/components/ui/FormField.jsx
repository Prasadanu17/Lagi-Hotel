export default function FormField({ label, error, children, className = '' }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-xs uppercase tracking-[0.2em] text-ivory/60">{label}</span>
      {children}
      {error && <span className="text-xs text-terracotta">{error}</span>}
    </label>
  )
}

export const inputClasses =
  'w-full rounded-lg border border-ivory/15 bg-ivory/5 px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 outline-none transition-colors duration-300 focus:border-champagne [color-scheme:dark]'
