import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// ─── Simple in-memory rate limiter ───
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_MAX = 3
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000 // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return true
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false
  }

  entry.count += 1
  return true
}

// ─── Validation schema (Zod v4 compatible) ───
const submissionSchema = z.object({
  title: z
    .string()
    .min(1, 'Titel mag niet leeg zijn')
    .max(200, 'Titel mag maximaal 200 tekens bevatten'),

  artist_name: z
    .string()
    .min(1, 'Artiestennaam mag niet leeg zijn')
    .max(200, 'Artiestennaam mag maximaal 200 tekens bevatten'),

  email: z.string().email('Voer een geldig e-mailadres in'),

  youtube_url: z
    .string()
    .url('YouTube URL moet een geldige URL zijn')
    .optional()
    .or(z.literal('')),

  spotify_url: z
    .string()
    .url('Spotify URL moet een geldige URL zijn')
    .optional()
    .or(z.literal('')),

  category: z
    .enum(['wk_hit', 'ai_hit', 'supporters_hit', 'official'])
    .optional(),

  artist_type: z
    .enum(['bekende_artiest', 'onafhankelijke_artiest', 'supportersgroep', 'collectief', 'onbekend'])
    .optional(),

  ai_status: z
    .enum(['volledig_ai', 'ai_ondersteund', 'geen_ai', 'onbekend'])
    .optional(),

  ai_tools: z.array(z.string().max(100)).max(10).optional(),

  description: z
    .string()
    .max(500, 'Omschrijving mag maximaal 500 tekens bevatten')
    .optional()
    .or(z.literal('')),

  declaration_accepted: z
    .boolean()
    .refine((v) => v === true, 'Je moet de verklaring accepteren om door te gaan'),
})

export async function POST(request: NextRequest) {
  // Rate limiting
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('x-real-ip') ??
    'unknown'

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      {
        error:
          'Te veel aanmeldingen. Je kunt maximaal 3 nummers per uur aanmelden. Probeer het later opnieuw.',
      },
      { status: 429 }
    )
  }

  // Parse body
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Ongeldig request format (geen geldige JSON)' }, { status: 400 })
  }

  // Validate
  const result = submissionSchema.safeParse(body)
  if (!result.success) {
    const issues = result.error.issues.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }))
    return NextResponse.json(
      { error: 'Validatiefout', details: issues },
      { status: 400 }
    )
  }

  const data = result.data

  // In production: insert to Supabase
  // const { error: dbError } = await supabase.from('submissions').insert({
  //   title: data.title,
  //   artist_name: data.artist_name,
  //   email: data.email,
  //   youtube_url: data.youtube_url || null,
  //   spotify_url: data.spotify_url || null,
  //   category: data.category ?? null,
  //   artist_type: data.artist_type ?? null,
  //   ai_status: data.ai_status ?? null,
  //   ai_tools: data.ai_tools ?? null,
  //   description: data.description || null,
  //   declaration_accepted: data.declaration_accepted,
  //   status: 'pending',
  // })

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 50))

  return NextResponse.json(
    {
      success: true,
      message: `Bedankt, ${data.artist_name}! Je aanmelding voor "${data.title}" is ontvangen. We beoordelen het zo snel mogelijk.`,
    },
    { status: 200 }
  )
}
