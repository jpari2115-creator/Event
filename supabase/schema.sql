-- Malhaar 2025 Supabase Database Setup
-- Run this once in your Supabase Dashboard -> SQL Editor -> New Query -> Run

-- 1. Student profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  name text not null default '',
  college text not null default 'Miranda House',
  course text not null default '',
  phone text not null default '',
  pass_id text not null unique,
  updated_at timestamptz not null default now()
);

-- 2. Event registrations table
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  event_id text not null,
  event_title text not null,
  date_label text not null,
  venue text not null,
  image text not null default '',
  image_position text check (image_position in ('top', 'center')),
  entry_type text not null check (entry_type in ('individual', 'team')),
  participant_name text not null,
  college text not null,
  email text not null,
  phone text not null,
  team_count integer check (team_count is null or (team_count >= 2 and team_count <= 20)),
  team_members text,
  participation_id text not null,
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists idx_registrations_event_id on public.registrations (event_id);
create index if not exists idx_registrations_user_id on public.registrations (user_id);
create index if not exists idx_registrations_email on public.registrations (lower(email));
create index if not exists idx_registrations_created_at on public.registrations (created_at desc);

-- 3. Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.registrations enable row level security;

-- Helper function: owner check by authenticated JWT email
create or replace function public.is_malhaar_owner()
returns boolean
language sql
stable
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = 'jpari2115@gmail.com';
$$;

-- 4. Profiles policies
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_malhaar_owner());

drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id or public.is_malhaar_owner())
  with check (auth.uid() = id or public.is_malhaar_owner());

-- 5. Registrations policies
-- Participants can submit registrations (signed-in users bound to their own user_id)
drop policy if exists "Users create own registration" on public.registrations;
create policy "Users create own registration"
  on public.registrations for insert
  with check (auth.uid() = user_id or (auth.uid() is not null and user_id is null));

-- Participants read only their own rows; owner (jpari2115@gmail.com) reads all rows
drop policy if exists "Users read own or owner reads all" on public.registrations;
create policy "Users read own or owner reads all"
  on public.registrations for select
  using (
    public.is_malhaar_owner()
    or auth.uid() = user_id
  );

-- Participants update/cancel only their own rows; owner manages all rows
drop policy if exists "Users update own or owner updates all" on public.registrations;
create policy "Users update own or owner updates all"
  on public.registrations for update
  using (public.is_malhaar_owner() or auth.uid() = user_id)
  with check (public.is_malhaar_owner() or auth.uid() = user_id);

-- Participants delete only their own rows; owner deletes any row
drop policy if exists "Users delete own or owner deletes all" on public.registrations;
create policy "Users delete own or owner deletes all"
  on public.registrations for delete
  using (public.is_malhaar_owner() or auth.uid() = user_id);

-- 6. Table & function grants for signed-in users (required in Supabase projects with restricted default grants)
grant usage on schema public to anon, authenticated;
grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.registrations to authenticated;
grant execute on function public.is_malhaar_owner() to authenticated;
