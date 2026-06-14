import Image from 'next/image'
import Link from 'next/link'
import { Eye, ThumbsUp, CheckCircle } from 'lucide-react'
import { cn, formatNumber, getYouTubeThumbnail } from '@/lib/utils'
import type { SongWithRanking } from '@/types'
import CategoryBadge from './CategoryBadge'
import AIStatusBadge from './AIStatusBadge'
import PositionChange from './PositionChange'

interface SongCardProps {
  song: SongWithRanking
  position: number
  className?: string
}

function PositionBadge({ position }: { position: number }) {
  const isTop3 = position <= 3
  const medals: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' }

  return (
    <div
      className={cn(
        'absolute top-2 left-2 z-10 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shadow-md',
        isTop3
          ? 'bg-orange-500 text-white'
          : 'bg-slate-900/80 text-white backdrop-blur-sm'
      )}
      aria-label={`Positie ${position}`}
    >
      {isTop3 ? medals[position] : position}
    </div>
  )
}

function CoverImage({
  song,
  title,
}: {
  song: SongWithRanking
  title: string
}) {
  const src =
    song.cover_url ??
    (song.youtube_video_id
      ? getYouTubeThumbnail(song.youtube_video_id)
      : `https://picsum.photos/seed/${song.id}/300/300`)

  return (
    <div className="relative aspect-square overflow-hidden bg-slate-800">
      <Image
        src={src}
        alt={`Cover van ${title}`}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        unoptimized
      />
    </div>
  )
}

export default function SongCard({ song, position, className }: SongCardProps) {
  const positionChange =
    song.position_change ??
    (song.previous_position != null && song.position != null
      ? song.previous_position - song.position
      : null)

  return (
    <Link
      href={`/hit/${song.slug}`}
      className={cn(
        'group relative flex flex-col bg-white rounded-xl shadow-sm border border-slate-200',
        'hover:shadow-md hover:border-blue-200 transition-all duration-200 overflow-hidden',
        className
      )}
      aria-label={`${song.title} door ${song.artist_name}, positie ${position}`}
    >
      {/* Cover + position badge */}
      <div className="relative">
        <PositionBadge position={position} />
        <CoverImage song={song} title={song.title} />

        {/* Position change overlay */}
        <div className="absolute top-2 right-2 z-10">
          <div className="bg-slate-900/70 backdrop-blur-sm rounded-md px-1.5 py-0.5">
            <PositionChange change={positionChange} showNumber />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        {/* Title + artist */}
        <div>
          <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 group-hover:text-blue-700 transition-colors">
            {song.title}
          </h3>
          <div className="flex items-center gap-1 mt-0.5">
            <p className="text-xs text-slate-500 truncate">{song.artist_name}</p>
            {song.is_verified && (
              <CheckCircle
                size={11}
                className="text-blue-500 flex-shrink-0"
                aria-label="Geverifieerd"
              />
            )}
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-1">
          <CategoryBadge category={song.category} size="sm" />
          <AIStatusBadge status={song.ai_status} size="sm" showIcon />
        </div>

        {/* Stats */}
        {(song.latest_views != null || song.latest_likes != null) && (
          <div className="flex items-center gap-3 text-xs text-slate-500 mt-auto pt-1 border-t border-slate-100">
            {song.latest_views != null && (
              <span className="flex items-center gap-1">
                <Eye size={11} aria-hidden="true" />
                {formatNumber(song.latest_views)}
              </span>
            )}
            {song.latest_likes != null && (
              <span className="flex items-center gap-1">
                <ThumbsUp size={11} aria-hidden="true" />
                {formatNumber(song.latest_likes)}
              </span>
            )}
            {song.trending_score != null && (
              <span className="ml-auto font-semibold text-orange-500">
                {song.trending_score.toFixed(0)}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
