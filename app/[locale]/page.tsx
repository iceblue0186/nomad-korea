import { notFound } from 'next/navigation'
import { getAllCities } from '@/lib/cities'
import CityGrid from '@/components/CityGrid'

const SUPPORTED_LOCALES = ['en', 'ko']

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params

  if (!SUPPORTED_LOCALES.includes(locale)) notFound()

  const cities = getAllCities()

  const isKo = locale === 'ko'

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
          {isKo ? '한국 노마드 도시 가이드' : 'Korea Nomad City Guide'}
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          {isKo
            ? '원격근무자를 위한 한국 도시별 완벽 가이드. 실사용자 평가로 당신의 다음 행선지를 결정하세요.'
            : 'The definitive guide to Korean cities for remote workers. Real reviews to help you pick your next base.'}
        </p>
      </div>
      <CityGrid cities={cities} locale={locale} />
    </main>
  )
}
