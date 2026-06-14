import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Simulated in-memory submissions store (replace with Supabase in production)
type SubmissionStatus = 'pending' | 'approved' | 'rejected'

interface MockSubmission {
  id: string
  title: string
  artist_name: string
  email: string
  youtube_url: string | null
  spotify_url: string | null
  category: string | null
  artist_type: string | null
  ai_status: string | null
  ai_tools: string[] | null
  description: string | null
  status: SubmissionStatus
  created_at: string
}

const MOCK_SUBMISSIONS: MockSubmission[] = [
  {
    id: 'sub-001',
    title: 'Oranje Vlammen',
    artist_name: 'DJ Oranje',
    email: 'dj@oranje.nl',
    youtube_url: 'https://www.youtube.com/watch?v=example1',
    spotify_url: null,
    category: 'wk_hit',
    artist_type: 'onafhankelijke_artiest',
    ai_status: 'geen_ai',
    ai_tools: null,
    description: 'Een energieke WK-hit.',
    status: 'pending',
    created_at: '2026-06-10T14:30:00Z',
  },
  {
    id: 'sub-002',
    title: 'Nederland Gaat Door',
    artist_name: 'Synthify',
    email: 'synthify@example.com',
    youtube_url: 'https://www.youtube.com/watch?v=example2',
    spotify_url: null,
    category: 'ai_hit',
    artist_type: 'onafhankelijke_artiest',
    ai_status: 'volledig_ai',
    ai_tools: ['Suno', 'ChatGPT'],
    description: 'Volledig AI gegenereerd.',
    status: 'pending',
    created_at: '2026-06-11T09:15:00Z',
  },
  {
    id: 'sub-003',
    title: 'Wij Gaan Winnen',
    artist_name: 'FC Rotterdam Supporters',
    email: 'fcrotterdamsup@example.nl',
    youtube_url: null,
    spotify_url: null,
    category: 'supporters_hit',
    artist_type: 'supportersgroep',
    ai_status: 'geen_ai',
    ai_tools: null,
    description: 'Supporterslied.',
    status: 'pending',
    created_at: '2026-06-12T18:45:00Z',
  },
]

// GET /api/admin/submissions
export async function GET(request: NextRequest) {
  // In production: verify admin session/JWT here
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status') as SubmissionStatus | null
  const page = parseInt(searchParams.get('page') ?? '1', 10)
  const perPage = Math.min(parseInt(searchParams.get('per_page') ?? '20', 10), 100)

  let filtered = [...MOCK_SUBMISSIONS]

  if (status) {
    filtered = filtered.filter((s) => s.status === status)
  }

  const total = filtered.length
  const start = (page - 1) * perPage
  const paginated = filtered.slice(start, start + perPage)

  return NextResponse.json({
    data: paginated,
    count: paginated.length,
    total,
    page,
    per_page: perPage,
    total_pages: Math.ceil(total / perPage),
  })
}

// POST /api/admin/submissions — update submission status
const updateSchema = z.object({
  id: z.string().min(1, 'ID is verplicht'),
  status: z.enum(['pending', 'approved', 'rejected']),
  rejection_reason: z.string().max(500).optional(),
})

export async function POST(request: NextRequest) {
  // In production: verify admin session/JWT here

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Ongeldig JSON' }, { status: 400 })
  }

  const result = updateSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json(
      { error: 'Validatiefout', details: result.error.issues },
      { status: 400 }
    )
  }

  const { id, status } = result.data
  const submission = MOCK_SUBMISSIONS.find((s) => s.id === id)

  if (!submission) {
    return NextResponse.json({ error: `Aanmelding ${id} niet gevonden` }, { status: 404 })
  }

  // In production: update in Supabase
  // const { error } = await supabase
  //   .from('submissions')
  //   .update({ status, rejection_reason })
  //   .eq('id', id)

  submission.status = status

  return NextResponse.json({
    success: true,
    message: `Aanmelding "${submission.title}" is bijgewerkt naar status: ${status}`,
    data: submission,
  })
}
