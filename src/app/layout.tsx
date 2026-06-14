import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: { default: 'WK 2026 Hits - Nederlandse WK Liedjes Ranglijst', template: '%s | WK 2026 Hits' },
  description:
    'De centrale hitlijst voor Nederlandse WK 2026-liedjes. Ontdek, stem en volg de populairste WK-nummers, inclusief AI-gegenereerde muziek.',
  keywords: ['WK 2026', 'Nederland', 'voetbal', 'liedjes', 'muziek', 'AI muziek', 'ranglijst'],
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://wk2026hits.nl',
    siteName: 'WK 2026 Hits',
    title: 'WK 2026 Hits - Nederlandse WK Liedjes Ranglijst',
    description: 'De centrale hitlijst voor Nederlandse WK 2026-liedjes.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WK 2026 Hits',
    description: 'De centrale hitlijst voor Nederlandse WK 2026-liedjes.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
