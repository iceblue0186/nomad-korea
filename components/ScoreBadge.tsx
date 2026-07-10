interface Props {
  score: number
  large?: boolean
  className?: string
}

function getColor(score: number) {
  if (score >= 8) return 'bg-green-500'
  if (score >= 6.5) return 'bg-yellow-500'
  return 'bg-red-500'
}

export default function ScoreBadge({ score, large, className = '' }: Props) {
  return (
    <div
      className={`${getColor(score)} text-white font-bold rounded-full flex items-center justify-center shadow-lg ${
        large ? 'w-14 h-14 text-xl' : 'px-2.5 py-1 text-sm'
      } ${className}`}
    >
      {score.toFixed(1)}
    </div>
  )
}
