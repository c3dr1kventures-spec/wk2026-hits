import type { Metadata } from 'next'
import Link from 'next/link'
import RankingTable from '@/components/ranking/RankingTable'
import SongCard from '@/components/songs/SongCard'
import { MOCK_SONGS } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Nieuwste WK Hits',
  description:
    'De nieuwst aangemelde en goedgekeurde Nederlandse WK 2026-nummers. Vers van de pers!',
}

export default function NieuwPage() {
  const songs = [...MOCK_SONGS].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-900 to-blue-900 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl" aria-hidden="true">✨</span>
            <span className="bg-cyan-700 text-cyan-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Nieuw
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Nieuwste WK 2026 Hits
          </h1>
          <p className="text-cyan-200 max-w-2xl">
            Gesorteerd op aanmelddatum — de meest recent goedgekeurde nummers bovenaan.
            Ontdek vers toegevoegde WK 2026-muziek als eerste.
          </p>
          <div className="mt-4">
            <Link href="/ranking" className="text-cyan-300 hover:text-white text-sm transition-colors">
              ← Volledige ranglijst
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Newest 3 spotlight */}
        {songs.length > 0 && (
          <div className="mb-10">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-cyan-400">✨</span> Meest Recent Toegevoegd
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {songs.slice(0, 3).map((song) => (
                <div key={song.id}>
                  <SongCard song={song} position={song.position ?? 0} />
                  <p className="text-xs text-slate-500 mt-1 text-center">
                    Toegevoegd: {formatDate(song.created_at)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full list */}
        <h2 className="text-lg font-bold text-white mb-4">Alle Nummers (nieuwste eerst)</h2>
        <div className="hidden md:block">
          <RankingTable songs={songs} caption="Nieuwste WK 2026 Nummers" />
        </div>
        <div className="md:hidden grid grid-cols-2 gap-4">
          {songs.map((song, index) => (
            <SongCard key={song.id} song={song} position={song.position ?? index + 1} />
          ))}
        </div>
      </div>
    </div>
  )
}
