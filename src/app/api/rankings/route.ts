import { NextRequest, NextResponse } from 'next/server'
import { MOCK_SONGS } from '@/lib/mock-data'
import type { SongCategory, AIStatus, ArtistType } from '@/types'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const category = searchParams.get('category')
  const aiStatus = searchParams.get('ai_status')
  const artistType = searchParams.get('artist_type')
  const limitParam = searchParams.get('limit')
  const sortBy = searchParams.get('sort_by') ?? 'position'

  let songs = [...MOCK_SONGS]

  // Filter by category
  if (category && category !== 'all') {
    songs = songs.filter((s) => s.category === (category as SongCategory))
  }

  // Filter by AI status
  if (aiStatus && aiStatus !== 'all') {
    songs = songs.filter((s) => s.ai_status === (aiStatus as AIStatus))
  }

  // Filter by artist type
  if (artistType && artistType !== 'all') {
    songs = songs.filter((s) => s.artist_type === (artistType as ArtistType))
  }

  // Only return approved songs
  songs = songs.filter((s) => s.status === 'approved')

  // Sort
  switch (sortBy) {
    case 'trending':
      songs.sort((a, b) => (b.trending_score ?? 0) - (a.trending_score ?? 0))
      break
    case 'views':
      songs.sort((a, b) => (b.latest_views ?? 0) - (a.latest_views ?? 0))
      break
    case 'newest':
      songs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      break
    case 'position':
    default:
      songs.sort((a, b) => (a.position ?? 999) - (b.position ?? 999))
  }

  // Apply limit
  const limit = limitParam ? Math.min(parseInt(limitParam, 10), 100) : undefined
  if (limit && !isNaN(limit)) {
    songs = songs.slice(0, limit)
  }

  return NextResponse.json(
    {
      data: songs,
      count: songs.length,
      filters: { category, ai_status: aiStatus, artist_type: artistType, sort_by: sortBy },
      last_updated: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    }
  )
}
