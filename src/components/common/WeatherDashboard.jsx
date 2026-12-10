import { CloudSun, Wind, Compass, Calendar } from 'lucide-react'

export default function WeatherDashboard() {
  return (
    <div className="rounded-3xl border border-ivory/10 bg-charcoal/60 p-6 sm:p-8 backdrop-blur-md">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Current Weather Box */}
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-champagne/10 text-champagne border border-champagne/20 shrink-0">
            <CloudSun size={36} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest text-champagne font-medium">Gangtok Climate</span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] text-emerald-800 border border-emerald-600/20">M.G. Marg</span>
            </div>
            <h3 className="font-display text-3xl text-ivory">15°C <span className="text-sm font-sans text-ivory/50">/ 59°F</span></h3>
            <p className="text-xs text-ivory/60">Crisp Himalayan Mountain Air · Typical Seasonal Range</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-ivory/10 pt-4 lg:border-t-0 lg:pt-0">
          <div className="flex flex-col gap-1 rounded-xl bg-obsidian/40 p-3 border border-ivory/5">
            <span className="inline-flex items-center gap-1 text-[11px] text-champagne uppercase tracking-wider">
              <Calendar size={12} /> Best Season
            </span>
            <span className="text-xs font-medium text-ivory">Mar – Jun &amp; Oct – Dec</span>
          </div>

          <div className="flex flex-col gap-1 rounded-xl bg-obsidian/40 p-3 border border-ivory/5">
            <span className="inline-flex items-center gap-1 text-[11px] text-champagne uppercase tracking-wider">
              <Wind size={12} /> Elevation
            </span>
            <span className="text-xs font-medium text-ivory">1,650 m · Gangtok</span>
          </div>

          <div className="flex flex-col gap-1 rounded-xl bg-obsidian/40 p-3 border border-ivory/5 col-span-2 sm:col-span-1">
            <span className="inline-flex items-center gap-1 text-[11px] text-champagne uppercase tracking-wider">
              <Compass size={12} /> Travel Tip
            </span>
            <span className="text-xs font-medium text-ivory">Pack Light Layers</span>
          </div>
        </div>
      </div>
    </div>
  )
}
