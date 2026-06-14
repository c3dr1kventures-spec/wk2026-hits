import type { Metadata } from 'next'
import Link from 'next/link'
import RankingTable from '@/components/ranking/RankingTable'
import SongCard from '@/components/songs/SongCard'
import { MOCK_SONGS } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Trending WK Hits',
  description:
    'De snelst stijgende WK 2026-nummers van Nederland. Ontdek welke songs het meeste momentum hebben.',
}

export default function TrendingPage() {
  const songs = [...MOCK_SONGS].sort(
    (a, b) => (b.trending_score ?? 0) - (a.trending_score ?? 0)
  )

  const top3 = songs.slice(0, 3)
  const rest = songs.slice(3)

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-900 to-orange-900 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl" aria-hidden="true">🔥</span>
            <span className="bg-red-600 text-red-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Trending Nu
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Trending WK 2026 Hits
          </h1>
          <p className="text-red-200 max-w-2xl">
            Gesorteerd op trending score — nummers die nu het snelst groeien in populariteit.
            Een hoge trending score betekent snelle groei in views, likes en shares.
          </p>
          <div className="mt-4">
            <Link href="/ranking" className="text-red-300 hover:text-white text-sm transition-colors">
              ← Volledige ranglijst
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Trending top 3 spotlight */}
        {top3.length > 0 && (
          <div className="mb-10">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-red-400">🔥</span> Hottest Nu
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {top3.map((song, index) => (
                <div key={song.id} className="relative">
                  {index === 0 && (
                    <div className="absolute -top-2 -right-2 z-10 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      #1 Trending
                    </div>
                  )}
                  <SongCard song={song} position={song.position ?? index + 1} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full trending table */}
        <h2 className="text-lg font-bold text-white mb-4">Alle Trending Nummers</h2>
        <div className="hidden md:block">
          <RankingTable songs={songs} caption="Trending WK 2026 Nummers" />
        </div>
        <div className="md:hidden grid grid-cols-2 gap-4">
          {rest.map((song, index) => (
            <SongCard key={song.id} song={song} position={song.position ?? index + 4} />
          ))}
        </div>
      </div>
    </div>
  )
}
