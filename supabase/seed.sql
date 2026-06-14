-- =============================================================
-- DEMO DATA - VOLLEDIG FICTIEF - ALLEEN VOOR DEMONSTRATIE
-- Alle nummers, artiesten, statistieken zijn verzonnen
-- =============================================================

-- Insert songs
INSERT INTO songs (id, slug, title, artist_name, country_code, category, artist_type, ai_status, ai_tools, description, release_date, youtube_video_id, spotify_track_id, cover_url, is_verified, is_featured, status)
VALUES
  -- 1. AI hits
  (
    '11111111-1111-1111-1111-111111111001',
    'laat-de-leeuw-maar-brullen',
    'Laat de Leeuw maar Brullen',
    'c3dr1k',
    'NL',
    'ai_hit',
    'onafhankelijke_artiest',
    'volledig_ai',
    ARRAY['Suno', 'Midjourney'],
    'Een volledig AI-gegenereerde WK-anthem met een krachtige beat en oranje energie. Gemaakt door c3dr1k als experiment met Suno AI.',
    '2026-03-15',
    'xK2mNpQrVbE',
    '4uLU6hMCjMI3yobuV6klR1',
    'https://picsum.photos/seed/leeuw/300/300',
    true,
    true,
    'approved'
  ),
  (
    '11111111-1111-1111-1111-111111111002',
    'oranje-boven-de-wereld',
    'Oranje Boven de Wereld',
    'DeepBeat NL',
    'NL',
    'ai_hit',
    'onafhankelijke_artiest',
    'volledig_ai',
    ARRAY['Udio', 'ChatGPT', 'ElevenLabs'],
    'Een hypermoderne AI-productie met synthetische zang en AI-gegenereerde teksten over de Nederlandse glorie.',
    '2026-02-20',
    'aB3cD4eF5gH',
    '5vMw7xNpQsT2',
    'https://picsum.photos/seed/oranje/300/300',
    false,
    false,
    'approved'
  ),
  (
    '11111111-1111-1111-1111-111111111003',
    'goal-machine',
    'Goal Machine',
    'Synthwave Supporters',
    'NL',
    'ai_hit',
    'collectief',
    'ai_ondersteund',
    ARRAY['Suno', 'ChatGPT'],
    'AI-ondersteunde elektronische WK-banger met menselijke zang en AI-geproduceerde beats.',
    '2026-04-01',
    'rT8uI9oP0qW',
    '6wNx8yOpRtU3',
    'https://picsum.photos/seed/goal/300/300',
    false,
    false,
    'approved'
  ),

  -- 4-6: Bekende artiesten
  (
    '11111111-1111-1111-1111-111111111004',
    'nederland-wint',
    'Nederland Wint!',
    'De Toppers',
    'NL',
    'wk_hit',
    'bekende_artiest',
    'geen_ai',
    NULL,
    'De Toppers komen met hun WK-klassieker boordevol glitter, glamour en onuitputtelijk optimisme voor Oranje.',
    '2026-01-10',
    'sE6vF7wG8xI',
    '7xOy9zPqSuV4',
    'https://picsum.photos/seed/toppers/300/300',
    true,
    true,
    'approved'
  ),
  (
    '11111111-1111-1111-1111-111111111005',
    'kom-op-oranje',
    'Kom Op Oranje',
    'Marco Borsato',
    'NL',
    'official',
    'bekende_artiest',
    'geen_ai',
    NULL,
    'De meest geliefde Nederlandse artiest bezingt de liefde voor Oranje in een emotioneel WK-anthem.',
    '2026-01-25',
    'jK9lL0mM1nN',
    '8yPz0aQrTvW5',
    'https://picsum.photos/seed/borsato/300/300',
    true,
    true,
    'approved'
  ),
  (
    '11111111-1111-1111-1111-111111111006',
    'heel-holland-viert',
    'Heel Holland Viert',
    'Anouk',
    'NL',
    'wk_hit',
    'bekende_artiest',
    'geen_ai',
    NULL,
    'Anouk schopt het WK in gang met haar kenmerkende rauw rockgeluid gecombineerd met een onweerstaanbaar WK-refrein.',
    '2026-02-14',
    'oP2qR3sS4tT',
    '9zQa1bRsUwX6',
    'https://picsum.photos/seed/anouk/300/300',
    true,
    false,
    'approved'
  ),

  -- 7-9: Onafhankelijke artiesten
  (
    '11111111-1111-1111-1111-111111111007',
    'straat-van-oranje',
    'Straat van Oranje',
    'Joost Klein',
    'NL',
    'wk_hit',
    'onafhankelijke_artiest',
    'geen_ai',
    NULL,
    'Joost Klein levert een energieke indie-pop hymne voor de straten van Nederland tijdens het WK.',
    '2026-03-01',
    'uU5vV6wW7xX',
    'Aa2cCdDeEfF7',
    'https://picsum.photos/seed/joost/300/300',
    false,
    false,
    'approved'
  ),
  (
    '11111111-1111-1111-1111-111111111008',
    'wij-zijn-nederland',
    'Wij Zijn Nederland',
    'Famke Louise ft. Frenna',
    'NL',
    'wk_hit',
    'onafhankelijke_artiest',
    'geen_ai',
    NULL,
    'Famke en Frenna bundelen krachten in een urban-pop crossover met een krachtige boodschap over nationale trots.',
    '2026-03-20',
    'yY8zZ9aA0bB',
    'Bb3dDeEfFgG8',
    'https://picsum.photos/seed/famke/300/300',
    false,
    false,
    'approved'
  ),
  (
    '11111111-1111-1111-1111-111111111009',
    'vuur-in-de-nacht',
    'Vuur in de Nacht',
    'S10',
    'NL',
    'wk_hit',
    'onafhankelijke_artiest',
    'geen_ai',
    NULL,
    'S10 creëert een dromerige WK-ballade die kippenvel geeft bij elke luisterbeurt.',
    '2026-02-28',
    'cC1dD2eE3fF',
    'Cc4eEfFgGhH9',
    'https://picsum.photos/seed/s10/300/300',
    true,
    false,
    'approved'
  ),

  -- 10-12: Supportersgroepen
  (
    '11111111-1111-1111-1111-111111111010',
    'vak-z-anthem',
    'Vak Z Anthem',
    'Vak Z Supporters',
    'NL',
    'supporters_hit',
    'supportersgroep',
    'onbekend',
    NULL,
    'Het harde hart van het Ajax-supportersvak slaat mee in dit ruige stadionlied voor het WK 2026.',
    '2026-04-10',
    'gG4hH5iI6jJ',
    'Dd5fFgGhHiI0',
    'https://picsum.photos/seed/vakz/300/300',
    false,
    false,
    'approved'
  ),
  (
    '11111111-1111-1111-1111-111111111011',
    'ole-ole-oranje',
    'Olé Olé Oranje',
    'Holland Fanfare',
    'NL',
    'supporters_hit',
    'supportersgroep',
    'geen_ai',
    NULL,
    'Het klassieke WK-supporterslied in een moderne versie, uitgevoerd door de meest fanatieke oranje-fans.',
    '2026-04-05',
    'kK7lL8mM9nN',
    'Ee6gGhHiIjJ1',
    'https://picsum.photos/seed/fanfare/300/300',
    false,
    false,
    'approved'
  ),
  (
    '11111111-1111-1111-1111-111111111012',
    'de-wereld-is-oranje',
    'De Wereld is Oranje',
    'Oranjeclub Rotterdam',
    'NL',
    'supporters_hit',
    'supportersgroep',
    'onbekend',
    NULL,
    'De trouwe supporters van Rotterdam zingen mee in een anthem dat de hele wereld oranje kleurt.',
    '2026-04-15',
    'oO0pP1qQ2rR',
    'Ff7hHiIjJkK2',
    'https://picsum.photos/seed/rotterdam/300/300',
    false,
    false,
    'approved'
  );

