interface Props {
  label: string
  value: number
  inverted?: boolean
}

function getBarColor(v: number) {
  if (v >= 8) return 'bg-green-500'
  if (v >= 6) return 'bg-yellow-400'
  return 'bg-red-400'
}

export default function MetricBar({ label, value, inverted }: Props) {
  const displayValue = inverted ? 11 - value : value
  const width = `${Math.min((displayValue / 10) * 100, 100)}%`

  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="text-gray-800 font-semibold">{value.toFixed(1)}</span>
      </div>
      <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${getBarColor(displayValue)} transition-all`}
          style={{ width }}
        />
      </div>
    </div>
  )
}
