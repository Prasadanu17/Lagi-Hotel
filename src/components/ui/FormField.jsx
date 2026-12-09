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
  'w-full rounded-lg border border-[#DDD0C2] bg-white px-4 py-3 text-sm text-[#332B28] placeholder:text-[#756B64] outline-none transition-colors duration-300 focus:border-[#800020]'