-- YouTube snapshots (meerdere per nummer voor trending berekening)
-- Song 1: Laat de Leeuw maar Brullen - hoog trending
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111001', 120000, 8500, 320, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111001', 185000, 13200, 490, NOW() - INTERVAL '6 days'),
  ('11111111-1111-1111-1111-111111111001', 267000, 19800, 710, NOW() - INTERVAL '5 days'),
  ('11111111-1111-1111-1111-111111111001', 380000, 28100, 1020, NOW() - INTERVAL '4 days'),
  ('11111111-1111-1111-1111-111111111001', 520000, 38500, 1450, NOW() - INTERVAL '3 days'),
  ('11111111-1111-1111-1111-111111111001', 710000, 52300, 2100, NOW() - INTERVAL '2 days'),
  ('11111111-1111-1111-1111-111111111001', 980000, 72000, 3200, NOW() - INTERVAL '1 day'),
  ('11111111-1111-1111-1111-111111111001', 1250000, 91500, 4100, NOW());

-- Song 2: Oranje Boven de Wereld
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111002', 45000, 2100, 88, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111002', 62000, 2900, 112, NOW() - INTERVAL '5 days'),
  ('11111111-1111-1111-1111-111111111002', 89000, 4200, 165, NOW() - INTERVAL '3 days'),
  ('11111111-1111-1111-1111-111111111002', 134000, 6300, 241, NOW() - INTERVAL '1 day'),
  ('11111111-1111-1111-1111-111111111002', 178000, 8400, 312, NOW());

