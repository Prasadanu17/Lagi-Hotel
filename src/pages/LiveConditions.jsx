import { useState, useEffect, useCallback } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  Sun,
  CloudSun,
  CloudFog,
  CloudRain,
  Snowflake,
  CloudLightning,
  AlertTriangle,
  Navigation,
  RefreshCw,
  ExternalLink,
  ShieldAlert,
  Wind,
  Droplets,
  PhoneCall,
  FileWarning,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import { fadeUp, staggerContainer, VIEWPORT_REPLAY } from '../animations/variants'

const SIKKIM_DISTRICTS = [
  { id: 'gangtok', name: 'Gangtok', region: 'East Sikkim', lat: 27.3314, lon: 88.6138, altitude: '1,650 m' },
  { id: 'pakyong', name: 'Pakyong', region: 'East / Pakyong', lat: 27.2392, lon: 88.5964, altitude: '1,120 m' },
  { id: 'mangan', name: 'Mangan', region: 'North Sikkim', lat: 27.5097, lon: 88.5322, altitude: '956 m' },
  { id: 'namchi', name: 'Namchi', region: 'South Sikkim', lat: 27.167, lon: 88.3639, altitude: '1,315 m' },
  { id: 'gyalshing', name: 'Gyalshing', region: 'West Sikkim', lat: 27.2891, lon: 88.2557, altitude: '1,460 m' },
  { id: 'soreng', name: 'Soreng', region: 'West / Soreng', lat: 27.1714, lon: 88.1995, altitude: '1,450 m' },
]

const ROAD_CORRIDORS = [
  {
    route: 'NH-10 (Siliguri / Rangpo – Gangtok)',
    status: 'Live road status unavailable — verify official advisory',
    authority: 'Sikkim Police, NHIDCL & Roads & Bridges Dept.',
    portalUrl: 'https://police.sikkim.gov.in/',
    note: 'Primary highway connecting Bagdogra/NJP to M.G. Marg, Gangtok. Confirm monsoon landslide clearance and single-lane traffic advisories before departure.',
  },
  {
    route: 'Gangtok – Tsomgo Lake – Nathula Pass',
    status: 'Live road status unavailable — verify official advisory',
    authority: 'Sikkim Police & Tourism Dept. (Permit Required)',
    portalUrl: 'https://sikkimtourism.gov.in/',
    note: 'Requires valid Protected Area Permit (PAP) and daily snow/fog clearance from Sikkim Police Checkpost.',
  },
  {
    route: 'North Sikkim (Mangan – Lachung – Lachen)',
    status: 'Live road status unavailable — verify official advisory',
    authority: 'District Administration Mangan, BRO & Roads & Bridges',
    portalUrl: 'https://ssdma.nic.in/',
    note: 'High-altitude mountain corridor subject to sudden weather shifts and bridge/landslide repairs. Verify status with Mangan DEOC (1077) or hotel desk.',
  },
  {
    route: 'West & South Corridors (Gyalshing – Soreng – Namchi)',
    status: 'Live road status unavailable — verify official advisory',
    authority: 'Sikkim Police Traffic Control & Roads & Bridges',
    portalUrl: 'https://police.sikkim.gov.in/',
    note: 'Hill highways across West and South Sikkim; start early to avoid afternoon valley mist and check local rainfall warnings.',
  },
]

