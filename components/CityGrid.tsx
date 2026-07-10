'use client'

import { useState } from 'react'
import { City } from '@/lib/cities'
import CityCard from './CityCard'
import FilterBar, { SortKey } from './FilterBar'

interface Props {
  cities: City[]
  locale: string
}

export default function CityGrid({ cities, locale }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>('overall')

  const sorted = [...cities].sort((a, b) => {
    if (sortKey === 'costOfLiving') {
      return b.scores.costOfLiving - a.scores.costOfLiving
    }
    return b.scores[sortKey] - a.scores[sortKey]
  })

  return (
    <div>
      <FilterBar currentSort={sortKey} onSortChange={setSortKey} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sorted.map((city) => (
          <CityCard key={city.slug} city={city} locale={locale} />
        ))}
      </div>
    </div>
  )
}
