import { NextRequest } from 'next/server'
import { headers } from 'next/headers'
import { getReviewsByCity, addReview, checkRateLimit } from '@/lib/reviews'

export async function GET(request: NextRequest) {
  const citySlug = request.nextUrl.searchParams.get('citySlug')
  if (!citySlug) {
    return Response.json({ error: 'citySlug is required' }, { status: 400 })
  }

  const reviews = await getReviewsByCity(citySlug)
  return Response.json(reviews)
}

export async function POST(request: NextRequest) {
  const headersList = await headers()
  const ip =
    headersList.get('x-forwarded-for')?.split(',')[0].trim() ||
    headersList.get('x-real-ip') ||
    'unknown'

  let body: { citySlug: string; rating: number; text: string; email?: string }
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { citySlug, rating, text, email = null } = body

  if (!citySlug || typeof citySlug !== 'string') {
    return Response.json({ error: 'Invalid citySlug' }, { status: 400 })
  }
  if (!rating || rating < 1 || rating > 5 || !Number.isInteger(rating)) {
    return Response.json({ error: 'Rating must be an integer between 1 and 5' }, { status: 400 })
  }
  if (!text || text.trim().length < 10) {
    return Response.json({ error: 'Review must be at least 10 characters' }, { status: 400 })
  }
  if (text.trim().length > 2000) {
    return Response.json({ error: 'Review must be under 2000 characters' }, { status: 400 })
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Invalid email' }, { status: 400 })
  }

  if (!checkRateLimit(ip, citySlug)) {
    return Response.json(
      { error: 'Please wait before submitting another review for this city.' },
      { status: 429 }
    )
  }

  const review = await addReview({ citySlug, rating, text, email: email ?? null })
  return Response.json(review, { status: 201 })
}
