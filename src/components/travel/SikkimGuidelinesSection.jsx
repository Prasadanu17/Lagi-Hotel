import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  Car,
  FileCheck2,
  Lightbulb,
  ChevronDown,
  Sparkles,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { fadeUp, staggerContainer } from '../../animations/variants'

const FESTIVALS = [
  {
    name: 'Losar (Tibetan New Year)',
    season: 'February – March',
    detail: 'Monastery mask dances, traditional feasts, and prayer-flag ceremonies across Gangtok and Rumtek.',
  },
  {
    name: 'Saga Dawa',
    season: 'May – June',
    detail: 'One of Sikkim’s most sacred Buddhist festivals celebrating the birth, enlightenment, and nirvana of Buddha.',
  },
  {
    name: 'Pang Lhabsol',
    season: 'August – September',
    detail: 'Unique to Sikkim, honoring Mount Khangchendzonga as the guardian deity with warrior dances.',
  },
  {
    name: 'International Flower Festival',
    season: 'March – May',
    detail: 'Showcases rare Himalayan orchids, rhododendrons, and alpine flora at White Hall, Gangtok.',
  },
]

const TRANSPORT_GUIDELINES = [
  'Bagdogra Airport (IXB) and New Jalpaiguri (NJP) are approx. 4–4.5 hours from M.G. Marg by private cab or shared SUV.',
  'M.G. Marg is a pedestrian-only boulevard; vehicles drop guests at designated nearby entry points.',
  'High-altitude excursions (Tsomgo Lake, Nathula, Gurudongmar) require registered local Sikkim tourist vehicles.',
  'Start mountain drives early (7:00–8:00 AM) to enjoy clear skies and avoid afternoon valley mist.',
]

const DOCUMENT_GUIDELINES = [
  'Indian Nationals: Carry original Government Photo ID (Passport, Voter ID, or Driving License). Aadhaar alone is not accepted for restricted border permits.',
  'Protected / Restricted Area Permits (PAP/RAP): Required for Tsomgo Lake, Nathula Pass, Gurudongmar Lake, and Yumthang Valley (arrange 24 hrs in advance with 2 passport photos).',
  'Foreign Nationals: Require a valid Passport, Indian Visa, and Inner Line Permit (ILP) obtained at Rangpo/Melli checkposts or online.',
]

const SMART_TIPS = [
  'Pack layered warm clothing year-round; evenings in Gangtok and high passes drop sharply.',
  'Carry motion-sickness remedies and stay hydrated while ascending above 3,000 meters.',
  'Sikkim is a plastic-free state — carry a reusable water bottle and avoid single-use plastics.',
  'Keep some cash handy alongside UPI, as mobile networks can be intermittent in remote valleys.',
]

const TRAVEL_FAQS = [
  {
    q: 'Do I need a permit to visit Gangtok and M.G. Marg?',
    a: 'Indian nationals do not need a permit for Gangtok, South, or West Sikkim. Foreign nationals require a standard Inner Line Permit (ILP) issued free at entry checkposts.',
  },
  {
    q: 'Can Hotel Golden Pagoda help arrange Sikkim sightseeing cabs and permits?',
    a: 'Yes, our concierge desk coordinates trusted local drivers and assists with Restricted Area Permits for Tsomgo Lake, Nathula Pass, and North Sikkim.',
  },
  {
    q: 'What is the best time to visit Sikkim?',
    a: 'March to June offers blooming rhododendrons and clear Kanchenjunga views, while October to December brings crisp autumn skies and snowy mountain peaks.',
  },
]

export default function SikkimGuidelinesSection() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="border-t border-ivory/10">
      {/* Festivals & Events */}
      <section id="festivals" className="container-lux py-14 sm:py-16 scroll-mt-28">
        <div className="mb-8">
          <SectionHeading
            eyebrow="Cultural Calendar"
            title="Festivals & Events"
            subtitle="Experience Sikkim's vibrant monastic dances, harvest celebrations, and floral showcases."
          />
        </div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {FESTIVALS.map((fest) => (
            <motion.div
              key={fest.name}
              variants={fadeUp}
              className="rounded-2xl border border-ivory/10 bg-charcoal/70 p-6 hover:border-champagne/40 transition-colors"
            >
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-champagne mb-2">
                <Calendar size={13} />
                <span>{fest.season}</span>
              </div>
              <h3 className="font-display text-xl text-ivory">{fest.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ivory/65">{fest.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Guidelines Grid: Transport, Documents, Smart Tips */}
      <section id="guidelines" className="container-lux py-14 sm:py-16 border-t border-ivory/10 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-ivory/10 bg-charcoal/70 p-7">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-champagne/30 bg-champagne/10 text-champagne">
                <Car size={18} />
              </div>
              <h3 className="font-display text-2xl text-ivory">Accommodation &amp; Transport</h3>
            </div>
            <ul className="flex flex-col gap-3 text-xs leading-relaxed text-ivory/70">
              {TRANSPORT_GUIDELINES.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Sparkles size={12} className="text-champagne shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="permits" className="rounded-3xl border border-ivory/10 bg-charcoal/70 p-7 scroll-mt-28">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-champagne/30 bg-champagne/10 text-champagne">
                <FileCheck2 size={18} />
              </div>
              <h3 className="font-display text-2xl text-ivory">Documents Guidelines</h3>
            </div>
            <ul className="flex flex-col gap-3 text-xs leading-relaxed text-ivory/70">
              {DOCUMENT_GUIDELINES.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Sparkles size={12} className="text-champagne shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="tips" className="rounded-3xl border border-ivory/10 bg-charcoal/70 p-7 scroll-mt-28">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-champagne/30 bg-champagne/10 text-champagne">
                <Lightbulb size={18} />
              </div>
              <h3 className="font-display text-2xl text-ivory">Smart Tips</h3>
            </div>
            <ul className="flex flex-col gap-3 text-xs leading-relaxed text-ivory/70">
              {SMART_TIPS.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Sparkles size={12} className="text-champagne shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sikkim Travel FAQs */}
      <section id="faqs" className="container-lux py-14 sm:py-16 border-t border-ivory/10 scroll-mt-28">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <SectionHeading
              align="center"
              eyebrow="Travel Help"
              title="Frequently Asked Questions"
            />
          </div>

          <div className="flex flex-col gap-3">
            {TRAVEL_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-ivory/10 bg-charcoal/70 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-medium text-ivory hover:text-champagne transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-champagne transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs leading-relaxed text-ivory/70 border-t border-ivory/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
