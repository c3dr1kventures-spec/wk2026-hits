'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'
import { cn, getYouTubeThumbnail } from '@/lib/utils'
import Image from 'next/image'

interface YouTubeEmbedProps {
  videoId: string
  title: string
  className?: string
  autoplay?: boolean
}

export default function YouTubeEmbed({
  videoId,
  title,
  className,
  autoplay = false,
}: YouTubeEmbedProps) {
  const [activated, setActivated] = useState(autoplay)
  const thumbnail = getYouTubeThumbnail(videoId, 'hqdefault')
  const embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1&enablejsapi=1`

  if (!activated) {
    return (
      <div
        className={cn(
          'relative aspect-video bg-slate-900 rounded-xl overflow-hidden cursor-pointer group',
          className
        )}
        onClick={() => setActivated(true)}
        role="button"
        tabIndex={0}
        aria-label={`Video afspelen: ${title}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setActivated(true)
          }
        }}
      >
        {/* Thumbnail */}
        <Image
          src={thumbnail}
          alt={`Thumbnail van ${title}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105 opacity-80"
          unoptimized
        />

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
            <Play size={28} fill="white" className="text-white ml-1" aria-hidden="true" />
          </div>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <p className="text-white text-sm font-medium line-clamp-2">{title}</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('relative aspect-video rounded-xl overflow-hidden shadow-lg', className)}>
      <iframe
        src={embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        className="absolute inset-0 w-full h-full border-0"
      />
    </div>
  )
}
