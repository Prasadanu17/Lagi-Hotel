import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  CloudSun,
  AlertTriangle,
  Navigation,
  RefreshCw,
  ExternalLink,
  ShieldAlert,
  Wind,
  Droplets,
} from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import { fadeUp, staggerContainer } from '../animations/variants'

const SIKKIM_DISTRICTS_COORDS = [
  { name: 'Gangtok (East)', lat: 27.3314, lon: 88.6138, altitude: '1,650 m' },
  { name: 'Mangan (North)', lat: 27.5097, lon: 88.5322, altitude: '956 m' },
  { name: 'Geyzing (West)', lat: 27.2891, lon: 88.2557, altitude: '1,460 m' },
  { name: 'Namchi (South)', lat: 27.167, lon: 88.3639, altitude: '1,315 m' },
  { name: 'Pakyong', lat: 27.2392, lon: 88.5964, altitude: '1,120 m' },
  { name: 'Soreng', lat: 27.1714, lon: 88.1995, altitude: '1,450 m' },
]

const ROAD_CORRIDORS = [
  {
    route: 'NH-10 (Siliguri / Rangpo – Gangtok)',
    status: 'Monitor Live Advisories',
    note: 'Primary highway connecting Bagdogra/NJP to M.G. Marg, Gangtok. Check monsoon landslide bulletins before departure.',
  },
  {
    route: 'Gangtok – Tsomgo Lake – Nathula Pass',
    status: 'Permit & Weather Dependent',
    note: 'Subject to daily snow/fog clearance and Sikkim Police / BRO advisories.',
  },
  {
    route: 'North Sikkim (Mangan – Lachung – Lachen)',
    status: 'Permit & Road Check Required',
    note: 'High-altitude mountain corridor; confirm road clearance with our front desk prior to travel.',
  },
  {
    route: 'West Sikkim (Geyzing – Pelling – Rinchenpong)',
    status: 'Generally Open',
    note: 'Scenic hill roads; early morning starts recommended during winter and monsoon.',
  },
]

const OFFICIAL_SOURCES = [
  {
    name: 'India Meteorological Department (IMD) — Gangtok',
    description: 'Official district weather warnings, rainfall alerts, and mountain forecasts for Sikkim.',
    url: 'https://mausam.imd.gov.in/gangtok/',
  },
  {
    name: 'NDMA Sachet — Early Warning Portal',
    description: 'Government of India Common Alerting Protocol (CAP) live disaster and landslide alerts.',
    url: 'https://sachet.ndma.gov.in/',
  },
  {
    name: 'Sikkim State Disaster Management Authority (SSDMA)',
    description: 'Official Sikkim state disaster advisories, emergency helplines, and road bulletins.',
    url: 'https://ssdma.nic.in/',
  },
]

function weatherLabel(code) {
  if (code === 0) return 'Clear Sky'
  if (code <= 3) return 'Partly Cloudy'
  if (code <= 48) return 'Mountain Fog / Mist'
  if (code <= 67) return 'Rain Showers'
  if (code <= 77) return 'Snowfall'
  return 'Mountain Thunderstorms'
}

