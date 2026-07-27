import countUpModule from 'react-countup'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const CountUp = countUpModule.default

export default function AnimatedCounter({ value, suffix = '', label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })

  return (
    <div ref={ref} className="flex flex-col items-center text-center gap-2">
      <span className="text-4xl sm:text-5xl font-display text-champagne">
        {inView ? <CountUp end={value} duration={2.2} suffix={suffix} /> : `0${suffix}`}
      </span>
      <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-ivory/60">{label}</span>
    </div>
  )
}