const OFFICIAL_PORTALS = [
  {
    name: 'India Meteorological Department (IMD) — Gangtok',
    category: 'Severe Weather Warnings',
    availability: 'Official Portal (Direct Link Required)',
    description: 'Authoritative district-level colour-coded weather warnings (Yellow/Orange/Red), rainfall alerts, and mountain forecasts for Sikkim.',
    url: 'https://mausam.imd.gov.in/gangtok/',
  },
  {
    name: 'NDMA Sachet — Common Alerting Protocol',
    category: 'Disaster & Landslide Alerts',
    availability: 'Official Portal (Direct Link Required)',
    description: 'Government of India early warning portal for landslides, flash floods, earthquakes, and severe weather bulletins.',
    url: 'https://sachet.ndma.gov.in/',
  },
  {
    name: 'Sikkim State Disaster Management Authority (SSDMA)',
    category: 'State Disaster Bulletins',
    availability: 'Official Portal (Direct Link Required)',
    description: 'State disaster advisories, emergency operations updates, and district-wise preparedness bulletins.',
    url: 'https://ssdma.nic.in/',
  },
  {
    name: 'Sikkim Police — Traffic & Road Advisories',
    category: 'Road Closures & Restrictions',
    availability: 'Official Portal (Direct Link Required)',
    description: 'Official law enforcement portal for highway movement updates, restricted border pass status, and traffic advisories.',
    url: 'https://police.sikkim.gov.in/',
  },
  {
    name: 'NHIDCL — National Highway Infrastructure',
    category: 'Highway Works & Advisories',
    availability: 'Official Portal (No Public JSON/RSS API)',
    description: 'National Highways & Infrastructure Development Corporation portal covering NH-10 and NH-717A Sikkim works.',
    url: 'https://www.nhidcl.com/',
  },
  {
    name: 'Sikkim Tourism — Permits & Travel Rules',
    category: 'Travel Restrictions & Permits',
    availability: 'Official Portal (Direct Link Required)',
    description: 'Official Government of Sikkim guidance for Inner Line Permits (ILP), Protected Area Permits (PAP), and tourist regulations.',
    url: 'https://sikkimtourism.gov.in/',
  },
]

const EMERGENCY_CONTACTS = [
  { number: '112', label: 'National Emergency (ERSS)', detail: 'All-in-one Police, Fire & Medical emergency helpline' },
  { number: '100', label: 'Sikkim Police Control', detail: 'Highway traffic assistance and urgent security support' },
  { number: '1070', label: 'State Emergency (SSDMA)', detail: '24/7 State Emergency Operations Centre (SEOC) Sikkim' },
  { number: '1077', label: 'District Emergency (DEOC)', detail: 'District Disaster Control Room across all 6 districts' },
  { number: '108', label: 'Medical / Ambulance', detail: 'Emergency medical transport across Sikkim' },
]

const SAFETY_ADVISORIES = [
  'Check IMD Gangtok colour-coded warnings before scheduling high-altitude excursions to Tsomgo Lake, Nathula Pass, or North Sikkim.',
  'Never assume a mountain highway is open solely from clear skies in Gangtok; verify NH-10 and Mangan corridor status with Sikkim Police or our front desk.',
  'Carry original Government Photo ID (Passport, Voter ID, or Driving License) for permit checkpoints; Aadhaar alone is not accepted for restricted border passes.',
  'Begin inter-district hill travel between 6:30 AM and 8:00 AM for better visibility and lower afternoon fog/rainfall exposure.',
]

function weatherInfo(code) {
  if (code === 0) return { label: 'Clear Sky', Icon: Sun }
  if (code <= 3) return { label: 'Partly Cloudy', Icon: CloudSun }
  if (code <= 48) return { label: 'Mountain Fog / Mist', Icon: CloudFog }
  if (code <= 67) return { label: 'Rain Showers', Icon: CloudRain }
  if (code <= 77) return { label: 'Snowfall', Icon: Snowflake }
  return { label: 'Mountain Thunderstorms', Icon: CloudLightning }
}

