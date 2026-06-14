import type { Metadata } from 'next'
import type { AIStatus, ArtistType, SongCategory, SubmissionStatus } from '@/types'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Aanmeldingen',
}

interface MockSubmission {
  id: string
  title: string
  artist_name: string
  email: string
  youtube_url: string | null
  spotify_url: string | null
  category: SongCategory
  artist_type: ArtistType
  ai_status: AIStatus
  ai_tools: string[] | null
  description: string | null
  status: SubmissionStatus
  created_at: string
}

// Simulated pending submissions (in production would come from Supabase)
const MOCK_SUBMISSIONS: MockSubmission[] = [
  {
    id: 'sub-001',
    title: 'Oranje Vlammen',
    artist_name: 'DJ Oranje',
    email: 'dj@oranje.nl',
    youtube_url: 'https://www.youtube.com/watch?v=example1',
    spotify_url: null,
    category: 'wk_hit' as const,
    artist_type: 'onafhankelijke_artiest' as const,
    ai_status: 'geen_ai' as const,
    ai_tools: null,
    description: 'Een energieke WK-hit speciaal voor de fans op de tribunes.',
    status: 'pending' as const,
    created_at: '2026-06-10T14:30:00Z',
  },
  {
    id: 'sub-002',
    title: 'Nederland Gaat Door',
    artist_name: 'Synthify',
    email: 'synthify@example.com',
    youtube_url: 'https://www.youtube.com/watch?v=example2',
    spotify_url: 'https://open.spotify.com/track/example2',
    category: 'ai_hit' as const,
    artist_type: 'onafhankelijke_artiest' as const,
    ai_status: 'volledig_ai' as const,
    ai_tools: ['Suno', 'ChatGPT'],
    description: 'Volledig met Suno AI en ChatGPT gemaakt. Teksten door AI, beats door AI.',
    status: 'pending' as const,
    created_at: '2026-06-11T09:15:00Z',
  },
  {
    id: 'sub-003',
    title: 'Wij Gaan Winnen',
    artist_name: 'FC Rotterdam Supporters',
    email: 'fcrotterdamsup@example.nl',
    youtube_url: null,
    spotify_url: null,
    category: 'supporters_hit' as const,
    artist_type: 'supportersgroep' as const,
    ai_status: 'geen_ai' as const,
    ai_tools: null,
    description: 'Ons supporterslied voor WK 2026, gezongen door 200 supporters.',
    status: 'pending' as const,
    created_at: '2026-06-12T18:45:00Z',
  },
]

export default function AdminInzendingenPage() {
  return (
    <div className="p-8 text-slate-100">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Aanmeldingen</h1>
          <p className="text-slate-400 text-sm mt-1">
            {MOCK_SUBMISSIONS.length} openstaande aanmelding{MOCK_SUBMISSIONS.length !== 1 ? 'en' : ''}
          </p>
        </div>
        <div className="flex gap-3">
          <select className="bg-slate-800 border border-slate-600 text-slate-300 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
            <option value="pending">In behandeling</option>
            <option value="approved">Goedgekeurd</option>
            <option value="rejected">Afgewezen</option>
            <option value="">Alle</option>
          </select>
        </div>
      </div>

      {MOCK_SUBMISSIONS.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <div className="text-5xl mb-4" aria-hidden="true">📭</div>
          <p className="text-lg font-medium">Geen openstaande aanmeldingen</p>
        </div>
      ) : (
        <div className="space-y-4">
          {MOCK_SUBMISSIONS.map((sub) => (
            <div
              key={sub.id}
              className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden"
            >
              <div className="p-5">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-3">
                      <div>
                        <h3 className="font-bold text-white text-lg leading-tight">{sub.title}</h3>
                        <p className="text-slate-400 text-sm">{sub.artist_name}</p>
                        <p className="text-slate-500 text-xs mt-0.5">
                          📧 {sub.email} · Ingediend: {formatDate(sub.created_at)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      <span className="bg-slate-700 text-slate-300 px-2 py-1 rounded-full">
                        {sub.category}
                      </span>
                      <span className="bg-slate-700 text-slate-300 px-2 py-1 rounded-full">
                        {sub.artist_type}
                      </span>
                      <span className={`px-2 py-1 rounded-full font-medium ${
                        sub.ai_status === 'volledig_ai'
                          ? 'bg-purple-900/60 text-purple-300'
                          : sub.ai_status === 'ai_ondersteund'
                          ? 'bg-indigo-900/60 text-indigo-300'
                          : 'bg-slate-700 text-slate-400'
                      }`}>
                        {sub.ai_status === 'volledig_ai' ? 'Volledig AI' :
                         sub.ai_status === 'ai_ondersteund' ? 'AI Ondersteund' :
                         sub.ai_status === 'geen_ai' ? 'Geen AI' : 'Onbekend'}
                      </span>
                      {sub.ai_tools && sub.ai_tools.map((tool) => (
                        <span key={tool} className="bg-purple-900/40 text-purple-400 px-2 py-1 rounded-full">
                          {tool}
                        </span>
                      ))}
                    </div>

                    {sub.description && (
                      <p className="text-slate-400 text-sm mt-3 leading-relaxed line-clamp-2">
                        {sub.description}
                      </p>
                    )}

                    <div className="mt-3 flex gap-3 text-xs text-slate-500">
                      {sub.youtube_url && (
                        <a
                          href={sub.youtube_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          ▶ YouTube →
                        </a>
                      )}
                      {sub.spotify_url && (
                        <a
                          href={sub.spotify_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-400 hover:text-green-300 transition-colors"
                        >
                          ♫ Spotify →
                        </a>
                      )}
                      {!sub.youtube_url && !sub.spotify_url && (
                        <span className="text-orange-400">⚠ Geen links opgegeven</span>
                      )}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-row md:flex-col gap-2 md:min-w-32 flex-shrink-0">
                    <button
                      type="button"
                      className="flex-1 md:flex-none bg-green-600 hover:bg-green-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                      aria-label={`${sub.title} goedkeuren`}
                    >
                      ✓ Goedkeuren
                    </button>
                    <button
                      type="button"
                      className="flex-1 md:flex-none bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                      aria-label={`${sub.title} bewerken`}
                    >
                      ✎ Bewerken
                    </button>
                    <button
                      type="button"
                      className="flex-1 md:flex-none bg-red-900/60 hover:bg-red-900 text-red-400 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                      aria-label={`${sub.title} afwijzen`}
                    >
                      ✗ Afwijzen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
