import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, parseISO } from 'date-fns'
import { nl } from 'date-fns/locale'
import type { SongCategory, AIStatus, ArtistType } from '@/types'

// ============================================================
// Tailwind class merging
// ============================================================

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

// ============================================================
// Number formatting
// ============================================================

export function formatNumber(n: number): string {
  if (n >= 1_000_000) {
    const val = n / 1_000_000
    return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)}M`
  }
  if (n >= 1_000) {
    const val = n / 1_000
    return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)}K`
  }
  return n.toLocaleString('nl-NL')
}

// ============================================================
// Date formatting (Dutch)
// ============================================================

export function formatDate(date: string | Date): string {
  try {
    const parsed = typeof date === 'string' ? parseISO(date) : date
    return format(parsed, 'd MMMM yyyy', { locale: nl })
  } catch {
    return String(date)
  }
}

export function formatDateShort(date: string | Date): string {
  try {
    const parsed = typeof date === 'string' ? parseISO(date) : date
    return format(parsed, 'd MMM yyyy', { locale: nl })
  } catch {
    return String(date)
  }
}

// ============================================================
// Slugify
// ============================================================

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // remove diacritics
    .replace(/[^a-z0-9\s-]/g, '')    // remove non-alphanumeric
    .trim()
    .replace(/\s+/g, '-')            // spaces to dashes
    .replace(/-+/g, '-')             // collapse consecutive dashes
}

// ============================================================
// YouTube
// ============================================================

export function getYouTubeThumbnail(
  videoId: string,
  quality: 'default' | 'hqdefault' | 'mqdefault' | 'sddefault' | 'maxresdefault' = 'hqdefault'
): string {
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`
}

export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`
}

// ============================================================
// Label helpers (Dutch)
// ============================================================

const CATEGORY_LABELS: Record<SongCategory, string> = {
  wk_hit: 'WK Hit',
  ai_hit: 'AI Hit',
  supporters_hit: 'Supporters Hit',
  official: 'Officieel',
}

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category as SongCategory] ?? category
}

const AI_STATUS_LABELS: Record<AIStatus, string> = {
  volledig_ai: 'Volledig AI',
  ai_ondersteund: 'AI Ondersteund',
  geen_ai: 'Geen AI',
  onbekend: 'Onbekend',
}

export function getAIStatusLabel(status: string): string {
  return AI_STATUS_LABELS[status as AIStatus] ?? status
}

const ARTIST_TYPE_LABELS: Record<ArtistType, string> = {
  bekende_artiest: 'Bekende Artiest',
  onafhankelijke_artiest: 'Onafhankelijke Artiest',
  supportersgroep: 'Supportersgroep',
  collectief: 'Collectief',
  onbekend: 'Onbekend',
}

export function getArtistTypeLabel(type: string): string {
  return ARTIST_TYPE_LABELS[type as ArtistType] ?? type
}

// ============================================================
// Score display
// ============================================================

export function formatScore(score: number): string {
  return score.toFixed(1)
}

export function formatPercentage(value: number): string {
  return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
}
