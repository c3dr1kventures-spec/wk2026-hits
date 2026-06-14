import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  icon: ReactNode
  value: string | number
  label: string
  sublabel?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  className?: string
  accentColor?: 'orange' | 'blue' | 'purple' | 'green'
}

const accentStyles = {
  orange: 'text-orange-500 bg-orange-50 border-orange-100',
  blue: 'text-blue-600 bg-blue-50 border-blue-100',
  purple: 'text-purple-600 bg-purple-50 border-purple-100',
  green: 'text-green-600 bg-green-50 border-green-100',
}

const trendStyles = {
  up: 'text-green-600',
  down: 'text-red-500',
  neutral: 'text-slate-400',
}

const trendIcons = {
  up: '↑',
  down: '↓',
  neutral: '→',
}

export default function StatsCard({
  icon,
  value,
  label,
  sublabel,
  trend,
  trendValue,
  className,
  accentColor = 'blue',
}: StatsCardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-slate-200 shadow-sm p-5',
        'flex items-start gap-4',
        className
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          'flex-shrink-0 w-11 h-11 rounded-xl border flex items-center justify-center text-xl',
          accentStyles[accentColor]
        )}
        aria-hidden="true"
      >
        {icon}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-2xl font-bold text-slate-900 tabular-nums">
            {value}
          </span>
          {trend && trendValue && (
            <span className={cn('text-xs font-semibold', trendStyles[trend])}>
              {trendIcons[trend]} {trendValue}
            </span>
          )}
        </div>
        <p className="text-sm font-medium text-slate-600 mt-0.5">{label}</p>
        {sublabel && (
          <p className="text-xs text-slate-400 mt-0.5">{sublabel}</p>
        )}
      </div>
    </div>
  )
}
