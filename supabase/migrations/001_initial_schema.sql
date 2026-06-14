-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enums
CREATE TYPE song_status AS ENUM ('pending', 'approved', 'rejected', 'hidden', 'archived');
CREATE TYPE ai_status AS ENUM ('volledig_ai', 'ai_ondersteund', 'geen_ai', 'onbekend');
CREATE TYPE artist_type AS ENUM ('bekende_artiest', 'onafhankelijke_artiest', 'supportersgroep', 'collectief', 'onbekend');
CREATE TYPE song_category AS ENUM ('wk_hit', 'ai_hit', 'supporters_hit', 'official');
CREATE TYPE admin_role AS ENUM ('admin', 'moderator');
CREATE TYPE submission_status AS ENUM ('pending', 'approved', 'rejected');

-- Songs table
CREATE TABLE songs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  artist_name TEXT NOT NULL,
  country_code TEXT NOT NULL DEFAULT 'NL',
  category song_category NOT NULL DEFAULT 'wk_hit',
  artist_type artist_type NOT NULL DEFAULT 'onbekend',
  ai_status ai_status NOT NULL DEFAULT 'onbekend',
  ai_tools TEXT[],
  description TEXT,
  release_date DATE,
  youtube_video_id TEXT,
  spotify_track_id TEXT,
  spotify_url TEXT,
  youtube_url TEXT,
  cover_url TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  status song_status NOT NULL DEFAULT 'approved',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Song AI details
CREATE TABLE song_ai_details (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  song_id UUID NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
  lyrics_written_by_human TEXT DEFAULT 'onbekend',
  music_generated_with_ai BOOLEAN,
  vocals_generated_with_ai BOOLEAN,
  artwork_generated_with_ai BOOLEAN,
  production_notes TEXT,
  declared_by_submitter BOOLEAN DEFAULT false,
  reviewed_by_admin BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- YouTube snapshots
CREATE TABLE youtube_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  song_id UUID NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
  views BIGINT NOT NULL DEFAULT 0,
  likes BIGINT NOT NULL DEFAULT 0,
  comments BIGINT NOT NULL DEFAULT 0,
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Spotify metadata
CREATE TABLE spotify_metadata (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  song_id UUID NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
  spotify_track_id TEXT,
  album_name TEXT,
  artist_name TEXT,
  cover_url TEXT,
  release_date DATE,
  preview_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ranking snapshots
CREATE TABLE ranking_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  song_id UUID NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
  ranking_type TEXT NOT NULL DEFAULT 'overall',
  country_code TEXT NOT NULL DEFAULT 'NL',
  position INTEGER NOT NULL,
  previous_position INTEGER,
  overall_score NUMERIC(5,2) DEFAULT 0,
  popularity_score NUMERIC(5,2) DEFAULT 0,
  trending_score NUMERIC(5,2) DEFAULT 0,
  engagement_score NUMERIC(5,2) DEFAULT 0,
  momentum_score NUMERIC(5,2) DEFAULT 0,
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Submissions
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  artist_name TEXT NOT NULL,
  email TEXT NOT NULL,
  country_code TEXT NOT NULL DEFAULT 'NL',
  youtube_url TEXT,
  spotify_url TEXT,
  category song_category,
  artist_type artist_type,
  ai_status ai_status,
  ai_tools TEXT[],
  lyrics_by_human TEXT,
  music_by_human TEXT,
  vocals_human_or_ai TEXT,
  description TEXT,
  is_official_release BOOLEAN DEFAULT false,
  declaration_accepted BOOLEAN NOT NULL DEFAULT false,
  status submission_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Admins
CREATE TABLE admins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  role admin_role NOT NULL DEFAULT 'moderator',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Audit logs
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID REFERENCES admins(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_songs_slug ON songs(slug);
CREATE INDEX idx_songs_country ON songs(country_code);
CREATE INDEX idx_songs_status ON songs(status);
CREATE INDEX idx_songs_ai_status ON songs(ai_status);
CREATE INDEX idx_songs_artist_type ON songs(artist_type);
CREATE INDEX idx_songs_release_date ON songs(release_date);
CREATE INDEX idx_youtube_snapshots_song_id ON youtube_snapshots(song_id);
CREATE INDEX idx_youtube_snapshots_recorded_at ON youtube_snapshots(recorded_at);
CREATE INDEX idx_ranking_snapshots_song_id ON ranking_snapshots(song_id);
CREATE INDEX idx_ranking_snapshots_type ON ranking_snapshots(ranking_type, country_code);
CREATE INDEX idx_ranking_snapshots_recorded_at ON ranking_snapshots(recorded_at);

-- Updated at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER songs_updated_at
  BEFORE UPDATE ON songs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
