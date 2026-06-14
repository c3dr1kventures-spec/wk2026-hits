import { NextRequest, NextResponse } from 'next/server'
import { MOCK_SONGS } from '@/lib/mock-data'

export const dynamic = 'force-dynamic'
export const maxDuration = 60 // seconds

interface UpdateResult {
  song_id: string
  title: string
  views: number
  likes: number
  comments: number
  updated: boolean
  error?: string
}

export async function GET(request: NextRequest) {
  // Validate cron secret to prevent unauthorized execution
  const cronSecret = process.env.CRON_SECRET
  const authHeader = request.headers.get('authorization')
  const secretHeader = request.headers.get('x-cron-secret')

  const providedSecret = authHeader?.replace('Bearer ', '') ?? secretHeader

  if (!cronSecret) {
    console.warn('[cron/update-stats] CRON_SECRET is not set — endpoint is unprotected!')
  } else if (providedSecret !== cronSecret) {
    return NextResponse.json(
      { error: 'Unauthorized — ongeldig cron secret' },
      { status: 401 }
    )
  }

  const startTime = Date.now()
  const results: UpdateResult[] = []

  // In production: fetch real YouTube stats for each song
  // const youtubeApiKey = process.env.YOUTUBE_API_KEY
  // for (const song of MOCK_SONGS) {
  //   if (!song.youtube_video_id) continue
  //   const url = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${song.youtube_video_id}&key=${youtubeApiKey}`
  //   const res = await fetch(url)
  //   const json = await res.json()
  //   const stats = json.items?.[0]?.statistics
  //   // Insert into youtube_snapshots table
  // }

  // Simulate stat updates
  for (const song of MOCK_SONGS) {
    if (!song.youtube_video_id) {
      results.push({
        song_id: song.id,
        title: song.title,
        views: 0,
        likes: 0,
        comments: 0,
        updated: false,
        error: 'Geen YouTube video ID',
      })
      continue
    }

    // Simulate slight random growth
    const growthFactor = 1 + (Math.random() * 0.02 - 0.005) // -0.5% to +2%
    const simulatedViews = Math.round((song.latest_views ?? 0) * growthFactor)
    const simulatedLikes = Math.round((song.latest_likes ?? 0) * growthFactor)
    const simulatedComments = Math.round((song.latest_comments ?? 0) * growthFactor)

    results.push({
      song_id: song.id,
      title: song.title,
      views: simulatedViews,
      likes: simulatedLikes,
      comments: simulatedComments,
      updated: true,
    })
  }

  const updated = results.filter((r) => r.updated).length
  const errors = results.filter((r) => !r.updated).length
  const durationMs = Date.now() - startTime

  console.log(`[cron/update-stats] Updated ${updated} songs, ${errors} errors in ${durationMs}ms`)

  return NextResponse.json({
    success: true,
    summary: {
      total: results.length,
      updated,
      errors,
      duration_ms: durationMs,
      timestamp: new Date().toISOString(),
    },
    results,
  })
}
