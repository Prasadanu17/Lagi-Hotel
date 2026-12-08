import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Leaf,
  Sprout,
  Utensils,
  Wifi,
  Laptop,
  Coffee,
  Zap,
  ArrowRight,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import LazyImage from '../ui/LazyImage'
import { fadeUp, staggerContainer } from '../../animations/variants'

const FARM_HIGHLIGHTS = [
  {
    icon: Sprout,
    title: 'Heirloom Harvests',
    text: 'Fresh vegetables, herbs, and microgreens picked daily from partner mountain farms.',
  },
  {
    icon: Leaf,
    title: 'Zero-Mile Ingredients',
    text: 'Pure, preservative-free cooking celebrating regional flavors and seasonal nutrition.',
  },
  {
    icon: Utensils,
    title: 'Chef-Curated Plates',
    text: 'Thoughtfully prepared Bengali, Himalayan, and continental dishes served warm to order.',
  },
]

const WORK_FEATURES = [
  {
    icon: Wifi,
    title: 'High-Speed Fiber Wi-Fi',
    text: 'Reliable, low-latency connectivity for seamless video calls and remote work.',
  },
  {
    icon: Laptop,
    title: 'Ergonomic Workstations',
    text: 'Dedicated desk seating with warm task lighting and tranquil valley views.',
  },
  {
    icon: Coffee,
    title: 'Artisanal Coffee & Tea',
    text: 'Complimentary freshly brewed Darjeeling tea and specialty coffee on tap.',
  },
  {
    icon: Zap,
    title: '100% Power Backup',
    text: 'Uninterrupted power supply and universal charging ports at every seat.',
  },
]

export default function FarmAndWorkSection() {
  return (
    <div className="border-t border-ivory/10">
      {/* 1. Farm to Table — Organic Farm Fresh Cuisine */}
      <section className="container-lux py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 relative overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal"
          >
            <LazyImage
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1400&auto=format&fit=crop"
              alt="Organic Farm Fresh Cuisine"
              className="h-80 sm:h-[420px] w-full"
              imgClassName="transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-ivory/15 bg-obsidian/75 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <Leaf size={16} className="text-emerald-400" />
                <span className="text-xs font-medium text-ivory">100% Locally Sourced</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-champagne">
                Daily Harvest
              </span>
            </div>
          </motion.div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <SectionHeading
              eyebrow="Farm to Table"
              title="Organic Farm Fresh Cuisine"
              subtitle="From sunlit mountain gardens straight to your plate — honest, vibrant flavors crafted with seasonal organic produce."
            />

            <motion.div
              variants={staggerContainer(0.08, 0.05)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {FARM_HIGHLIGHTS.map((item) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-ivory/10 bg-charcoal/70 p-5 transition-colors hover:border-champagne/40"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-champagne/30 bg-champagne/10 text-champagne">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-display text-lg text-ivory">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory/65">{item.text}</p>
                  </motion.div>
                )
              })}
            </motion.div>

            <div>
              <Link
                to="/dining"
                className="group inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-all hover:bg-champagne hover:text-obsidian"
              >
                <span>Explore Dining &amp; Menus</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Work & Unwind — Workstation & Lounge */}
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col gap-6">
            <SectionHeading
              eyebrow="Work & Unwind"
              title="Workstation & Lounge"
              subtitle="Where Productivity Meets Comfort — a calm, thoughtfully equipped workspace designed for remote professionals and creative thinkers."
            />

            <motion.div
              variants={staggerContainer(0.08, 0.05)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {WORK_FEATURES.map((item) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="flex gap-4 rounded-2xl border border-ivory/10 bg-charcoal/70 p-5 transition-colors hover:border-champagne/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-champagne/30 bg-champagne/10 text-champagne">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-ivory">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-ivory/65">{item.text}</p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

            <div>
              <Link
                to="/facilities"
                className="group inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-all hover:bg-champagne hover:text-obsidian"
              >
                <span>View All Facilities</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 order-1 lg:order-2 relative overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal"
          >
            <LazyImage
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop"
              alt="Workstation & Lounge"
              className="h-80 sm:h-[420px] w-full"
              imgClassName="transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-ivory/15 bg-obsidian/75 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <Laptop size={16} className="text-champagne" />
                <span className="text-xs font-medium text-ivory">Where Productivity Meets Comfort</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-champagne">
                24/7 Access
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
