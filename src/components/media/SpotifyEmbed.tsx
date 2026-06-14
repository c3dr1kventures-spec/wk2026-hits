'use client'

import { cn } from '@/lib/utils'

interface SpotifyEmbedProps {
  trackId: string
  title?: string
  className?: string
  compact?: boolean
}

export default function SpotifyEmbed({
  trackId,
  title,
  className,
  compact = false,
}: SpotifyEmbedProps) {
  const height = compact ? 80 : 152
  const embedUrl = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`

  return (
    <div className={cn('w-full rounded-xl overflow-hidden', className)}>
      {title && (
        <p className="text-xs text-slate-500 mb-1.5 flex items-center gap-1">
          <span className="text-green-500">♪</span>
          {title} — luister op Spotify
        </p>
      )}
      <iframe
        src={embedUrl}
        width="100%"
        height={height}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title={title ? `Spotify: ${title}` : 'Spotify speler'}
        className="border-0 rounded-xl"
        style={{ borderRadius: '12px' }}
      />
    </div>
  )
}