export default function LiveConditions() {
  const [weatherList, setWeatherList] = useState([])
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchLiveWeather = async () => {
    setLoading(true)
    try {
      const results = await Promise.all(
        SIKKIM_DISTRICTS_COORDS.map(async (dist) => {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${dist.lat}&longitude=${dist.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Asia%2FKolkata`
          const res = await fetch(url)
          const data = await res.json()
          return {
            ...dist,
            temp: Math.round(data?.current?.temperature_2m ?? 14),
            humidity: data?.current?.relative_humidity_2m ?? 68,
            wind: Math.round(data?.current?.wind_speed_10m ?? 8),
            condition: weatherLabel(data?.current?.weather_code ?? 1),
          }
        })
      )
      setWeatherList(results)
      setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
    } catch {
      setWeatherList(
        SIKKIM_DISTRICTS_COORDS.map((dist) => ({
          ...dist,
          temp: 14,
          humidity: 70,
          wind: 8,
          condition: 'Check IMD Portal',
        }))
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLiveWeather()
  }, [])

  return (
    <PageTransition>
      <Helmet>
        <title>Live Weather, Disaster &amp; Road Conditions — Hotel Golden Pagoda</title>
        <meta
          name="description"
          content="Live Sikkim weather forecasts, disaster alerts, and highway road conditions sourced with IMD and government-certified portals."
        />
      </Helmet>

      <section className="container-lux py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Sikkim Live Advisory"
            title="Weather, Disaster & Road Conditions"
            subtitle="Real-time meteorological readings across all 6 districts of Sikkim paired with official IMD & NDMA government portals."
          />
          <button
            type="button"
            onClick={fetchLiveWeather}
            disabled={loading}
            className="inline-flex items-center gap-2 self-start sm:self-end rounded-full border border-champagne/40 bg-champagne/10 px-5 py-2.5 text-xs uppercase tracking-wider text-champagne hover:bg-champagne hover:text-obsidian transition-colors disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>{loading ? 'Updating…' : `Refresh${lastUpdated ? ` (${lastUpdated})` : ''}`}</span>
          </button>
        </div>

        {/* Live District Weather Grid */}
        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {weatherList.map((item) => (
            <motion.div
              key={item.name}
              variants={fadeUp}
              className="rounded-3xl border border-ivory/10 bg-charcoal/75 p-6 hover:border-champagne/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-champagne">
                    Altitude {item.altitude}
                  </span>
                  <h3 className="font-display text-2xl text-ivory mt-0.5">{item.name}</h3>
                </div>
                <CloudSun size={24} className="text-champagne shrink-0" />
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-4xl text-champagne">{item.temp}°C</span>
                <span className="text-xs text-ivory/75">{item.condition}</span>
              </div>

              <div className="mt-4 pt-4 border-t border-ivory/10 flex items-center gap-5 text-xs text-ivory/65">
                <span className="inline-flex items-center gap-1.5">
                  <Droplets size={13} className="text-champagne" /> {item.humidity}% Humidity
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wind size={13} className="text-champagne" /> {item.wind} km/h
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Road & Highway Conditions */}
      <section className="container-lux py-12 sm:py-16 border-t border-ivory/10">
        <div className="mb-8">
          <SectionHeading
            eyebrow="Highway Advisories"
            title="Sikkim Road Conditions"
            subtitle="Key mountain corridors connecting Bagdogra/NJP, Gangtok, North Sikkim, and West Sikkim."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ROAD_CORRIDORS.map((road) => (
            <div
              key={road.route}
              className="rounded-2xl border border-ivory/10 bg-charcoal/70 p-6 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-display text-lg text-ivory">
                  <Navigation size={16} className="text-champagne" />
                  {road.route}
                </span>
                <span className="rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 text-[10px] uppercase tracking-wider text-champagne shrink-0">
                  {road.status}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-ivory/65">{road.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Official IMD & Government Disaster Portals */}
      <section className="container-lux py-12 sm:py-16 border-t border-ivory/10">
        <div className="rounded-3xl border border-champagne/30 bg-charcoal/80 p-6 sm:p-10">
          <div className="flex items-center gap-2.5 text-champagne text-xs uppercase tracking-[0.22em] mb-2">
            <ShieldAlert size={15} />
            <span>Government-Certified Sources</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl text-ivory mb-6">
            Official IMD &amp; Disaster Alert Portals
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFICIAL_SOURCES.map((src) => (
              <a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-ivory/10 bg-obsidian/65 p-5 hover:border-champagne/50 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-champagne mb-2">
                    <AlertTriangle size={15} />
                    <span className="text-xs font-semibold text-ivory group-hover:text-champagne transition-colors">
                      {src.name}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-ivory/65">{src.description}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-champagne">
                  <span>Open Official Portal</span>
                  <ExternalLink size={12} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
