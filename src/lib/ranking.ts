import type { YoutubeSnapshot } from '@/types'

// ============================================================
// Ranking formula:
//   30% views last 7 days (growth volume)
//   20% views last 24 hours (recency boost)
//   15% total views (logarithmic — prevents mega-artists from dominating)
//   15% percentage growth over 7 days
//   10% like ratio (likes / views)
//   5%  comment ratio (comments / views)
//   5%  freshness score (how recent the song is)
// ============================================================

const WEIGHTS = {
  views7d: 0.30,
  views24h: 0.20,
  totalViews: 0.15,
  percentageGrowth: 0.15,
  likeRatio: 0.10,
  commentRatio: 0.05,
  freshness: 0.05,
} as const

/**
 * Normalize a raw value to 0–100 range using min–max normalization.
 * Passing knownMax avoids needing a full dataset.
 */
export function normalizeScore(value: number, max: number, min = 0): number {
  if (max === min) return 0
  const clamped = Math.max(min, Math.min(max, value))
  return ((clamped - min) / (max - min)) * 100
}

/**
 * Logarithmic normalization for total views.
 * log10(1) = 0, log10(10M) ≈ 7 → maps 1..10_000_000 to 0..100
 */
function logNormalize(views: number, maxLog = 7): number {
  if (views <= 0) return 0
  const log = Math.log10(views)
  return Math.min(100, (log / maxLog) * 100)
}

/**
 * Freshness score: 100 if released today, decaying to 0 at 180 days.
 */
function freshnessScore(releaseDateStr: string | null | undefined): number {
  if (!releaseDateStr) return 50 // unknown → neutral
  const releaseDate = new Date(releaseDateStr)
  const now = new Date()
  const ageInDays = (now.getTime() - releaseDate.getTime()) / (1000 * 60 * 60 * 24)
  if (ageInDays < 0) return 100
  return Math.max(0, 100 - (ageInDays / 180) * 100)
}

/**
 * Get the snapshot closest to N hours/days ago.
 */
function getSnapshotAt(
  snapshots: YoutubeSnapshot[],
  msAgo: number
): YoutubeSnapshot | null {
  const targetTime = Date.now() - msAgo
  let closest: YoutubeSnapshot | null = null
  let closestDiff = Infinity

  for (const snap of snapshots) {
    const snapTime = new Date(snap.recorded_at).getTime()
    const diff = Math.abs(snapTime - targetTime)
    if (diff < closestDiff) {
      closestDiff = diff
      closest = snap
    }
  }
  return closest
}

export interface RankingScoreBreakdown {
  overallScore: number
  popularityScore: number
  trendingScore: number
  engagementScore: number
  momentumScore: number
  views7d: number
  views24h: number
  totalViews: number
  percentageGrowth: number
  likeRatio: number
  commentRatio: number
  freshness: number
}

/**
 * Main scoring function. Takes sorted snapshots for a single song
 * and returns a full score breakdown.
 *
 * For normalization we use realistic ceilings:
 *   - views7d: 2M views gained in a week → score 100
 *   - views24h: 500K views in a day → score 100
 *   - percentageGrowth: 1000% growth in 7 days → score 100
 *   - likeRatio: 15% like rate → score 100
 *   - commentRatio: 2% comment rate → score 100
 */
