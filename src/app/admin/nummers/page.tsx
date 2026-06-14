import type { Metadata } from 'next'
import Link from 'next/link'
import { MOCK_SONGS } from '@/lib/mock-data'
import { formatNumber, formatDate, getCategoryLabel, getAIStatusLabel } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Nummers beheren',
}

export default function AdminNummersPage() {
  const songs = [...MOCK_SONGS].sort((a, b) => (a.position ?? 999) - (b.position ?? 999))

  return (
    <div className="p-8 text-slate-100">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Nummers</h1>
          <p className="text-slate-400 text-sm mt-1">{songs.length} nummers in de database</p>
        </div>
        <div className="flex gap-3">
          <select className="bg-slate-800 border border-slate-600 text-slate-300 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
            <option value="">Alle categorieën</option>
            <option value="wk_hit">WK Hit</option>
            <option value="ai_hit">AI Hit</option>
            <option value="supporters_hit">Supporters Hit</option>
            <option value="official">Officieel</option>
          </select>
          <select className="bg-slate-800 border border-slate-600 text-slate-300 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
            <option value="approved">Goedgekeurd</option>
            <option value="pending">In behandeling</option>
            <option value="hidden">Verborgen</option>
          </select>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-700 text-left">
                <th className="px-4 py-3 text-slate-400 font-semibold w-10">#</th>
                <th className="px-4 py-3 text-slate-400 font-semibold">Nummer</th>
                <th className="px-4 py-3 text-slate-400 font-semibold">Categorie</th>
                <th className="px-4 py-3 text-slate-400 font-semibold">AI Status</th>
                <th className="px-4 py-3 text-slate-400 font-semibold text-right">Views</th>
                <th className="px-4 py-3 text-slate-400 font-semibold text-right">Score</th>
                <th className="px-4 py-3 text-slate-400 font-semibold">Status</th>
                <th className="px-4 py-3 text-slate-400 font-semibold">Datum</th>
                <th className="px-4 py-3 text-slate-400 font-semibold">Acties</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {songs.map((song) => (
                <tr key={song.id} className="hover:bg-slate-700/40 transition-colors">
                  <td className="px-4 py-3 text-slate-400 font-mono">{song.position ?? '—'}</td>
                  <td className="px-4 py-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium">{song.title}</span>
                        {song.is_verified && (
                          <span className="text-blue-400 text-xs" title="Geverifieerd">✓</span>
                        )}
                        {song.is_featured && (
                          <span className="text-orange-400 text-xs" title="Uitgelicht">⭐</span>
                        )}
                      </div>
                      <div className="text-slate-400 text-xs">{song.artist_name}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-slate-300 text-xs">{getCategoryLabel(song.category)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs ${
                      song.ai_status === 'volledig_ai'
                        ? 'text-purple-400'
                        : song.ai_status === 'ai_ondersteund'
                        ? 'text-indigo-400'
                        : 'text-slate-400'
                    }`}>
                      {getAIStatusLabel(song.ai_status)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-slate-300">
                    {song.latest_views != null ? formatNumber(song.latest_views) : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-orange-400">
                    {song.overall_score != null ? song.overall_score.toFixed(1) : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      song.status === 'approved'
                        ? 'bg-green-900/60 text-green-400'
                        : song.status === 'pending'
                        ? 'bg-orange-900/60 text-orange-400'
                        : 'bg-slate-700 text-slate-400'
                    }`}>
                      {song.status === 'approved' ? 'Live' : song.status === 'pending' ? 'In behandeling' : song.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs">
                    {formatDate(song.created_at)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/hit/${song.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 text-xs transition-colors"
                        title="Bekijk op site"
                      >
                        ↗
                      </Link>
                      <button
                        type="button"
                        className="text-slate-400 hover:text-white text-xs transition-colors"
                        title="Bewerken"
                      >
                        ✎
                      </button>
                      <button
                        type="button"
                        className="text-slate-400 hover:text-orange-400 text-xs transition-colors"
                        title={song.is_featured ? 'Uitgelicht verwijderen' : 'Uitlichten'}
                      >
                        {song.is_featured ? '★' : '☆'}
                      </button>
                      <button
                        type="button"
                        className="text-slate-400 hover:text-red-400 text-xs transition-colors"
                        title="Verbergen"
                      >
                        ○
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 text-slate-500 text-xs">
        {songs.length} nummers weergegeven · Data afkomstig uit mock-database
      </div>
    </div>
  )
}