-- Song 3: Goal Machine
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111003', 23000, 890, 45, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111003', 38000, 1450, 78, NOW() - INTERVAL '4 days'),
  ('11111111-1111-1111-1111-111111111003', 67000, 2600, 134, NOW() - INTERVAL '2 days'),
  ('11111111-1111-1111-1111-111111111003', 95000, 3700, 189, NOW());

-- Song 4: Nederland Wint!
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111004', 890000, 45000, 8200, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111004', 1100000, 55000, 9800, NOW() - INTERVAL '5 days'),
  ('11111111-1111-1111-1111-111111111004', 1350000, 67000, 11500, NOW() - INTERVAL '3 days'),
  ('11111111-1111-1111-1111-111111111004', 1580000, 78000, 13200, NOW() - INTERVAL '1 day'),
  ('11111111-1111-1111-1111-111111111004', 1820000, 89500, 15100, NOW());

-- Song 5: Kom Op Oranje
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111005', 2100000, 98000, 18500, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111005', 2450000, 113000, 21200, NOW() - INTERVAL '5 days'),
  ('11111111-1111-1111-1111-111111111005', 2780000, 128000, 23800, NOW() - INTERVAL '3 days'),
  ('11111111-1111-1111-1111-111111111005', 3050000, 140000, 26100, NOW() - INTERVAL '1 day'),
  ('11111111-1111-1111-1111-111111111005', 3320000, 152000, 28400, NOW());

-- Song 6: Heel Holland Viert
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111006', 560000, 24000, 4200, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111006', 680000, 29000, 5100, NOW() - INTERVAL '4 days'),
  ('11111111-1111-1111-1111-111111111006', 810000, 34500, 6000, NOW() - INTERVAL '2 days'),
  ('11111111-1111-1111-1111-111111111006', 940000, 39800, 6900, NOW());

-- Song 7: Straat van Oranje
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111007', 78000, 4100, 320, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111007', 112000, 5900, 460, NOW() - INTERVAL '4 days'),
  ('11111111-1111-1111-1111-111111111007', 168000, 8900, 690, NOW() - INTERVAL '2 days'),
  ('11111111-1111-1111-1111-111111111007', 234000, 12400, 960, NOW());

-- Song 8: Wij Zijn Nederland
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111008', 145000, 7800, 580, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111008', 198000, 10600, 790, NOW() - INTERVAL '4 days'),
  ('11111111-1111-1111-1111-111111111008', 267000, 14200, 1050, NOW() - INTERVAL '2 days'),
  ('11111111-1111-1111-1111-111111111008', 345000, 18400, 1360, NOW());

-- Song 9: Vuur in de Nacht
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111009', 310000, 19500, 2100, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111009', 390000, 24400, 2600, NOW() - INTERVAL '4 days'),
  ('11111111-1111-1111-1111-111111111009', 480000, 30100, 3200, NOW() - INTERVAL '2 days'),
  ('11111111-1111-1111-1111-111111111009', 570000, 35600, 3800, NOW());

-- Song 10: Vak Z Anthem
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111010', 18000, 1200, 210, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111010', 29000, 1900, 340, NOW() - INTERVAL '3 days'),
  ('11111111-1111-1111-1111-111111111010', 45000, 2900, 520, NOW());

