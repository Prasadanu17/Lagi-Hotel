import { Sun, CloudSun, Wind, Compass, Calendar, Sparkles } from 'lucide-react'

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
              <span className="text-xs uppercase tracking-widest text-champagne font-medium">Coastal Climate</span>
              <span className="rounded-full bg-emerald-950/60 px-2 py-0.5 text-[10px] text-emerald-400 border border-emerald-500/20">Live</span>
            </div>
            <h3 className="font-display text-3xl text-ivory">28°C <span className="text-sm font-sans text-ivory/50">/ 82°F</span></h3>
            <p className="text-xs text-ivory/60">Sunny & Gentle Sea Breeze • Humidity 62%</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-ivory/10 pt-4 lg:border-t-0 lg:pt-0">
          <div className="flex flex-col gap-1 rounded-xl bg-obsidian/40 p-3 border border-ivory/5">
            <span className="inline-flex items-center gap-1 text-[11px] text-champagne uppercase tracking-wider">
              <Calendar size={12} /> Best Season
            </span>
            <span className="text-xs font-medium text-ivory">October – April</span>
          </div>

          <div className="flex flex-col gap-1 rounded-xl bg-obsidian/40 p-3 border border-ivory/5">
            <span className="inline-flex items-center gap-1 text-[11px] text-champagne uppercase tracking-wider">
              <Wind size={12} /> Water Temp
            </span>
            <span className="text-xs font-medium text-ivory">26°C Ideal for Swim</span>
          </div>

          <div className="flex flex-col gap-1 rounded-xl bg-obsidian/40 p-3 border border-ivory/5 col-span-2 sm:col-span-1">
            <span className="inline-flex items-center gap-1 text-[11px] text-champagne uppercase tracking-wider">
              <Compass size={12} /> Travel Tip
            </span>
            <span className="text-xs font-medium text-ivory">Sunset at 6:45 PM</span>
          </div>
        </div>
      </div>
    </div>
  )
}
