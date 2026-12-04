create extension if not exists pgcrypto;
create table if not exists public.cambio_rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-HJKMNP-Z2-9]{5}$'),
  host_id uuid not null,
  status text not null default 'lobby' check (status in ('lobby','playing','results','closed')),
  players jsonb not null default '[]'::jsonb,
  state jsonb,
  version bigint not null default 0,
  round integer not null default 1,
  history jsonb not null default '[]'::jsonb,
  expires_at timestamptz not null default now() + interval '4 hours',
  updated_at timestamptz not null default now()
);
create index if not exists cambio_rooms_expiry_idx on public.cambio_rooms(expires_at);
alter table public.cambio_rooms enable row level security;
revoke all on public.cambio_rooms from anon, authenticated;
