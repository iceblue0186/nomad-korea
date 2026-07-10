import { promises as fs } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'

const REVIEWS_FILE = path.join(process.cwd(), 'data', 'reviews.json')

const rateLimitMap = new Map<string, Map<string, number>>()
const RATE_LIMIT_MS = 60 * 60 * 1000

export interface Review {
  id: string
  citySlug: string
  rating: number
  text: string
  authorEmail: string | null
  createdAt: string
}

async function readReviews(): Promise<Review[]> {
  try {
    const data = await fs.readFile(REVIEWS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

async function writeReviews(reviews: Review[]): Promise<void> {
  await fs.writeFile(REVIEWS_FILE, JSON.stringify(reviews, null, 2), 'utf-8')
}

export async function getReviewsByCity(citySlug: string): Promise<Review[]> {
  const reviews = await readReviews()
  return reviews.filter((r) => r.citySlug === citySlug).reverse()
}

export function checkRateLimit(ip: string, citySlug: string): boolean {
  const now = Date.now()
  const ipMap = rateLimitMap.get(ip)

  if (ipMap) {
    const lastSubmit = ipMap.get(citySlug)
    if (lastSubmit && now - lastSubmit < RATE_LIMIT_MS) return false
    ipMap.set(citySlug, now)
  } else {
    rateLimitMap.set(ip, new Map([[citySlug, now]]))
  }
  return true
}

export async function addReview(data: {
  citySlug: string
  rating: number
  text: string
  email: string | null
}): Promise<Review> {
  const review: Review = {
    id: randomUUID(),
    citySlug: data.citySlug,
    rating: data.rating,
    text: data.text,
    authorEmail: data.email,
    createdAt: new Date().toISOString(),
  }

  const reviews = await readReviews()
  reviews.push(review)
  await writeReviews(reviews)

  return review
}
