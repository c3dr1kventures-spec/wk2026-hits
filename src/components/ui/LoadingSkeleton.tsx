import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
}

function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse bg-slate-200 rounded', className)}
      aria-hidden="true"
    />
  )
}

// ─────────────────────────────────────────────────────────────
// Row skeleton (for ranking table)
// ─────────────────────────────────────────────────────────────

export function SongRowSkeleton() {
  return (
    <tr className="border-b border-slate-100">
      {/* Position */}
      <td className="py-3 pl-4 pr-2 w-16">
        <div className="flex flex-col items-center gap-1">
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-3 w-8" />
        </div>
      </td>
      {/* Title + artist */}
      <td className="py-3 px-2">
        <div className="flex items-center gap-3">
          <Skeleton className="w-14 h-10 rounded" />
          <div className="flex flex-col gap-1.5 flex-1 min-w-0">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      </td>
      {/* Badges */}
      <td className="py-3 px-2 hidden md:table-cell">
        <div className="flex gap-1.5">
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-24 rounded-full" />
        </div>
      </td>
      {/* Views */}
      <td className="py-3 px-2 hidden sm:table-cell text-right">
        <Skeleton className="h-4 w-16 ml-auto" />
      </td>
      {/* Likes */}
      <td className="py-3 px-2 hidden sm:table-cell text-right">
        <Skeleton className="h-4 w-12 ml-auto" />
      </td>
      {/* Score */}
      <td className="py-3 pl-2 pr-4 text-right">
        <Skeleton className="h-5 w-10 ml-auto" />
      </td>
    </tr>
  )
}

// ─────────────────────────────────────────────────────────────
// Table skeleton
// ─────────────────────────────────────────────────────────────

interface RankingTableSkeletonProps {
  rows?: number
}

export function RankingTableSkeleton({ rows = 12 }: RankingTableSkeletonProps) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
      <table className="w-full text-left border-collapse min-w-[600px]" aria-label="Laden...">
        <thead>
          <tr className="bg-blue-900">
            <th className="py-3 pl-4 pr-2 w-16" />
            <th className="py-3 px-2">
              <Skeleton className="h-4 w-20 bg-blue-700" />
            </th>
            <th className="py-3 px-2 hidden md:table-cell">
              <Skeleton className="h-4 w-24 bg-blue-700" />
            </th>
            <th className="py-3 px-2 hidden sm:table-cell" />
            <th className="py-3 px-2 hidden sm:table-cell" />
            <th className="py-3 pl-2 pr-4" />
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <SongRowSkeleton key={i} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Card skeleton (for mobile / grid view)
// ─────────────────────────────────────────────────────────────

export function SongCardSkeleton() {
  return (
    <div className="flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Cover */}
      <Skeleton className="aspect-square w-full rounded-none" />
      {/* Content */}
      <div className="p-3 flex flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <div className="flex gap-1">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <div className="flex gap-3 pt-1 border-t border-slate-100 mt-auto">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-12" />
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Stats card skeleton
// ─────────────────────────────────────────────────────────────

export function StatsCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-start gap-4">
      <Skeleton className="w-11 h-11 rounded-xl flex-shrink-0" />
      <div className="flex flex-col gap-2 flex-1">
        <Skeleton className="h-7 w-24" />
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Generic / default export
// ─────────────────────────────────────────────────────────────

export default Skeleton
