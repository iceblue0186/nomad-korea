import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getCityBySlug, getAllCities } from '@/lib/cities'
import { getReviewsByCity } from '@/lib/reviews'
import ScoreBadge from '@/components/ScoreBadge'
import MetricBar from '@/components/MetricBar'
import CityReviewSection from '@/components/CityReviewSection'

export async function generateStaticParams() {
  const cities = getAllCities()
  const locales = ['en', 'ko']
  return locales.flatMap((locale) => cities.map((city) => ({ locale, slug: city.slug })))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/cities/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const city = getCityBySlug(slug)
  if (!city) return {}

  return {
    title: `${city.name} for Nomads`,
    description: city.summary,
    openGraph: {
      title: `${city.name} for Nomads — Korea Nomad Guide`,
      description: city.summary,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${city.name} for Nomads`,
      description: city.summary,
    },
  }
}

const SCORE_LABELS: Record<string, { en: string; ko: string }> = {
  internet: { en: 'Internet Speed', ko: '인터넷 속도' },
  costOfLiving: { en: 'Cost of Living', ko: '생활비' },
  safety: { en: 'Safety', ko: '안전도' },
  englishFriendly: { en: 'English Friendly', ko: '영어 소통' },
  coworking: { en: 'Coworking', ko: '코워킹' },
  social: { en: 'Social Scene', ko: '소셜 생활' },
}

export default async function CityDetailPage({
  params,
}: PageProps<'/[locale]/cities/[slug]'>) {
  const { locale, slug } = await params
  const city = getCityBySlug(slug)

  if (!city) notFound()

  const reviews = await getReviewsByCity(slug)
  const isKo = locale === 'ko'
  const lang = isKo ? 'ko' : 'en'

  const scoreEntries = Object.entries(city.scores).filter(([key]) => key !== 'overall')

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href={`/${locale}`}
        className="text-blue-600 hover:text-blue-800 text-sm mb-6 inline-flex items-center gap-1"
      >
        ← {isKo ? '도시 목록으로' : 'All Cities'}
      </Link>

      {/* Hero gradient card */}
      <div
        className="relative h-64 sm:h-80 rounded-2xl overflow-hidden mb-6 flex items-end p-6"
        style={{ background: city.gradient }}
      >
        <div className="text-white">
          <h1 className="text-4xl sm:text-5xl font-bold drop-shadow">{city.name}</h1>
          <p className="text-white/75 text-lg mt-1">{city.nameKo}</p>
        </div>
        <div className="absolute top-5 right-5">
          <ScoreBadge score={city.scores.overall} large />
        </div>
      </div>

      {/* Summary */}
      <p className="text-gray-600 text-lg leading-relaxed mb-8">{city.summary}</p>

      {/* Scores */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {isKo ? '평가 지표' : 'Nomad Scores'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          {scoreEntries.map(([key, value]) => (
            <MetricBar
              key={key}
              label={SCORE_LABELS[key]?.[lang] ?? key}
              value={value}
              inverted={key === 'costOfLiving'}
            />
          ))}
        </div>
      </section>

      {/* Cost Details */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {isKo ? '생활비 상세' : 'Cost of Living'}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <CostCard
            label={isKo ? '월 렌트 (1BR)' : '1BR Rent/mo'}
            value={`$${city.costDetails.rent1br}`}
          />
          <CostCard
            label={isKo ? '식사' : 'Meal'}
            value={`$${city.costDetails.meal}`}
          />
          <CostCard
            label={isKo ? '커피' : 'Coffee'}
            value={`$${city.costDetails.coffee}`}
          />
          <CostCard
            label={isKo ? '코워킹/일' : 'Coworking/day'}
            value={`$${city.costDetails.coworkingDay}`}
          />
        </div>
      </section>

      {/* Pros & Cons */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {isKo ? '장단점' : 'Pros & Cons'}
        </h2>
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
            <h3 className="font-bold text-green-700 mb-3 flex items-center gap-1.5">
              <span>✓</span> {isKo ? '장점' : 'Pros'}
            </h3>
            <ul className="space-y-2">
              {city.pros.map((pro, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-700">
                  <span className="text-green-500 flex-shrink-0 mt-0.5">●</span>
                  {pro}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
            <h3 className="font-bold text-red-600 mb-3 flex items-center gap-1.5">
              <span>✗</span> {isKo ? '단점' : 'Cons'}
            </h3>
            <ul className="space-y-2">
              {city.cons.map((con, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-700">
                  <span className="text-red-400 flex-shrink-0 mt-0.5">●</span>
                  {con}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {isKo ? '커뮤니티 리뷰' : 'Community Reviews'}
          <span className="text-gray-400 font-normal text-base ml-2">({reviews.length})</span>
        </h2>
        <CityReviewSection citySlug={slug} initialReviews={reviews} />
      </section>
    </main>
  )
}

function CostCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 text-center shadow-sm">
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-400 mt-1">{label}</div>
    </div>
  )
}
