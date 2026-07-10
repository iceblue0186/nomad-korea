interface Review {
  id: string
  rating: number
  text: string
  authorEmail: string | null
  createdAt: string
}

interface Props {
  reviews: Review[]
}

export default function ReviewList({ reviews }: Props) {
  if (reviews.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
        No reviews yet. Be the first to share your experience!
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review.id} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < review.rating ? 'text-yellow-400 text-lg' : 'text-gray-200 text-lg'}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-xs text-gray-400">
              {new Date(review.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">{review.text}</p>
          {review.authorEmail && (
            <p className="text-xs text-gray-400 mt-2">{review.authorEmail}</p>
          )}
        </div>
      ))}
    </div>
  )
}
