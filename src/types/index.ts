// ============================================================
// Enums as TypeScript string unions
// ============================================================

export type SongStatus = 'pending' | 'approved' | 'rejected' | 'hidden' | 'archived'

export type AIStatus = 'volledig_ai' | 'ai_ondersteund' | 'geen_ai' | 'onbekend'

export type ArtistType =
  | 'bekende_artiest'
  | 'onafhankelijke_artiest'
  | 'supportersgroep'
  | 'collectief'
  | 'onbekend'

export type SongCategory = 'wk_hit' | 'ai_hit' | 'supporters_hit' | 'official'

export type AdminRole = 'admin' | 'moderator'

export type SubmissionStatus = 'pending' | 'approved' | 'rejected'

// ============================================================
// Core database types
// ============================================================

export interface Song {
  id: string
  slug: string
  title: string
  artist_name: string
  country_code: string
  category: SongCategory
  artist_type: ArtistType
  ai_status: AIStatus
  ai_tools: string[] | null
  description: string | null
  release_date: string | null
  youtube_video_id: string | null
  spotify_track_id: string | null
  spotify_url: string | null
  youtube_url: string | null
  cover_url: string | null
  is_verified: boolean
  is_featured: boolean
  status: SongStatus
  created_at: string
  updated_at: string
}

export interface SongAIDetails {
  id: string
  song_id: string
  lyrics_written_by_human: string | null
  music_generated_with_ai: boolean | null
  vocals_generated_with_ai: boolean | null
  artwork_generated_with_ai: boolean | null
  production_notes: string | null
  declared_by_submitter: boolean
  reviewed_by_admin: boolean
  created_at: string
}

export interface YoutubeSnapshot {
  id: string
  song_id: string
  views: number
  likes: number
  comments: number
  recorded_at: string
}

export interface SpotifyMetadata {
  id: string
  song_id: string
  spotify_track_id: string | null
  album_name: string | null
  artist_name: string | null
  cover_url: string | null
  release_date: string | null
  preview_url: string | null
  updated_at: string
}

export interface RankingSnapshot {
  id: string
  song_id: string
  ranking_type: string
  country_code: string
  position: number
  previous_position: number | null
  overall_score: number
  popularity_score: number
  trending_score: number
  engagement_score: number
  momentum_score: number
  recorded_at: string
}

export interface Submission {
  id: string
  title: string
  artist_name: string
  email: string
  country_code: string
  youtube_url: string | null
  spotify_url: string | null
  category: SongCategory | null
  artist_type: ArtistType | null
  ai_status: AIStatus | null
  ai_tools: string[] | null
  lyrics_by_human: string | null
  music_by_human: string | null
  vocals_human_or_ai: string | null
  description: string | null
  is_official_release: boolean
  declaration_accepted: boolean
  status: SubmissionStatus
  created_at: string
}

export interface Admin {
  id: string
  user_id: string
  role: AdminRole
  created_at: string
}

export interface AuditLog {
  id: string
  admin_id: string | null
  action: string
  entity_type: string
  entity_id: string | null
  metadata: Record<string, unknown> | null
  created_at: string
}

// ============================================================
// Composite / enriched types
// ============================================================

export interface SongWithDetails extends Song {
  ai_details?: SongAIDetails | null
  youtube_snapshots?: YoutubeSnapshot[]
  spotify_metadata?: SpotifyMetadata | null
  ranking_snapshots?: RankingSnapshot[]
}

export interface SongWithRanking extends Song {
  // Latest ranking snapshot data (optional — might not exist yet)
  position?: number
  previous_position?: number | null
  overall_score?: number
  popularity_score?: number
  trending_score?: number
  engagement_score?: number
  momentum_score?: number
  ranking_type?: string
  // Latest YouTube stats
  latest_views?: number
  latest_likes?: number
  latest_comments?: number
  // Calculated position change
  position_change?: number | null
}

// ============================================================
// Filter types
// ============================================================

export interface FilterOptions {
  category?: SongCategory | 'all'
  ai_status?: AIStatus | 'all'
  artist_type?: ArtistType | 'all'
  country_code?: string
  search?: string
  ranking_type?: string
  sort_by?: 'position' | 'trending' | 'views' | 'newest'
}

// ============================================================
// Form types
// ============================================================

export interface SubmissionFormData {
  title: string
  artist_name: string
  email: string
  youtube_url?: string
  spotify_url?: string
  category?: SongCategory
  artist_type?: ArtistType
  ai_status?: AIStatus
  ai_tools?: string[]
  description?: string
  declaration_accepted: boolean
}

// ============================================================
// API response types
// ============================================================

export interface ApiResponse<T> {
  data: T | null
  error: string | null
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  page: number
  per_page: number
  total_pages: number
}

// ============================================================
// Stats types
// ============================================================

export interface SiteStats {
  total_songs: number
  total_views: number
  total_ai_songs: number
  total_supporters_songs: number
  last_updated: string
}

export interface TrendData {
  date: string
  views: number
}
