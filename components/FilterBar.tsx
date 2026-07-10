'use client'

export type SortKey = 'overall' | 'internet' | 'costOfLiving' | 'safety'

interface Props {
  currentSort: SortKey
  onSortChange: (key: SortKey) => void
}

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'overall', label: 'Overall' },
  { key: 'internet', label: 'Internet' },
  { key: 'costOfLiving', label: 'Cheapest' },
  { key: 'safety', label: 'Safety' },
]

export default function FilterBar({ currentSort, onSortChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2 items-center mb-6">
      <span className="text-sm text-gray-500 font-medium mr-1">Sort by:</span>
      {SORT_OPTIONS.map((opt) => (
        <button
          key={opt.key}
          onClick={() => onSortChange(opt.key)}
          className={`px-4 py-1.5 text-sm rounded-full border transition-colors ${
            currentSort === opt.key
              ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
              : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
