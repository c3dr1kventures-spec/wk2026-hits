import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PositionChangeProps {
  change: number | null | undefined
  className?: string
  showNumber?: boolean
}

export default function PositionChange({
  change,
  className,
  showNumber = true,
}: PositionChangeProps) {
  if (change === null || change === undefined || change === 0) {
    return (
      <span
        className={cn('inline-flex items-center gap-0.5 text-slate-400', className)}
        aria-label="Onveranderd"
        title="Onveranderd"
      >
        <Minus size={14} aria-hidden="true" />
        {showNumber && <span className="text-xs">-</span>}
      </span>
    )
  }

  if (change > 0) {
    return (
      <span
        className={cn('inline-flex items-center gap-0.5 text-green-500 font-semibold', className)}
        aria-label={`${change} posities gestegen`}
        title={`+${change} posities`}
      >
        <TrendingUp size={14} aria-hidden="true" />
        {showNumber && <span className="text-xs">+{change}</span>}
      </span>
    )
  }

  return (
    <span
      className={cn('inline-flex items-center gap-0.5 text-red-500 font-semibold', className)}
      aria-label={`${Math.abs(change)} posities gedaald`}
      title={`${change} posities`}
    >
      <TrendingDown size={14} aria-hidden="true" />
      {showNumber && <span className="text-xs">{change}</span>}
    </span>
  )
}
