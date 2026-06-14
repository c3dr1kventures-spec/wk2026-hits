import Image from 'next/image'
import Link from 'next/link'
import { Eye, ThumbsUp, CheckCircle, Flame } from 'lucide-react'
import { cn, formatNumber, getYouTubeThumbnail } from '@/lib/utils'
import type { SongWithRanking } from '@/types'
import CategoryBadge from './CategoryBadge'
import AIStatusBadge from './AIStatusBadge'
import PositionChange from './PositionChange'

interface SongRowProps {
  song: SongWithRanking
  position: number
  className?: string
}

function PositionCell({ position, change }: { position: number; change: number | null | undefined }) {
  return (
    <div className="flex flex-col items-center w-12 flex-shrink-0">
      <span
        className={cn(
          'text-lg font-bold',
          position === 1 && 'text-yellow-500',
          position === 2 && 'text-slate-400',
          position === 3 && 'text-amber-600',
          position > 3 && 'text-slate-700'
        )}
      >
        {position}
      </span>
      <PositionChange change={change} showNumber />
    </div>
  )
}

export default function SongRow({ song, position, className }: SongRowProps) {
  const thumbnailSrc =
    song.cover_url ??
    (song.youtube_video_id
      ? getYouTubeThumbnail(song.youtube_video_id, 'default')
      : `https://picsum.photos/seed/${song.id}/120/90`)

  const positionChange =
    song.position_change ??
    (song.previous_position != null && song.position != null
      ? song.previous_position - song.position
      : null)

  return (
    <tr
      className={cn(
        'border-b border-slate-100 hover:bg-blue-50/40 transition-colors duration-100 group',
        position <= 3 && 'bg-orange-50/30',
        className
      )}
    >
      {/* Position */}
      <td className="py-3 pl-4 pr-2 w-16">
        <PositionCell position={position} change={positionChange} />
      </td>

      {/* Thumbnail + title + artist */}
      <td className="py-3 px-2">
        <Link
          href={`/hit/${song.slug}`}
          className="flex items-center gap-3 group/link"
          aria-label={`${song.title} door ${song.artist_name}`}
        >
          {/* Thumbnail */}
          <div className="relative w-14 h-10 rounded overflow-hidden flex-shrink-0 bg-slate-200">
            <Image
              src={thumbnailSrc}
              alt=""
              fill
              className="object-cover"
              sizes="56px"
              unoptimized
            />
          </div>

          {/* Title + artist */}
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-900 text-sm truncate group-hover/link:text-blue-700 transition-colors">
                {song.title}
              </span>
              {song.is_featured && (
                <Flame size={13} className="text-orange-500 flex-shrink-0" aria-label="Uitgelicht" />
              )}
              {song.is_verified && (
                <CheckCircle size={13} className="text-blue-500 flex-shrink-0" aria-label="Geverifieerd" />
              )}
            </div>
            <span className="text-xs text-slate-500 truncate block">{song.artist_name}</span>
          </div>
        </Link>
      </td>

      {/* Badges */}
      <td className="py-3 px-2 hidden md:table-cell">
        <div className="flex flex-wrap gap-1">
          <CategoryBadge category={song.category} size="sm" />
          <AIStatusBadge status={song.ai_status} size="sm" showIcon={false} />
        </div>
      </td>

      {/* Views */}
      <td className="py-3 px-2 text-right hidden sm:table-cell">
        <span className="flex items-center justify-end gap-1 text-sm text-slate-600">
          <Eye size={13} aria-hidden="true" className="text-slate-400" />
          {song.latest_views != null ? formatNumber(song.latest_views) : '-'}
        </span>
      </td>

      {/* Likes */}
      <td className="py-3 px-2 text-right hidden sm:table-cell">
        <span className="flex items-center justify-end gap-1 text-sm text-slate-600">
          <ThumbsUp size={13} aria-hidden="true" className="text-slate-400" />
          {song.latest_likes != null ? formatNumber(song.latest_likes) : '-'}
        </span>
      </td>

      {/* Trending score */}
      <td className="py-3 pl-2 pr-4 text-right">
        <span
          className={cn(
            'inline-block font-bold text-sm tabular-nums',
            (song.trending_score ?? 0) >= 80 && 'text-orange-500',
            (song.trending_score ?? 0) >= 50 && (song.trending_score ?? 0) < 80 && 'text-blue-600',
            (song.trending_score ?? 0) < 50 && 'text-slate-500'
          )}
          title="Trending score"
        >
          {song.overall_score != null ? song.overall_score.toFixed(1) : '-'}
        </span>
      </td>
    </tr>
  )
}
