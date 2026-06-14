import { NextRequest, NextResponse } from 'next/server'
import { MOCK_SONGS } from '@/lib/mock-data'

interface RouteContext {
  params: Promise<{ slug: string }>
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { slug } = await params

  if (!slug || typeof slug !== 'string') {
    return NextResponse.json({ error: 'Ongeldige slug' }, { status: 400 })
  }

  const song = MOCK_SONGS.find((s) => s.slug === slug && s.status === 'approved')

  if (!song) {
    return NextResponse.json(
      { error: 'Nummer niet gevonden', slug },
      { status: 404 }
    )
  }

  // In production: also fetch related data from Supabase
  // const { data: aiDetails } = await supabase
  //   .from('song_ai_details')
  //   .select('*')
  //   .eq('song_id', song.id)
  //   .single()
  //
  // const { data: snapshots } = await supabase
  //   .from('youtube_snapshots')
  //   .select('views, likes, comments, recorded_at')
  //   .eq('song_id', song.id)
  //   .order('recorded_at', { ascending: false })
  //   .limit(30)

  // Generate simulated trend data for the response
  const trendData = Array.from({ length: 8 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (7 - i) * 7)
    const fraction = (i + 1) / 8
    return {
      date: date.toISOString().split('T')[0],
      views: Math.round((song.latest_views ?? 100000) * fraction * (0.85 + Math.random() * 0.3)),
    }
  })

  return NextResponse.json(
    {
      data: {
        ...song,
        trend_data: trendData,
      },
      last_updated: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    }
  )
}