export function calculateScore(
  snapshots: YoutubeSnapshot[],
  releaseDateStr?: string | null
): RankingScoreBreakdown {
  if (snapshots.length === 0) {
    return {
      overallScore: 0,
      popularityScore: 0,
      trendingScore: 0,
      engagementScore: 0,
      momentumScore: 0,
      views7d: 0,
      views24h: 0,
      totalViews: 0,
      percentageGrowth: 0,
      likeRatio: 0,
      commentRatio: 0,
      freshness: freshnessScore(releaseDateStr),
    }
  }

  // Sort ascending by time
  const sorted = [...snapshots].sort(
    (a, b) => new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime()
  )

  const latest = sorted[sorted.length - 1]
  const totalViews = latest.views
  const totalLikes = latest.likes
  const totalComments = latest.comments

  // Views gained in last 7 days
  const snap7d = getSnapshotAt(sorted, 7 * 24 * 60 * 60 * 1000)
  const views7dRaw = snap7d ? Math.max(0, totalViews - snap7d.views) : totalViews

  // Views gained in last 24 hours
  const snap24h = getSnapshotAt(sorted, 24 * 60 * 60 * 1000)
  const views24hRaw = snap24h ? Math.max(0, totalViews - snap24h.views) : 0

  // Percentage growth (7 days)
  const baseViews7d = snap7d?.views ?? 0
  const percentageGrowthRaw =
    baseViews7d > 0 ? ((totalViews - baseViews7d) / baseViews7d) * 100 : 100

  // Ratios
  const likeRatioRaw = totalViews > 0 ? (totalLikes / totalViews) * 100 : 0
  const commentRatioRaw = totalViews > 0 ? (totalComments / totalViews) * 100 : 0

  // Freshness
  const freshnessRaw = freshnessScore(releaseDateStr)

  // --- Normalize each component to 0–100 ---
  const views7dScore = normalizeScore(views7dRaw, 2_000_000)
  const views24hScore = normalizeScore(views24hRaw, 500_000)
  const totalViewsScore = logNormalize(totalViews)
  const percentageGrowthScore = normalizeScore(percentageGrowthRaw, 1000)
  const likeRatioScore = normalizeScore(likeRatioRaw, 15)
  const commentRatioScore = normalizeScore(commentRatioRaw, 2)

  // --- Weighted overall score ---
  const overallScore =
    views7dScore * WEIGHTS.views7d +
    views24hScore * WEIGHTS.views24h +
    totalViewsScore * WEIGHTS.totalViews +
    percentageGrowthScore * WEIGHTS.percentageGrowth +
    likeRatioScore * WEIGHTS.likeRatio +
    commentRatioScore * WEIGHTS.commentRatio +
    freshnessRaw * WEIGHTS.freshness

  // --- Sub-scores for display ---
  const popularityScore = (totalViewsScore * 0.6 + likeRatioScore * 0.4)
  const trendingScore = (views24hScore * 0.5 + percentageGrowthScore * 0.5)
  const engagementScore = (likeRatioScore * 0.6 + commentRatioScore * 0.4)
  const momentumScore = (views7dScore * 0.5 + views24hScore * 0.3 + percentageGrowthScore * 0.2)

  return {
    overallScore: Math.round(overallScore * 100) / 100,
    popularityScore: Math.round(popularityScore * 100) / 100,
    trendingScore: Math.round(trendingScore * 100) / 100,
    engagementScore: Math.round(engagementScore * 100) / 100,
    momentumScore: Math.round(momentumScore * 100) / 100,
    views7d: views7dRaw,
    views24h: views24hRaw,
    totalViews,
    percentageGrowth: Math.round(percentageGrowthRaw * 10) / 10,
    likeRatio: Math.round(likeRatioRaw * 100) / 100,
    commentRatio: Math.round(commentRatioRaw * 100) / 100,
    freshness: Math.round(freshnessRaw * 10) / 10,
  }
}

/**
 * Standalone trending score (used for "Trending" tab).
 * Focuses on recent velocity.
 */
export function calculateTrendingScore(snapshots: YoutubeSnapshot[]): number {
  if (snapshots.length < 2) return 0

  const sorted = [...snapshots].sort(
    (a, b) => new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime()
  )

  const latest = sorted[sorted.length - 1]
  const snap24h = getSnapshotAt(sorted, 24 * 60 * 60 * 1000)
  const snap7d = getSnapshotAt(sorted, 7 * 24 * 60 * 60 * 1000)

  const views24h = snap24h ? Math.max(0, latest.views - snap24h.views) : 0
  const views7d = snap7d ? Math.max(0, latest.views - snap7d.views) : latest.views
  const baseViews = snap7d?.views ?? 1
  const growthPct = ((latest.views - baseViews) / baseViews) * 100

  const score =
    normalizeScore(views24h, 500_000) * 0.5 +
    normalizeScore(views7d, 2_000_000) * 0.3 +
    normalizeScore(growthPct, 1000) * 0.2

  return Math.round(score * 100) / 100
}
