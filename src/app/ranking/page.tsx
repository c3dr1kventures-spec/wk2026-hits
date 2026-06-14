import type { Metadata } from 'next'
import { Suspense } from 'react'
import FilterBar from '@/components/ranking/FilterBar'
import RankingTable from '@/components/ranking/RankingTable'
import SongCard from '@/components/songs/SongCard'
import LoadingSkeleton from '@/components/ui/LoadingSkeleton'
import { MOCK_SONGS } from '@/lib/mock-data'
import type { SongCategory, AIStatus, ArtistType, SongWithRanking } from '@/types'

export const metadata: Metadata = {
  title: 'Volledige Ranglijst',
  description:
    'De complete ranglijst van alle Nederlandse WK 2026-liedjes. Filter op categorie, AI-status en artiesttype.',
}

interface PageProps {
  searchParams: Promise<{
    category?: string
    ai_status?: string
    artist_type?: string
    q?: string
  }>
}

function filterSongs(
  songs: SongWithRanking[],
  params: { category?: string; ai_status?: string; artist_type?: string; q?: string }
): SongWithRanking[] {
  let filtered = [...songs]

  if (params.category && params.category !== 'all') {
    filtered = filtered.filter((s) => s.category === (params.category as SongCategory))
  }
  if (params.ai_status && params.ai_status !== 'all') {
    filtered = filtered.filter((s) => s.ai_status === (params.ai_status as AIStatus))
  }
  if (params.artist_type && params.artist_type !== 'all') {
    filtered = filtered.filter((s) => s.artist_type === (params.artist_type as ArtistType))
  }
  if (params.q) {
    const q = params.q.toLowerCase()
    filtered = filtered.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist_name.toLowerCase().includes(q)
    )
  }

  return filtered
}

export default async function RankingPage({ searchParams }: PageProps) {
  const params = await searchParams
  const filtered = filterSongs(MOCK_SONGS, params)

  const hasFilters = !!(params.category || params.ai_status || params.artist_type || params.q)

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Page header */}
      <div className="bg-blue-900 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">
            WK 2026 Hitlijst
          </h1>
          <p className="text-blue-200">
            {filtered.length} nummer{filtered.length !== 1 ? 's' : ''} gevonden
            {hasFilters ? ' met huidige filters' : ''}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <Suspense fallback={<LoadingSkeleton />}>
              <FilterBar />
            </Suspense>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Desktop table */}
            <div className="hidden md:block">
              <RankingTable
                songs={filtered}
                caption="WK 2026 Hits Ranglijst"
              />
            </div>

            {/* Mobile cards */}
            <div className="md:hidden grid grid-cols-2 gap-4">
              {filtered.map((song, index) => (
                <SongCard
                  key={song.id}
                  song={song}
                  position={song.position ?? index + 1}
                />
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20 text-slate-400">
                <div className="text-5xl mb-4" aria-hidden="true">🔍</div>
                <p className="text-lg font-medium">Geen nummers gevonden</p>
                <p className="text-sm mt-2">Probeer andere filteropties</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
