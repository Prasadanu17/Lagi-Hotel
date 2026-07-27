import { STATS } from '../../data/content'
import AnimatedCounter from '../ui/AnimatedCounter'

export default function StatsSection() {
  return (
    <div className="grid grid-cols-2 gap-10 border-y border-ivory/10 py-14 sm:grid-cols-4">
      {STATS.map((stat) => (
        <AnimatedCounter key={stat.label} value={stat.value} suffix={stat.suffix ?? ''} label={stat.label} />
      ))}
    </div>
  )
}
