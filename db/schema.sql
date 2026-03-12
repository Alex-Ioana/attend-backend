-- Attend schema draft v0
-- PostgreSQL-first, ORM-neutral baseline.

create extension if not exists pgcrypto;

create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists account_identifiers (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts(id) on delete cascade,
  identifier_type text not null check (identifier_type in ('email', 'phone')),
  identifier_value_normalized text not null,
  verified_at timestamptz null,
  created_at timestamptz not null default now(),
  unique (identifier_type, identifier_value_normalized)
);

create table if not exists auth_sessions (
  refresh_token text primary key,
  account_id uuid not null references accounts(id) on delete cascade,
  access_token text not null unique,
  access_token_expires_at timestamptz not null,
  refresh_token_expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_auth_sessions_account_id on auth_sessions (account_id);

create table if not exists public_profiles (
  account_id uuid primary key references accounts(id) on delete cascade,
  handle text not null unique,
  display_name text not null,
  bio text null,
  avatar_asset_key text null,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists memberships (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null unique references accounts(id) on delete cascade,
  plan_type text not null default 'member_basic',
  trial_started_at timestamptz null,
  trial_ends_at timestamptz null,
  subscription_status text not null default 'inactive',
  current_period_starts_at timestamptz null,
  current_period_ends_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists venues (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  status text not null default 'draft',
  city text null,
  country_code text null,
  challenge_rotation_seconds integer not null default 30,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists venue_admins (
  venue_id uuid not null references venues(id) on delete cascade,
  account_id uuid not null references accounts(id) on delete cascade,
  role text not null default 'admin',
  created_at timestamptz not null default now(),
  primary key (venue_id, account_id)
);

create table if not exists curator_roles (
  account_id uuid primary key references accounts(id) on delete cascade,
  curator_status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists qr_challenges (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references venues(id) on delete cascade,
  challenge_token_hash text not null unique,
  displayed_from timestamptz not null,
  displayed_until timestamptz not null,
  expires_at timestamptz not null,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table if not exists presence_claims (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts(id) on delete cascade,
  venue_id uuid not null,
  qr_challenge_id uuid null references qr_challenges(id) on delete restrict,
  challenge_token_hash text not null,
  device_fingerprint_hash text null,
  claim_status text not null default 'accepted',
  review_flags jsonb not null default '[]'::jsonb,
  claimed_at timestamptz not null default now()
);

create unique index if not exists idx_presence_claims_unique_member_challenge
  on presence_claims (account_id, challenge_token_hash);

create table if not exists perks (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references venues(id) on delete cascade,
  title text not null,
  rules_json jsonb not null default '{}'::jsonb,
  active_from timestamptz null,
  active_until timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists perk_redemptions (
  id uuid primary key default gen_random_uuid(),
  perk_id uuid not null references perks(id) on delete cascade,
  account_id uuid not null references accounts(id) on delete cascade,
  presence_claim_id uuid null references presence_claims(id) on delete set null,
  redemption_status text not null default 'accepted',
  redeemed_at timestamptz not null default now()
);

create table if not exists ephemeral_posts (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts(id) on delete cascade,
  venue_id uuid null references venues(id) on delete set null,
  body text not null,
  expires_at timestamptz not null,
  deleted_at timestamptz null,
  created_at timestamptz not null default now()
);

create table if not exists follower_edges (
  source_account_id uuid not null references accounts(id) on delete cascade,
  target_account_id uuid not null references accounts(id) on delete cascade,
  state text not null default 'active',
  created_at timestamptz not null default now(),
  primary key (source_account_id, target_account_id)
);

create table if not exists analytics_events (
  id uuid primary key default gen_random_uuid(),
  account_id uuid null references accounts(id) on delete set null,
  venue_id uuid null references venues(id) on delete set null,
  event_name text not null,
  event_properties_json jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now()
);

create table if not exists admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_account_id uuid null references accounts(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text not null,
  metadata_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
