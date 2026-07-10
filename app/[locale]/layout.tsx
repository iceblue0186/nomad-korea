import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Korea Nomad Guide',
    template: '%s — Korea Nomad Guide',
  },
  description: 'Find the best Korean cities for digital nomads',
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}

const LOCALES = ['en', 'ko']

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<'/[locale]'>) {
  const { locale } = await params
  const isValidLocale = LOCALES.includes(locale)

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href={`/${isValidLocale ? locale : 'en'}`} className="font-bold text-lg text-blue-600 tracking-tight">
            Korea Nomad
          </Link>
          <div className="flex items-center gap-1">
            <Link
              href="/en"
              className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${
                locale === 'en'
                  ? 'bg-blue-50 text-blue-600 font-semibold'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              EN
            </Link>
            <Link
              href="/ko"
              className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${
                locale === 'ko'
                  ? 'bg-blue-50 text-blue-600 font-semibold'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              KO
            </Link>
          </div>
        </div>
      </nav>
      {children}
    </div>
  )
}