function formatDayLabel(dateStr) {
  const date = new Date(`${dateStr}T00:00:00`)
  return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

export default function LiveConditions() {
  const [selectedDistrict, setSelectedDistrict] = useState('all')
  const [weatherList, setWeatherList] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [lastUpdatedIso, setLastUpdatedIso] = useState(null)
  const [isStale, setIsStale] = useState(false)

  const fetchLiveWeather = useCallback(async () => {
    setLoading(true)
    setErrorMsg('')
    try {
      const results = await Promise.all(
        SIKKIM_DISTRICTS.map(async (dist) => {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${dist.lat}&longitude=${dist.lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=3&timezone=Asia%2FKolkata`
          const res = await fetch(url)
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          const data = await res.json()
          if (!data?.current) throw new Error('Missing current meteorological payload')

          const daily = data.daily || {}
          const forecast = (daily.time || []).map((day, idx) => ({
            date: day,
            maxTemp: Math.round(daily.temperature_2m_max?.[idx] ?? 0),
            minTemp: Math.round(daily.temperature_2m_min?.[idx] ?? 0),
            precipProb: daily.precipitation_probability_max?.[idx] ?? null,
            code: daily.weather_code?.[idx] ?? 1,
          }))

          return {
            ...dist,
            temp: Math.round(data.current.temperature_2m),
            humidity: data.current.relative_humidity_2m,
            precipitation: data.current.precipitation ?? 0,
            wind: Math.round(data.current.wind_speed_10m),
            observedAt: data.current.time || null,
            code: data.current.weather_code,
            forecast,
          }
        })
      )
      setWeatherList(results)
      setLastUpdatedIso(new Date())
      setIsStale(false)
    } catch {
      setWeatherList([])
      setErrorMsg(
        'Live meteorological feed is temporarily unreachable. Please verify current conditions directly on IMD Gangtok or NDMA Sachet below.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchLiveWeather()
  }, [fetchLiveWeather])

  useEffect(() => {
    if (!lastUpdatedIso) return
    const timer = setInterval(() => {
      if (Date.now() - lastUpdatedIso.getTime() > 30 * 60 * 1000) {
        setIsStale(true)
      }
    }, 60000)
    return () => clearInterval(timer)
  }, [lastUpdatedIso])

  const displayedWeather =
    selectedDistrict === 'all'
      ? weatherList
      : weatherList.filter((d) => d.id === selectedDistrict)

  const formattedUpdated = lastUpdatedIso
    ? lastUpdatedIso.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null

  return (
    <PageTransition>
      <Helmet>
        <title>Live Travel Updates — Weather, Disaster &amp; Road Advisories | Hotel Golden Pagoda</title>
        <meta
          name="description"
          content="Live Sikkim weather across all 6 districts, 3-day forecasts, official IMD/NDMA/SSDMA disaster portals, road advisories, and emergency contacts."
        />
      </Helmet>

      {/* 1. Data Status & Meteorological Controls */}
      <section className="container-lux py-10 sm:py-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Sikkim Travel Dashboard"
            title="Live Weather & Travel Updates"
            subtitle="Live meteorological readings across all six districts of Sikkim paired with official IMD, NDMA, SSDMA, and Sikkim Police advisory portals."
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={fetchLiveWeather}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-[#800020] px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-white hover:bg-[#5C1025] transition-colors disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              <span>{loading ? 'Refreshing…' : 'Refresh Live Data'}</span>
            </button>
          </div>
        </div>

        {/* Source Attribution & Availability Banner */}
        <div className="mb-8 rounded-2xl border border-[#DDD0C2] bg-[#F5EBDD]/70 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-ivory">
            {errorMsg ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-900/15 border border-red-800/30 px-3 py-1 font-semibold text-red-900">
                <XCircle size={13} /> Weather Feed Unavailable
              </span>
            ) : loading ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-champagne/15 border border-champagne/30 px-3 py-1 font-semibold text-champagne">
                <RefreshCw size={12} className="animate-spin" /> Fetching Live Feed…
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900/15 border border-emerald-800/30 px-3 py-1 font-semibold text-emerald-900">
                <CheckCircle2 size={13} /> Live Weather Feed Active
              </span>
            )}

            {isStale && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-900/15 border border-amber-800/30 px-3 py-1 font-semibold text-amber-900">
                <Clock size={13} /> Data older than 30 mins — refresh recommended
              </span>
            )}

            <span className="text-ivory/80">
              Supplementary Feed:{' '}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-champagne underline hover:text-[#5C1025]"
              >
                Open-Meteo (WMO Model — Non-Commercial Preview; IMD API pending IP whitelist)
              </a>
            </span>
          </div>

          <div className="text-xs text-ivory/75 flex items-center gap-1.5 shrink-0">
            <Clock size={13} className="text-champagne" />
            <span>{formattedUpdated ? `Last updated: ${formattedUpdated} IST` : 'Awaiting sync…'}</span>
          </div>
        </div>

        {/* District Selector Controls */}
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter by Sikkim district">
          <button
            type="button"
            onClick={() => setSelectedDistrict('all')}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
              selectedDistrict === 'all'
                ? 'bg-[#800020] text-white font-semibold'
                : 'border border-[#DDD0C2] bg-charcoal text-ivory/80 hover:border-champagne hover:text-champagne'
            }`}
          >
            All 6 Districts
          </button>
          {SIKKIM_DISTRICTS.map((dist) => (
            <button
              key={dist.id}
              type="button"
              onClick={() => setSelectedDistrict(dist.id)}
              className={`rounded-full px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                selectedDistrict === dist.id
                  ? 'bg-[#800020] text-white font-semibold'
                  : 'border border-[#DDD0C2] bg-charcoal text-ivory/80 hover:border-champagne hover:text-champagne'
              }`}
            >
              {dist.name}
            </button>
          ))}
        </div>

        {/* Error / Loading / Weather Grid */}
        {loading && weatherList.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SIKKIM_DISTRICTS.map((d) => (
              <div
                key={d.id}
                className="h-56 animate-pulse rounded-3xl border border-ivory/10 bg-charcoal/70 p-6"
              />
            ))}
          </div>
        ) : errorMsg ? (
          <div className="rounded-3xl border border-red-800/30 bg-red-900/5 p-8 text-center">
            <AlertTriangle size={28} className="mx-auto text-[#800020] mb-3" />
            <h3 className="font-display text-2xl text-ivory mb-2">Live Meteorological Data Unavailable</h3>
            <p className="text-xs sm:text-sm text-ivory/75 max-w-xl mx-auto mb-5">{errorMsg}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={fetchLiveWeather}
                className="rounded-full bg-[#800020] px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-white hover:bg-[#5C1025] transition-colors"
              >
                Retry Connection
              </button>
              <a
                href="https://mausam.imd.gov.in/gangtok/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#800020] px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-[#800020] hover:bg-[#800020] hover:text-white transition-colors"
              >
                Open IMD Gangtok <ExternalLink size={13} />
              </a>
            </div>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayedWeather.map((item) => {
              const { label, Icon } = weatherInfo(item.code)
              return (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className="rounded-3xl border border-[#DDD0C2] bg-charcoal/80 p-6 shadow-sm hover:border-champagne/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-champagne font-semibold">
                          {item.region} · {item.altitude}
                        </span>
                        <h3 className="font-display text-2xl text-ivory mt-0.5">{item.name}</h3>
                      </div>
                      <Icon size={26} className="text-champagne shrink-0" />
                    </div>

                    <div className="mt-4 flex items-baseline gap-3">
                      <span className="font-display text-4xl text-champagne">{item.temp}°C</span>
                      <span className="text-xs font-medium text-ivory/80">{label}</span>
                    </div>

                    <div className="mt-4 pt-3 border-t border-ivory/10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ivory/70">
                      <span className="inline-flex items-center gap-1.5">
                        <Droplets size={13} className="text-champagne" /> {item.humidity}% Humidity
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CloudRain size={13} className="text-champagne" /> {item.precipitation} mm Rain
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Wind size={13} className="text-champagne" /> {item.wind} km/h
                      </span>
                    </div>
                    {item.observedAt && (
                      <p className="mt-2 text-[10px] text-ivory/55">
                        Observed (IST): {item.observedAt.replace('T', ' ')} · Live Data
                      </p>
                    )}
                  </div>

                  {/* 3-Day Forecast */}
                  {item.forecast?.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-ivory/10">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/60 mb-2.5">
                        3-Day Outlook
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {item.forecast.map((day) => {
                          const DayIcon = weatherInfo(day.code).Icon
                          return (
                            <div
                              key={day.date}
                              className="rounded-xl border border-ivory/10 bg-obsidian/50 p-2 text-center"
                            >
                              <p className="text-[10px] text-ivory/70">{formatDayLabel(day.date)}</p>
                              <DayIcon size={14} className="mx-auto my-1 text-champagne" />
                              <p className="text-[11px] font-semibold text-ivory">
                                {day.maxTemp}° / {day.minTemp}°
                              </p>
                              {day.precipProb !== null && (
                                <p className="text-[9px] text-ivory/60">{day.precipProb}% rain</p>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </section>

      {/* 2. Official Severe Weather, Disaster & Road Portals */}
      <section className="container-lux py-12 sm:py-16 border-t border-ivory/10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          className="rounded-3xl border border-champagne/30 bg-charcoal/85 p-6 sm:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-champagne text-xs uppercase tracking-[0.22em] mb-2">
                <ShieldAlert size={15} />
                <span>Verified Government Sources</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-ivory">
                Severe Weather, Disaster &amp; Official Portals
              </h2>
            </div>
            <span className="self-start rounded-full border border-amber-800/30 bg-amber-900/10 px-4 py-1.5 text-[11px] font-medium text-amber-950">
              Live Alerts Unavailable Automatically — Verify Official Portals
            </span>
          </div>

          <div className="mb-6 rounded-2xl border border-[#DDD0C2] bg-obsidian/50 p-4 text-xs text-ivory/80 leading-relaxed">
            <strong className="text-champagne">Data Availability Status:</strong> Automated browser requests to{' '}
            <strong>IMD API</strong> (<code className="text-[11px]">api.imd.gov.in</code> — requires static server IP whitelist &amp; JWT key) and{' '}
            <strong>NDMA Sachet</strong> (<code className="text-[11px]">HTTP 403</code>) are restricted without an authorized backend. Rather than displaying fabricated alerts, use the verified government portals below to check active Yellow/Orange/Red warnings and CAP disaster bulletins directly.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {OFFICIAL_PORTALS.map((src) => (
              <a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-[#DDD0C2] bg-obsidian/70 p-5 hover:border-champagne transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="inline-block rounded-full bg-champagne/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-champagne font-semibold mb-2">
                    {src.category}
                  </span>
                  <div className="flex items-start gap-2 text-champagne mb-2">
                    <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-ivory group-hover:text-champagne transition-colors">
                      {src.name}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-ivory/70">{src.description}</p>
                </div>
                <div className="pt-3 border-t border-ivory/10 flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-ivory/60">{src.availability}</span>
                  <span className="inline-flex items-center gap-1 uppercase tracking-wider font-semibold text-champagne shrink-0">
                    Open <ExternalLink size={12} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. Road Closures, Conditions & Travel Restrictions */}
      <section className="container-lux py-12 sm:py-16 border-t border-ivory/10">
        <div className="mb-8">
          <SectionHeading
            eyebrow="Highway & Permit Advisories"
            title="Road Conditions & Travel Restrictions"
            subtitle="Status of key Sikkim corridors. Absence of an automated alert does not indicate a road is open — always verify with Sikkim Police or our front desk before departure."
          />
        </div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {ROAD_CORRIDORS.map((road) => (
            <motion.div
              key={road.route}
              variants={fadeUp}
              className="rounded-2xl border border-[#DDD0C2] bg-charcoal/80 p-6 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-2 font-display text-lg text-ivory">
                    <Navigation size={16} className="text-champagne shrink-0" />
                    {road.route}
                  </span>
                  <span className="rounded-full border border-champagne/35 bg-champagne/10 px-3 py-1 text-[10px] uppercase tracking-wider font-semibold text-champagne">
                    {road.status}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ivory/70">{road.note}</p>
              </div>
              <div className="text-[11px] text-ivory/55 pt-2 border-t border-ivory/10 flex items-center justify-between gap-2">
                <span>Authority: {road.authority}</span>
                <a
                  href={road.portalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-champagne hover:underline shrink-0"
                >
                  Verify <ExternalLink size={11} />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. Emergency Contacts & Travel Safety Advisories */}
      <section className="container-lux py-12 sm:py-16 border-t border-ivory/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            className="lg:col-span-6 rounded-3xl border border-[#DDD0C2] bg-charcoal/80 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2 text-champagne text-xs uppercase tracking-[0.2em] mb-2">
              <PhoneCall size={14} />
              <span>Official Helplines</span>
            </div>
            <h3 className="font-display text-2xl text-ivory mb-5">Sikkim Emergency Contacts</h3>
            <div className="flex flex-col gap-3">
              {EMERGENCY_CONTACTS.map((c) => (
                <a
                  key={c.number}
                  href={`tel:${c.number}`}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-ivory/10 bg-obsidian/60 px-4 py-3 hover:border-champagne transition-colors"
                >
                  <div>
                    <p className="text-xs font-semibold text-ivory">{c.label}</p>
                    <p className="text-[11px] text-ivory/65">{c.detail}</p>
                  </div>
                  <span className="font-display text-xl text-champagne font-semibold shrink-0">
                    {c.number}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            className="lg:col-span-6 rounded-3xl border border-[#DDD0C2] bg-charcoal/80 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2 text-champagne text-xs uppercase tracking-[0.2em] mb-2">
              <FileWarning size={14} />
              <span>Mountain Safety</span>
            </div>
            <h3 className="font-display text-2xl text-ivory mb-5">Travel Safety Advisories</h3>
            <ul className="flex flex-col gap-3.5 text-xs leading-relaxed text-ivory/75">
              {SAFETY_ADVISORIES.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <AlertTriangle size={14} className="text-champagne shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
