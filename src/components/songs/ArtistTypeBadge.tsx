import { cn, getArtistTypeLabel } from '@/lib/utils'
import type { ArtistType } from '@/types'

interface ArtistTypeBadgeProps {
  artistType: ArtistType
  size?: 'sm' | 'md'
  className?: string
}

const typeStyles: Record<ArtistType, string> = {
  bekende_artiest: 'bg-amber-100 text-amber-800 border-amber-200',
  onafhankelijke_artiest: 'bg-teal-100 text-teal-800 border-teal-200',
  supportersgroep: 'bg-red-100 text-red-800 border-red-200',
  collectief: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  onbekend: 'bg-slate-100 text-slate-600 border-slate-200',
}

const typeIcons: Record<ArtistType, string> = {
  bekende_artiest: '⭐',
  onafhankelijke_artiest: '🎵',
  supportersgroep: '🏟️',
  collectief: '🎭',
  onbekend: '❓',
}

export default function ArtistTypeBadge({
  artistType,
  size = 'sm',
  className,
}: ArtistTypeBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium border rounded-full',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        typeStyles[artistType],
        className
      )}
    >
      <span aria-hidden="true">{typeIcons[artistType]}</span>
      {getArtistTypeLabel(artistType)}
    </span>
  )
}