-- Song 11: Olé Olé Oranje
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111011', 34000, 1600, 180, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111011', 51000, 2400, 270, NOW() - INTERVAL '3 days'),
  ('11111111-1111-1111-1111-111111111011', 72000, 3400, 380, NOW());

-- Song 12: De Wereld is Oranje
INSERT INTO youtube_snapshots (song_id, views, likes, comments, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111012', 12000, 580, 95, NOW() - INTERVAL '7 days'),
  ('11111111-1111-1111-1111-111111111012', 19000, 920, 150, NOW() - INTERVAL '3 days'),
  ('11111111-1111-1111-1111-111111111012', 31000, 1500, 245, NOW());

-- Ranking snapshots (huidige ranglijst)
INSERT INTO ranking_snapshots (song_id, ranking_type, country_code, position, previous_position, overall_score, popularity_score, trending_score, engagement_score, momentum_score, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111005', 'overall', 'NL', 1, 1, 94.20, 96.50, 88.10, 92.30, 95.40, NOW()),
  ('11111111-1111-1111-1111-111111111001', 'overall', 'NL', 2, 5, 88.75, 72.30, 98.50, 85.20, 97.80, NOW()),
  ('11111111-1111-1111-1111-111111111004', 'overall', 'NL', 3, 2, 85.40, 88.70, 72.10, 87.50, 78.20, NOW()),
  ('11111111-1111-1111-1111-111111111006', 'overall', 'NL', 4, 3, 79.80, 81.20, 68.40, 79.10, 72.60, NOW()),
  ('11111111-1111-1111-1111-111111111009', 'overall', 'NL', 5, 6, 72.30, 74.50, 65.80, 80.20, 68.90, NOW()),
  ('11111111-1111-1111-1111-111111111008', 'overall', 'NL', 6, 7, 65.10, 66.80, 60.20, 68.40, 62.30, NOW()),
  ('11111111-1111-1111-1111-111111111007', 'overall', 'NL', 7, 8, 58.90, 59.20, 55.40, 61.80, 56.70, NOW()),
  ('11111111-1111-1111-1111-111111111002', 'overall', 'NL', 8, 9, 52.40, 48.30, 62.10, 50.70, 58.20, NOW()),
  ('11111111-1111-1111-1111-111111111003', 'overall', 'NL', 9, 10, 45.80, 41.20, 55.30, 44.10, 51.60, NOW()),
  ('11111111-1111-1111-1111-111111111011', 'overall', 'NL', 10, 11, 38.20, 35.60, 36.80, 40.50, 34.90, NOW()),
  ('11111111-1111-1111-1111-111111111010', 'overall', 'NL', 11, 12, 31.50, 28.90, 32.40, 33.70, 28.10, NOW()),
  ('11111111-1111-1111-1111-111111111012', 'overall', 'NL', 12, 4, 24.10, 22.40, 25.60, 26.30, 21.80, NOW());

-- AI category rankings
INSERT INTO ranking_snapshots (song_id, ranking_type, country_code, position, previous_position, overall_score, popularity_score, trending_score, engagement_score, momentum_score, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111001', 'ai_hit', 'NL', 1, 2, 88.75, 72.30, 98.50, 85.20, 97.80, NOW()),
  ('11111111-1111-1111-1111-111111111002', 'ai_hit', 'NL', 2, 1, 52.40, 48.30, 62.10, 50.70, 58.20, NOW()),
  ('11111111-1111-1111-1111-111111111003', 'ai_hit', 'NL', 3, 3, 45.80, 41.20, 55.30, 44.10, 51.60, NOW());

-- Supporters category rankings
INSERT INTO ranking_snapshots (song_id, ranking_type, country_code, position, previous_position, overall_score, recorded_at) VALUES
  ('11111111-1111-1111-1111-111111111011', 'supporters_hit', 'NL', 1, 1, 38.20, NOW()),
  ('11111111-1111-1111-1111-111111111010', 'supporters_hit', 'NL', 2, 2, 31.50, NOW()),
  ('11111111-1111-1111-1111-111111111012', 'supporters_hit', 'NL', 3, 3, 24.10, NOW());
