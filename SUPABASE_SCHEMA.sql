-- Run in Supabase SQL Editor. Keep this table private: no anon/authenticated policies.
create table if not exists public.sync_vaults (
  vault_hash text primary key check (length(vault_hash) = 64),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.sync_vaults enable row level security;
revoke all on public.sync_vaults from anon, authenticated;
-- Netlify Function uses SUPABASE_SERVICE_ROLE_KEY server-side only.

-- Optional anonymous player feedback. No account, email, Gamer ID or free-text comment is collected.
create table if not exists public.player_feedback (
  id bigint generated always as identity primary key,
  device text not null check (length(device) between 1 and 100),
  game text not null check (game in ('Free Fire', 'Free Fire MAX')),
  rating smallint not null check (rating between 1 and 5),
  result text not null check (result in ('Improved aim control', 'No noticeable change', 'Aim overshoots', 'Aim feels slow', 'Unstable / shaky')),
  game_version text null check (game_version is null or length(game_version) <= 40),
  attempts smallint null check (attempts is null or attempts between 1 and 500),
  headshots smallint null check (headshots is null or headshots between 0 and 500),
  created_at timestamptz not null default now(),
  constraint player_feedback_attempts_pair check ((attempts is null and headshots is null) or (attempts is not null and headshots is not null and headshots <= attempts))
);
alter table public.player_feedback enable row level security;
revoke all on public.player_feedback from anon, authenticated;
-- Only the Netlify Function using SUPABASE_SERVICE_ROLE_KEY can insert rows.
