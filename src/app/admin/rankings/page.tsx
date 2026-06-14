import type { Metadata } from 'next'
import Link from 'next/link'
import RankingTable from '@/components/ranking/RankingTable'
import { MOCK_SONGS } from '@/lib/mock-data'
import { formatNumber } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Rankings beheren',
}

export default function AdminRankingsPage() {
  const songs = [...MOCK_SONGS].sort((a, b) => (a.position ?? 999) - (b.position ?? 999))

  const top1 = songs[0]
  const highestTrending = [...MOCK_SONGS].sort((a, b) => (b.trending_score ?? 0) - (a.trending_score ?? 0))[0]
  const mostViews = [...MOCK_SONGS].sort((a, b) => (b.latest_views ?? 0) - (a.latest_views ?? 0))[0]

  return (
    <div className="p-8 text-slate-100">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Rankings</h1>
          <p className="text-slate-400 text-sm mt-1">Huidige ranglijst en statistieken</p>
        </div>
        <button
          type="button"
          className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          ↺ Herbereken nu
        </button>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {top1 && (
          <div className="bg-slate-800 rounded-xl border border-orange-500/30 p-5">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">🥇 #1 Positie</div>
            <div className="font-bold text-white">{top1.title}</div>
            <div className="text-slate-400 text-sm">{top1.artist_name}</div>
            <div className="text-orange-400 font-bold mt-1">{top1.overall_score?.toFixed(1)} punten</div>
          </div>
        )}
        {highestTrending && (
          <div className="bg-slate-800 rounded-xl border border-red-500/30 p-5">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">🔥 Hoogste Trending</div>
            <div className="font-bold text-white">{highestTrending.title}</div>
            <div className="text-slate-400 text-sm">{highestTrending.artist_name}</div>
            <div className="text-red-400 font-bold mt-1">{highestTrending.trending_score?.toFixed(1)} trending score</div>
          </div>
        )}
        {mostViews && (
          <div className="bg-slate-800 rounded-xl border border-blue-500/30 p-5">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">👁️ Meeste Views</div>
            <div className="font-bold text-white">{mostViews.title}</div>
            <div className="text-slate-400 text-sm">{mostViews.artist_name}</div>
            <div className="text-blue-400 font-bold mt-1">
              {mostViews.latest_views != null ? formatNumber(mostViews.latest_views) : '—'} views
            </div>
          </div>
        )}
      </div>

      {/* Category breakdown */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {(['wk_hit', 'ai_hit', 'supporters_hit', 'official'] as const).map((cat) => {
          const count = MOCK_SONGS.filter((s) => s.category === cat).length
          const labels: Record<string, string> = {
            wk_hit: 'WK Hits',
            ai_hit: 'AI Hits',
            supporters_hit: 'Supporters',
            official: 'Officieel',
          }
          return (
            <div key={cat} className="bg-slate-800 rounded-xl border border-slate-700 p-4 text-center">
              <div className="text-2xl font-bold text-white">{count}</div>
              <div className="text-slate-400 text-sm mt-1">{labels[cat]}</div>
            </div>
          )
        })}
      </div>

      {/* Ranking table */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">Volledige Ranglijst</h2>
          <Link
            href="/ranking"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-400 hover:text-orange-300 text-xs transition-colors"
          >
            Live bekijken ↗
          </Link>
        </div>
        <RankingTable songs={songs} caption="Admin - Volledige Ranglijst" />
      </div>
    </div>
  )
}
