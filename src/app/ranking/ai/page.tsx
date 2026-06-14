import type { Metadata } from 'next'
import Link from 'next/link'
import RankingTable from '@/components/ranking/RankingTable'
import SongCard from '@/components/songs/SongCard'
import { MOCK_SONGS } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'AI WK Hits Ranglijst',
  description:
    'De top 25 AI-gegenereerde Nederlandse WK 2026-nummers. Volledig AI en AI-ondersteunde muziek voor het Wereldkampioenschap.',
}

export default function AIRankingPage() {
  const aiSongs = MOCK_SONGS.filter(
    (s) =>
      s.category === 'ai_hit' ||
      s.ai_status === 'volledig_ai' ||
      s.ai_status === 'ai_ondersteund'
  ).sort((a, b) => (a.position ?? 999) - (b.position ?? 999))

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 to-blue-900 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl" aria-hidden="true">🤖</span>
            <span className="bg-purple-600 text-purple-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              AI Muziek
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Nederlandse AI WK Top 25
          </h1>
          <p className="text-purple-200 max-w-2xl">
            De beste volledig AI-gegenereerde en AI-ondersteunde WK 2026-nummers van Nederland.
            Transparantie staat centraal: we tonen altijd welke AI-tools zijn gebruikt.
          </p>
          <div className="flex gap-4 mt-6 text-sm">
            <Link
              href="/ranking"
              className="text-purple-300 hover:text-white transition-colors"
            >
              ← Volledige ranglijst
            </Link>
            <Link
              href="/ranking-uitleg"
              className="text-purple-300 hover:text-white transition-colors"
            >
              Hoe werkt de ranking?
            </Link>
          </div>
        </div>
      </div>

      {/* Info block */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="bg-purple-900/30 border border-purple-800/50 rounded-xl p-5 mb-8">
          <h2 className="text-purple-300 font-bold mb-2">Over AI Hits</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            AI Hits worden onderverdeeld in twee categorieën:{' '}
            <strong className="text-purple-300">Volledig AI</strong> (muziek, zang én teksten
            zijn 100% AI-gegenereerd) en{' '}
            <strong className="text-purple-300">AI Ondersteund</strong> (samenwerking tussen
            mens en AI). We zijn volledig transparant over welke tools zijn gebruikt.
          </p>
        </div>

        {aiSongs.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <div className="text-5xl mb-4" aria-hidden="true">🤖</div>
            <p className="text-lg font-medium">Nog geen AI-nummers gevonden</p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block">
              <RankingTable songs={aiSongs} caption="Nederlandse AI WK Top 25" />
            </div>
            {/* Mobile cards */}
            <div className="md:hidden grid grid-cols-2 gap-4">
              {aiSongs.map((song, index) => (
                <SongCard key={song.id} song={song} position={song.position ?? index + 1} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
