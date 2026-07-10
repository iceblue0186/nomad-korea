'use client'

import { useState } from 'react'
import ReviewForm from './ReviewForm'
import ReviewList from './ReviewList'

interface Review {
  id: string
  citySlug: string
  rating: number
  text: string
  authorEmail: string | null
  createdAt: string
}

interface Props {
  citySlug: string
  initialReviews: Review[]
}

export default function CityReviewSection({ citySlug, initialReviews }: Props) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)

  const handleReviewSubmitted = async () => {
    try {
      const res = await fetch(`/api/reviews?citySlug=${citySlug}`)
      const updated: Review[] = await res.json()
      setReviews(updated)
    } catch {
      // Optimistically keep existing reviews on fetch failure
    }
  }

  return (
    <div className="space-y-6">
      <ReviewForm citySlug={citySlug} onReviewSubmitted={handleReviewSubmitted} />
      <ReviewList reviews={reviews} />
    </div>
  )
}
