import { Eye, ThumbsUp, TrendingUp } from 'lucide-react'
import type { SongWithRanking } from '@/types'
import SongRow from '@/components/songs/SongRow'
import EmptyState from '@/components/ui/EmptyState'

interface RankingTableProps {
  songs: SongWithRanking[]
  caption?: string
}

export default function RankingTable({ songs, caption }: RankingTableProps) {
  if (songs.length === 0) {
    return (
      <EmptyState
        title="Geen nummers gevonden"
        description="Er zijn geen nummers die voldoen aan de geselecteerde filters. Probeer andere filteropties."
      />
    )
  }

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
      <table className="w-full text-left border-collapse min-w-[600px]" aria-label="WK 2026 Hits Ranglijst">
        {caption && <caption className="sr-only">{caption}</caption>}

        {/* Header */}
        <thead>
          <tr className="bg-blue-900 text-white text-xs uppercase tracking-wider">
            <th scope="col" className="py-3 pl-4 pr-2 w-16 text-center font-semibold">
              #
            </th>
            <th scope="col" className="py-3 px-2 font-semibold">
              Nummer
            </th>
            <th scope="col" className="py-3 px-2 font-semibold hidden md:table-cell">
              Categorie
            </th>
            <th scope="col" className="py-3 px-2 font-semibold text-right hidden sm:table-cell">
              <span className="flex items-center justify-end gap-1">
                <Eye size={13} aria-hidden="true" />
                Views
              </span>
            </th>
            <th scope="col" className="py-3 px-2 font-semibold text-right hidden sm:table-cell">
              <span className="flex items-center justify-end gap-1">
                <ThumbsUp size={13} aria-hidden="true" />
                Likes
              </span>
            </th>
            <th scope="col" className="py-3 pl-2 pr-4 font-semibold text-right">
              <span className="flex items-center justify-end gap-1">
                <TrendingUp size={13} aria-hidden="true" />
                Score
              </span>
            </th>
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y divide-slate-100">
          {songs.map((song, index) => (
            <SongRow
              key={song.id}
              song={song}
              position={song.position ?? index + 1}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
