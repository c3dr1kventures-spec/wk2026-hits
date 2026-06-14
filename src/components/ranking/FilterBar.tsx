'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback } from 'react'
import { cn } from '@/lib/utils'
import type { SongCategory, AIStatus, ArtistType } from '@/types'

// ─────────────────────────────────────────────────────────────
// Data definitions
// ─────────────────────────────────────────────────────────────

const CATEGORY_OPTIONS: { value: SongCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Alle' },
  { value: 'wk_hit', label: 'WK Hit' },
  { value: 'ai_hit', label: 'AI Hit' },
  { value: 'supporters_hit', label: 'Supporters' },
  { value: 'official', label: 'Officieel' },
]

const AI_STATUS_OPTIONS: { value: AIStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'Alle' },
  { value: 'volledig_ai', label: 'Volledig AI' },
  { value: 'ai_ondersteund', label: 'AI Ondersteund' },
  { value: 'geen_ai', label: 'Geen AI' },
]

const ARTIST_TYPE_OPTIONS: { value: ArtistType | 'all'; label: string }[] = [
  { value: 'all', label: 'Alle' },
  { value: 'bekende_artiest', label: 'Bekend' },
  { value: 'onafhankelijke_artiest', label: 'Onafhankelijk' },
  { value: 'supportersgroep', label: 'Supportersgroep' },
  { value: 'collectief', label: 'Collectief' },
]

// ─────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────

interface FilterGroupProps<T extends string> {
  label: string
  paramKey: string
  options: { value: T; label: string }[]
  currentValue: string
  onChange: (key: string, value: string) => void
}

function FilterGroup<T extends string>({
  label,
  paramKey,
  options,
  currentValue,
  onChange,
}: FilterGroupProps<T>) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-1">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const isActive = currentValue === opt.value || (opt.value === 'all' && !currentValue)
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(paramKey, opt.value === 'all' ? '' : opt.value)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 border',
                isActive
                  ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
              )}
              aria-pressed={isActive}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────

interface FilterBarProps {
  className?: string
}

export default function FilterBar({ className }: FilterBarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleChange = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      // Reset page when filters change
      params.delete('page')
      router.push(`${pathname}?${params.toString()}`, { scroll: false })
    },
    [router, pathname, searchParams]
  )

  const handleReset = useCallback(() => {
    router.push(pathname, { scroll: false })
  }, [router, pathname])

  const hasActiveFilters =
    searchParams.has('category') ||
    searchParams.has('ai_status') ||
    searchParams.has('artist_type')

  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-slate-200 shadow-sm p-4',
        className
      )}
      aria-label="Filteropties"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Filteren</h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-blue-600 hover:text-blue-800 underline transition-colors"
            >
              Filters wissen
            </button>
          )}
        </div>

        <FilterGroup
          label="Categorie"
          paramKey="category"
          options={CATEGORY_OPTIONS}
          currentValue={searchParams.get('category') ?? 'all'}
          onChange={handleChange}
        />

        <FilterGroup
          label="AI Status"
          paramKey="ai_status"
          options={AI_STATUS_OPTIONS}
          currentValue={searchParams.get('ai_status') ?? 'all'}
          onChange={handleChange}
        />

        <FilterGroup
          label="Artiest Type"
          paramKey="artist_type"
          options={ARTIST_TYPE_OPTIONS}
          currentValue={searchParams.get('artist_type') ?? 'all'}
          onChange={handleChange}
        />
      </div>
    </div>
  )
}
