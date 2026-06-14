import type { Metadata } from 'next'
import Link from 'next/link'
import StatsCard from '@/components/stats/StatsCard'
import { MOCK_SONGS, MOCK_SITE_STATS } from '@/lib/mock-data'
import { formatNumber, formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Dashboard',
}

export default function AdminDashboardPage() {
  const totalSongs = MOCK_SONGS.length
  const approvedSongs = MOCK_SONGS.filter((s) => s.status === 'approved').length
  const featuredSongs = MOCK_SONGS.filter((s) => s.is_featured).length
  const aiSongs = MOCK_SONGS.filter(
    (s) => s.ai_status === 'volledig_ai' || s.ai_status === 'ai_ondersteund'
  ).length
  const totalViews = MOCK_SONGS.reduce((acc, s) => acc + (s.latest_views ?? 0), 0)
  const totalLikes = MOCK_SONGS.reduce((acc, s) => acc + (s.latest_likes ?? 0), 0)

  // Simulated pending submissions
  const pendingSubmissions = 3

  const recentSongs = [...MOCK_SONGS]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5)

  return (
    <div className="p-8 text-slate-100">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">
          Bijgewerkt: {formatDate(MOCK_SITE_STATS.last_updated)}
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatsCard
          icon="🎵"
          value={totalSongs}
          label="Totaal nummers"
          sublabel={`${approvedSongs} goedgekeurd`}
          accentColor="blue"
        />
        <StatsCard
          icon="📬"
          value={pendingSubmissions}
          label="Openstaande aanmeldingen"
          sublabel="Wachten op beoordeling"
          accentColor="orange"
          trend={pendingSubmissions > 0 ? 'up' : 'neutral'}
          trendValue={pendingSubmissions > 0 ? 'Actie vereist' : undefined}
        />
        <StatsCard
          icon="👁️"
          value={formatNumber(totalViews)}
          label="Totaal views"
          sublabel="Alle nummers gecombineerd"
          accentColor="green"
        />
        <StatsCard
          icon="🤖"
          value={aiSongs}
          label="AI nummers"
          sublabel={`${((aiSongs / totalSongs) * 100).toFixed(0)}% van totaal`}
          accentColor="purple"
        />
      </div>

      {/* Secondary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatsCard icon="👍" value={formatNumber(totalLikes)} label="Totaal likes" accentColor="orange" />
        <StatsCard icon="⭐" value={featuredSongs} label="Uitgelichte nummers" accentColor="blue" />
        <StatsCard icon="✅" value={MOCK_SONGS.filter((s) => s.is_verified).length} label="Geverifieerde nummers" accentColor="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent songs */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="p-5 border-b border-slate-700 flex items-center justify-between">
            <h2 className="font-bold text-white">Recent Toegevoegd</h2>
            <Link href="/admin/nummers" className="text-orange-400 hover:text-orange-300 text-xs transition-colors">
              Alle nummers →
            </Link>
          </div>
          <ul className="divide-y divide-slate-700">
            {recentSongs.map((song) => (
              <li key={song.id} className="px-5 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-white text-sm font-medium truncate">{song.title}</p>
                  <p className="text-slate-400 text-xs truncate">{song.artist_name}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    song.status === 'approved'
                      ? 'bg-green-900/60 text-green-400'
                      : song.status === 'pending'
                      ? 'bg-orange-900/60 text-orange-400'
                      : 'bg-red-900/60 text-red-400'
                  }`}>
                    {song.status === 'approved' ? 'Goedgekeurd' : song.status === 'pending' ? 'In behandeling' : 'Afgewezen'}
                  </span>
                  <p className="text-slate-500 text-xs mt-1">{formatDate(song.created_at)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Quick links */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="p-5 border-b border-slate-700">
            <h2 className="font-bold text-white">Snelle acties</h2>
          </div>
          <div className="p-5 grid grid-cols-1 gap-3">
            <Link
              href="/admin/inzendingen"
              className="flex items-center gap-3 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 rounded-lg px-4 py-3 transition-colors"
            >
              <span className="text-orange-400 text-lg" aria-hidden="true">📬</span>
              <div>
                <div className="text-white font-medium text-sm">Aanmeldingen beoordelen</div>
                <div className="text-slate-400 text-xs">{pendingSubmissions} wachtend op actie</div>
              </div>
            </Link>
            <Link
              href="/admin/nummers"
              className="flex items-center gap-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-lg px-4 py-3 transition-colors"
            >
              <span className="text-blue-400 text-lg" aria-hidden="true">🎵</span>
              <div>
                <div className="text-white font-medium text-sm">Nummers beheren</div>
                <div className="text-slate-400 text-xs">{totalSongs} nummers in de database</div>
              </div>
            </Link>
            <Link
              href="/admin/rankings"
              className="flex items-center gap-3 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 rounded-lg px-4 py-3 transition-colors"
            >
              <span className="text-green-400 text-lg" aria-hidden="true">📊</span>
              <div>
                <div className="text-white font-medium text-sm">Ranking bekijken</div>
                <div className="text-slate-400 text-xs">Huidige ranglijst controleren</div>
              </div>
            </Link>
            <Link
              href="/admin/instellingen"
              className="flex items-center gap-3 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 rounded-lg px-4 py-3 transition-colors"
            >
              <span className="text-purple-400 text-lg" aria-hidden="true">⚙️</span>
              <div>
                <div className="text-white font-medium text-sm">Instellingen</div>
                <div className="text-slate-400 text-xs">Platform instellingen aanpassen</div>
              </div>
            </Link>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 transition-colors"
            >
              <span className="text-slate-300 text-lg" aria-hidden="true">🌐</span>
              <div>
                <div className="text-white font-medium text-sm">Website bekijken</div>
                <div className="text-slate-400 text-xs">Opent in nieuw tabblad</div>
              </div>
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
