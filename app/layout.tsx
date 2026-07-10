import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Korea Nomad Guide',
  description: 'Find the best Korean cities for digital nomads',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
