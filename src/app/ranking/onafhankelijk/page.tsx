import type { Metadata } from 'next'
import Link from 'next/link'
import RankingTable from '@/components/ranking/RankingTable'
import SongCard from '@/components/songs/SongCard'
import { MOCK_SONGS } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Onafhankelijke Artiesten - WK 2026 Hits',
  description:
    'WK 2026-nummers van onafhankelijke Nederlandse artiesten en collectieven. Indie muziek voor Oranje.',
}

export default function OnafhankelijkPage() {
  const songs = MOCK_SONGS.filter(
    (s) => s.artist_type === 'onafhankelijke_artiest' || s.artist_type === 'collectief'
  ).sort((a, b) => (a.position ?? 999) - (b.position ?? 999))

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-900 to-slate-800 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl" aria-hidden="true">🎸</span>
            <span className="bg-green-700 text-green-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Onafhankelijk
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Onafhankelijke Artiesten WK Hits
          </h1>
          <p className="text-green-200 max-w-2xl">
            Nummers van onafhankelijke artiesten en collectieven. Deze makers staan buiten de
            grote platenmaatschappijen maar hebben net zoveel WK-spirit!
          </p>
          <p className="text-green-300 text-sm mt-2">
            {songs.length} nummer{songs.length !== 1 ? 's' : ''} gevonden
          </p>
          <div className="mt-4">
            <Link href="/ranking" className="text-green-300 hover:text-white text-sm transition-colors">
              ← Volledige ranglijst
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {songs.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <div className="text-5xl mb-4" aria-hidden="true">🎸</div>
            <p className="text-lg font-medium">Nog geen nummers van onafhankelijke artiesten</p>
          </div>
        ) : (
          <>
            <div className="hidden md:block">
              <RankingTable songs={songs} caption="Onafhankelijke Artiesten WK 2026 Ranglijst" />
            </div>
            <div className="md:hidden grid grid-cols-2 gap-4">
              {songs.map((song, index) => (
                <SongCard key={song.id} song={song} position={song.position ?? index + 1} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
