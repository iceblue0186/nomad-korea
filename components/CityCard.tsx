import Link from 'next/link'
import { City } from '@/lib/cities'
import ScoreBadge from './ScoreBadge'
import MetricBar from './MetricBar'

interface Props {
  city: City
  locale: string
}

export default function CityCard({ city, locale }: Props) {
  return (
    <Link
      href={`/${locale}/cities/${city.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-all duration-200 hover:-translate-y-0.5"
    >
      <div
        className="relative h-44 flex items-end p-4"
        style={{ background: city.gradient }}
      >
        <div>
          <h2 className="text-2xl font-bold text-white drop-shadow">{city.name}</h2>
          <p className="text-white/75 text-sm">{city.nameKo}</p>
        </div>
        <div className="absolute top-3 right-3">
          <ScoreBadge score={city.scores.overall} />
        </div>
      </div>

      <div className="p-4 space-y-2.5">
        <MetricBar label="Internet" value={city.scores.internet} />
        <MetricBar label="Cost" value={city.scores.costOfLiving} inverted />
        <MetricBar label="Safety" value={city.scores.safety} />
      </div>

      <div className="px-4 pb-4">
        <p className="text-xs text-gray-500 line-clamp-2">{city.summary}</p>
      </div>
    </Link>
  )
}
