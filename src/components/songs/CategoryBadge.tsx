import { cn, getCategoryLabel } from '@/lib/utils'
import type { SongCategory } from '@/types'

interface CategoryBadgeProps {
  category: SongCategory
  size?: 'sm' | 'md'
  className?: string
}

const categoryStyles: Record<SongCategory, string> = {
  wk_hit: 'bg-orange-100 text-orange-800 border-orange-200',
  ai_hit: 'bg-purple-100 text-purple-800 border-purple-200',
  supporters_hit: 'bg-blue-100 text-blue-800 border-blue-200',
  official: 'bg-yellow-100 text-yellow-800 border-yellow-200',
}

const categoryIcons: Record<SongCategory, string> = {
  wk_hit: '⚽',
  ai_hit: '🤖',
  supporters_hit: '📣',
  official: '🏆',
}

export default function CategoryBadge({
  category,
  size = 'sm',
  className,
}: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium border rounded-full',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        categoryStyles[category],
        className
      )}
    >
      <span aria-hidden="true">{categoryIcons[category]}</span>
      {getCategoryLabel(category)}
    </span>
  )
}
