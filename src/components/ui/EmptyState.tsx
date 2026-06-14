import type { ReactNode } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description?: string
  ctaLabel?: string
  ctaHref?: string
  ctaOnClick?: () => void
  className?: string
}

export default function EmptyState({
  icon,
  title,
  description,
  ctaLabel,
  ctaHref,
  ctaOnClick,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center py-16 px-6',
        'bg-slate-50 rounded-xl border border-slate-200',
        className
      )}
      role="status"
      aria-live="polite"
    >
      {/* Icon */}
      {icon ? (
        <div className="text-4xl mb-4 text-slate-300" aria-hidden="true">
          {icon}
        </div>
      ) : (
        <div className="text-5xl mb-4" aria-hidden="true">🔍</div>
      )}

      {/* Title */}
      <h3 className="text-base font-semibold text-slate-700 mb-2">{title}</h3>

      {/* Description */}
      {description && (
        <p className="text-sm text-slate-500 max-w-sm leading-relaxed mb-6">
          {description}
        </p>
      )}

      {/* CTA */}
      {ctaLabel && (
        <>
          {ctaHref ? (
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-colors"
            >
              {ctaLabel}
            </Link>
          ) : ctaOnClick ? (
            <button
              type="button"
              onClick={ctaOnClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-colors"
            >
              {ctaLabel}
            </button>
          ) : null}
        </>
      )}
    </div>
  )
}
