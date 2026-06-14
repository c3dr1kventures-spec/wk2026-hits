import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Eye, ThumbsUp, MessageCircle, CheckCircle, Calendar, TrendingUp, Award } from 'lucide-react'
import { MOCK_SONGS } from '@/lib/mock-data'
import { formatNumber, formatDate, getYouTubeThumbnail, getCategoryLabel, getAIStatusLabel, getArtistTypeLabel } from '@/lib/utils'
import YouTubeEmbed from '@/components/media/YouTubeEmbed'
import SpotifyEmbed from '@/components/media/SpotifyEmbed'
import CategoryBadge from '@/components/songs/CategoryBadge'
import AIStatusBadge from '@/components/songs/AIStatusBadge'
import ArtistTypeBadge from '@/components/songs/ArtistTypeBadge'
import PositionChange from '@/components/songs/PositionChange'
import TrendChart from '@/components/stats/TrendChart'
import SongCard from '@/components/songs/SongCard'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const song = MOCK_SONGS.find((s) => s.slug === slug)

  if (!song) {
    return { title: 'Nummer niet gevonden' }
  }

  const description =
    song.description ??
    `${song.title} door ${song.artist_name} — WK 2026 hit. Categorie: ${getCategoryLabel(song.category)}. AI Status: ${getAIStatusLabel(song.ai_status)}.`

  const imageUrl =
    song.cover_url ??
    (song.youtube_video_id
      ? getYouTubeThumbnail(song.youtube_video_id, 'hqdefault')
      : `https://picsum.photos/seed/${song.id}/1200/630`)

  return {
    title: `${song.title} - ${song.artist_name}`,
    description,
    openGraph: {
      title: `${song.title} - ${song.artist_name} | WK 2026 Hits`,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630 }],
      type: 'music.song',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${song.title} - ${song.artist_name}`,
      description,
      images: [imageUrl],
    },
  }
}

export function generateStaticParams() {
  return MOCK_SONGS.map((song) => ({ slug: song.slug }))
}

// Generate simulated weekly trend data
function generateTrendData(song: (typeof MOCK_SONGS)[0]) {
  const baseViews = song.latest_views ?? 100000
  const weeks = 8
  const data = []

  for (let i = weeks - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i * 7)
    const fraction = (weeks - i) / weeks
    const randomFactor = 0.85 + Math.random() * 0.3
    data.push({
      date: date.toISOString().split('T')[0],
      views: Math.round(baseViews * fraction * randomFactor),
    })
  }

  return data
}

export default async function HitPage({ params }: PageProps) {
  const { slug } = await params
  const song = MOCK_SONGS.find((s) => s.slug === slug)

  if (!song) {
    notFound()
  }

  const trendData = generateTrendData(song)
  const positionChange =
    song.position_change ??
    (song.previous_position != null && song.position != null
      ? song.previous_position - song.position
      : null)

  const similarSongs = MOCK_SONGS.filter(
    (s) => s.slug !== song.slug && s.category === song.category
  ).slice(0, 4)

  const coverSrc =
    song.cover_url ??
    (song.youtube_video_id
      ? getYouTubeThumbnail(song.youtube_video_id, 'hqdefault')
      : `https://picsum.photos/seed/${song.id}/600/600`)

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100">
      {/* ── Hero section ── */}
      <div className="bg-gradient-to-b from-blue-900 to-slate-900">
        <div className="max-w-6xl mx-auto px-4 py-10">
          {/* Breadcrumb */}
          <nav className="text-sm text-slate-400 mb-6 flex items-center gap-2" aria-label="Broodkruimel">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/ranking" className="hover:text-white transition-colors">Ranglijst</Link>
            <span>/</span>
            <span className="text-white">{song.title}</span>
          </nav>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Cover image */}
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <Image
                src={coverSrc}
                alt={`Cover van ${song.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 192px, 256px"
                unoptimized
                priority
              />
              {song.position != null && song.position <= 3 && (
                <div className="absolute top-3 left-3 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {song.position === 1 ? '🥇' : song.position === 2 ? '🥈' : '🥉'}
                </div>
              )}
            </div>

            {/* Song info */}
            <div className="flex-1 min-w-0">
              {/* Position */}
              {song.position != null && (
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl font-black text-orange-500">#{song.position}</span>
                  <PositionChange change={positionChange} showNumber />
                </div>
              )}

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
                {song.title}
              </h1>
              <div className="flex items-center gap-2 mb-4">
                <p className="text-xl text-slate-300">{song.artist_name}</p>
                {song.is_verified && (
                  <CheckCircle size={18} className="text-blue-400" aria-label="Geverifieerd" />
                )}
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <CategoryBadge category={song.category} />
                <AIStatusBadge status={song.ai_status} showIcon />
                <ArtistTypeBadge artistType={song.artist_type} />
                {song.is_featured && (
                  <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Uitgelicht
                  </span>
                )}
              </div>

              {/* Key stats */}
              <div className="grid grid-cols-3 gap-4">
                {song.latest_views != null && (
                  <div className="bg-slate-800/70 rounded-xl p-3 text-center">
                    <Eye size={16} className="mx-auto text-slate-400 mb-1" aria-hidden="true" />
                    <div className="text-lg font-bold text-white">{formatNumber(song.latest_views)}</div>
                    <div className="text-xs text-slate-400">Views</div>
                  </div>
                )}
                {song.latest_likes != null && (
                  <div className="bg-slate-800/70 rounded-xl p-3 text-center">
                    <ThumbsUp size={16} className="mx-auto text-slate-400 mb-1" aria-hidden="true" />
                    <div className="text-lg font-bold text-white">{formatNumber(song.latest_likes)}</div>
                    <div className="text-xs text-slate-400">Likes</div>
                  </div>
                )}
                {song.latest_comments != null && (
                  <div className="bg-slate-800/70 rounded-xl p-3 text-center">
                    <MessageCircle size={16} className="mx-auto text-slate-400 mb-1" aria-hidden="true" />
                    <div className="text-lg font-bold text-white">{formatNumber(song.latest_comments)}</div>
                    <div className="text-xs text-slate-400">Reacties</div>
                  </div>
                )}
              </div>

              {/* Release date */}
              {song.release_date && (
                <div className="flex items-center gap-2 mt-4 text-slate-400 text-sm">
                  <Calendar size={14} aria-hidden="true" />
                  <span>Uitgebracht op {formatDate(song.release_date)}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: media + description */}
          <div className="lg:col-span-2 space-y-8">
            {/* YouTube embed */}
            {song.youtube_video_id && (
              <section>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-red-500" aria-hidden="true">▶</span> YouTube Video
                </h2>
                <YouTubeEmbed videoId={song.youtube_video_id} title={`${song.title} - ${song.artist_name}`} />
              </section>
            )}

            {/* Spotify embed */}
            {song.spotify_track_id && (
              <section>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-green-500" aria-hidden="true">♫</span> Beluister op Spotify
                </h2>
                <SpotifyEmbed trackId={song.spotify_track_id} />
              </section>
            )}

            {/* Description */}
            {song.description && (
              <section className="bg-slate-800 rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-3">Over dit nummer</h2>
                <p className="text-slate-300 leading-relaxed">{song.description}</p>
              </section>
            )}

            {/* Trend chart */}
            <section className="bg-slate-800 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-orange-400" aria-hidden="true" />
                Views over tijd
              </h2>
              <TrendChart data={trendData} />
            </section>
          </div>

          {/* Right column: scores + AI info */}
          <div className="space-y-6">
            {/* Ranking scores */}
            <section className="bg-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Award size={17} className="text-orange-400" aria-hidden="true" />
                Scores
              </h2>
              <div className="space-y-3">
                {[
                  { label: 'Totaal score', value: song.overall_score, color: 'bg-orange-500' },
                  { label: 'Populariteit', value: song.popularity_score, color: 'bg-blue-500' },
                  { label: 'Trending', value: song.trending_score, color: 'bg-red-500' },
                  { label: 'Engagement', value: song.engagement_score, color: 'bg-green-500' },
                  { label: 'Momentum', value: song.momentum_score, color: 'bg-purple-500' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">{item.label}</span>
                      <span className="font-bold text-white">
                        {item.value != null ? item.value.toFixed(1) : '-'}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all`}
                        style={{ width: `${item.value ?? 0}%` }}
                        aria-label={`${item.label}: ${item.value?.toFixed(1) ?? 0}/100`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* AI transparency */}
            <section className="bg-slate-800 rounded-xl p-6 border border-purple-800/50">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-purple-400" aria-hidden="true">🤖</span> AI Transparantie
              </h2>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">AI Status</div>
                  <AIStatusBadge status={song.ai_status} showIcon />
                </div>
                {song.ai_tools && song.ai_tools.length > 0 && (
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Gebruikte AI Tools</div>
                    <div className="flex flex-wrap gap-2">
                      {song.ai_tools.map((tool) => (
                        <span
                          key={tool}
                          className="bg-purple-900/60 text-purple-300 text-xs font-medium px-2.5 py-1 rounded-full border border-purple-800/50"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {song.ai_status === 'geen_ai' && (
                  <p className="text-slate-400 text-sm">
                    Dit nummer is volledig door mensen gemaakt, zonder inzet van AI.
                  </p>
                )}
                {song.ai_status === 'onbekend' && (
                  <p className="text-slate-400 text-sm">
                    Het AI-gebruik voor dit nummer is (nog) niet bekend.
                  </p>
                )}
              </div>
            </section>

            {/* Song details */}
            <section className="bg-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Details</h2>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Artiest type</dt>
                  <dd>
                    <ArtistTypeBadge artistType={song.artist_type} />
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Categorie</dt>
                  <dd>
                    <CategoryBadge category={song.category} />
                  </dd>
                </div>
                {song.release_date && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Uitgebracht</dt>
                    <dd className="text-white">{formatDate(song.release_date)}</dd>
                  </div>
                )}
                {song.position != null && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Positie</dt>
                    <dd className="text-orange-400 font-bold">#{song.position}</dd>
                  </div>
                )}
                {song.previous_position != null && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Vorige positie</dt>
                    <dd className="text-white">#{song.previous_position}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Land</dt>
                  <dd className="text-white">{song.country_code}</dd>
                </div>
              </dl>
            </section>

            {/* External links */}
            <section className="bg-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Links</h2>
              <div className="flex flex-col gap-3">
                {song.youtube_video_id && (
                  <a
                    href={`https://www.youtube.com/watch?v=${song.youtube_video_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-red-600/20 hover:bg-red-600/30 border border-red-600/30 rounded-lg px-4 py-3 transition-colors text-sm font-medium text-red-300"
                  >
                    <span aria-hidden="true">▶</span> Bekijk op YouTube
                  </a>
                )}
                {song.spotify_track_id && (
                  <a
                    href={`https://open.spotify.com/track/${song.spotify_track_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-green-600/20 hover:bg-green-600/30 border border-green-600/30 rounded-lg px-4 py-3 transition-colors text-sm font-medium text-green-300"
                  >
                    <span aria-hidden="true">♫</span> Beluister op Spotify
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* ── Similar songs ── */}
        {similarSongs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-white mb-6">
              Vergelijkbare nummers — {getCategoryLabel(song.category)}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {similarSongs.map((similar) => (
                <SongCard key={similar.id} song={similar} position={similar.position ?? 0} />
              ))}
            </div>
          </section>
        )}

        {/* Back to ranking */}
        <div className="mt-12 text-center">
          <Link
            href="/ranking"
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium px-6 py-3 rounded-xl border border-slate-700 transition-colors"
          >
            ← Terug naar de volledige ranglijst
          </Link>
        </div>
      </div>
    </div>
  )
}
