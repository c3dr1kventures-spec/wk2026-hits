import type { Metadata } from 'next'
import Link from 'next/link'
import SongCard from '@/components/songs/SongCard'
import { MOCK_SONGS } from '@/lib/mock-data'
import { formatNumber } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'WK 2026 Hits - Nederlandse WK Liedjes Ranglijst',
  description:
    'De centrale hitlijst voor Nederlandse WK 2026-liedjes. Ontdek AI-muziek, bekende artiesten en supportershymnes voor het Wereldkampioenschap 2026.',
}

export default async function HomePage() {
  const songs = MOCK_SONGS
  const top10 = songs.slice(0, 10)
  const stijgers = [...songs]
    .sort((a, b) => (b.position_change ?? 0) - (a.position_change ?? 0))
    .slice(0, 5)
  const aiHits = songs
    .filter((s) => s.category === 'ai_hit' || s.ai_status === 'volledig_ai')
    .slice(0, 3)
  const nieuw = [...songs]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 3)

  const totalViews = songs.reduce((acc, s) => acc + (s.latest_views ?? 0), 0)
  const totalAiSongs = songs.filter((s) => s.ai_status === 'volledig_ai' || s.ai_status === 'ai_ondersteund').length

  return (
    <div className="bg-slate-900 text-slate-100">
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-6xl mb-4" aria-hidden="true">⚽</div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Nederlandse{' '}
            <span className="text-orange-500">WK 2026</span>{' '}
            Hitlijst
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            De centrale plek voor alle Nederlandse WK-liedjes. Ontdek AI-muziek, bekende
            artiesten en supportershymnes voor het Wereldkampioenschap 2026.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/ranking"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-colors"
            >
              Bekijk Ranglijst
            </Link>
            <Link
              href="/aanmelden"
              className="border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold py-3 px-8 rounded-full transition-colors"
            >
              Jouw Hit Aanmelden
            </Link>
          </div>

          {/* Live stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">{songs.length}</div>
              <div className="text-sm text-slate-400 mt-1">Nummers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">{formatNumber(totalViews)}</div>
              <div className="text-sm text-slate-400 mt-1">Views</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">{totalAiSongs}</div>
              <div className="text-sm text-slate-400 mt-1">AI Nummers</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Top 10 ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">
            <span className="text-orange-500">#</span> Top 10 WK Hits
          </h2>
          <Link
            href="/ranking"
            className="text-orange-400 hover:text-orange-300 text-sm font-medium transition-colors"
          >
            Volledige ranglijst →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {top10.map((song) => (
            <SongCard key={song.id} song={song} position={song.position ?? 0} />
          ))}
        </div>
      </section>

      {/* ── Grootste Stijgers ── */}
      <section className="bg-slate-800 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">
              <span className="text-green-400">↑</span> Grootste Stijgers
            </h2>
            <Link
              href="/ranking/trending"
              className="text-orange-400 hover:text-orange-300 text-sm font-medium transition-colors"
            >
              Alle trending →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {stijgers.map((song) => (
              <SongCard key={song.id} song={song} position={song.position ?? 0} />
            ))}
          </div>
        </div>
      </section>

      {/* ── AI Hits ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">
              <span className="text-purple-400">🤖</span> AI Hits
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Volledig of gedeeltelijk met AI gecreëerde WK-nummers
            </p>
          </div>
          <Link
            href="/ranking/ai"
            className="text-orange-400 hover:text-orange-300 text-sm font-medium transition-colors"
          >
            Alle AI hits →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {aiHits.map((song) => (
            <SongCard key={song.id} song={song} position={song.position ?? 0} />
          ))}
        </div>
        <div className="mt-8 p-6 bg-purple-900/30 border border-purple-800/50 rounded-xl">
          <h3 className="font-bold text-purple-300 mb-2">Wat zijn AI Hits?</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            AI Hits zijn nummers waarbij kunstmatige intelligentie een rol heeft gespeeld in
            het creatieproces — van teksten schrijven tot volledige muziekproductie. We zijn
            transparant over welke AI-tools zijn gebruikt.
          </p>
        </div>
      </section>

      {/* ── Nieuw Binnengekomen ── */}
      <section className="bg-slate-800 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">
              <span className="text-blue-400">✨</span> Nieuw Binnengekomen
            </h2>
            <Link
              href="/ranking/nieuw"
              className="text-orange-400 hover:text-orange-300 text-sm font-medium transition-colors"
            >
              Alle nieuwe nummers →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {nieuw.map((song) => (
              <SongCard key={song.id} song={song} position={song.position ?? 0} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Hoe werkt het? ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-4">Hoe werkt de ranglijst?</h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          Onze ranglijst combineert meerdere factoren om de populairste WK 2026 nummers eerlijk
          te rangschikken.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-3xl mb-4" aria-hidden="true">📊</div>
            <h3 className="text-lg font-bold text-white mb-2">YouTube Statistieken</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We meten views, likes en comments op YouTube. Deze data wordt meerdere keren per
              dag bijgewerkt via de YouTube Data API.
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-3xl mb-4" aria-hidden="true">📈</div>
            <h3 className="text-lg font-bold text-white mb-2">Trending Score</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Naast totale populariteit meten we ook groei. Een nummer dat snel stijgt in
              views krijgt een hogere trending score en klimt sneller in de lijst.
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-3xl mb-4" aria-hidden="true">🤝</div>
            <h3 className="text-lg font-bold text-white mb-2">Community Engagement</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Reacties en interactie tellen mee. Een nummer met veel discussie en betrokkenheid
              krijgt een bonus in de engagement score.
            </p>
          </div>
        </div>
        <div className="text-center mt-8">
          <Link
            href="/ranking-uitleg"
            className="text-orange-400 hover:text-orange-300 text-sm font-medium underline transition-colors"
          >
            Lees de volledige uitleg van onze rankingformule →
          </Link>
        </div>
      </section>

      {/* ── CTA Aanmelden ── */}
      <section className="bg-gradient-to-r from-orange-600 to-orange-500 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-4xl mb-4" aria-hidden="true">🎵</div>
          <h2 className="text-3xl font-bold text-white mb-4">Heb jij een WK-nummer gemaakt?</h2>
          <p className="text-orange-100 mb-8 text-lg leading-relaxed">
            Meld je nummer aan voor de WK 2026 Hitlijst. Of je nu een professionele artiest
            bent, een onafhankelijke maker of een supportersgroep — iedereen is welkom!
          </p>
          <Link
            href="/aanmelden"
            className="inline-block bg-white text-orange-600 font-bold py-3 px-10 rounded-full hover:bg-orange-50 transition-colors text-lg"
          >
            Nummer Aanmelden
          </Link>
          <p className="text-orange-200 text-sm mt-4">
            Gratis en vrijblijvend. AI-nummers zijn van harte welkom.
          </p>
        </div>
      </section>
    </div>
  )
}
