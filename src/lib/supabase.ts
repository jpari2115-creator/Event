import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { RegistrationRecord, UserProfile } from '../data/festivalData';

export const OWNER_EMAIL = 'jpari2115@gmail.com';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL ?? '').trim();
const supabaseKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  ''
).trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const SUPABASE_DASHBOARD_SQL_URL = supabaseUrl
  ? `https://supabase.com/dashboard/project/${supabaseUrl
      .replace(/^https?:\/\//, '')
      .split('.')[0]}/sql/new`
  : 'https://supabase.com/dashboard';

export interface DbRegistrationRow {
  id: string;
  user_id: string | null;
  event_id: string;
  event_title: string;
  date_label: string;
  venue: string;
  image: string;
  image_position: 'top' | 'center' | null;
  entry_type: 'individual' | 'team';
  participant_name: string;
  college: string;
  email: string;
  phone: string;
  team_count: number | null;
  team_members: string | null;
  participation_id: string;
  status: 'confirmed' | 'cancelled';
  created_at: string;
}

export function mapRowToRegistration(row: DbRegistrationRow): RegistrationRecord {
  return {
    id: row.id,
    eventId: row.event_id,
    eventTitle: row.event_title,
    dateLabel: row.date_label,
    venue: row.venue,
    image: row.image,
    imagePosition: row.image_position ?? undefined,
    entryType: row.entry_type,
    participantName: row.participant_name,
    college: row.college,
    email: row.email,
    phone: row.phone,
    teamCount: row.team_count ?? undefined,
    teamMembers: row.team_members ?? undefined,
    participationId: row.participation_id,
    status: row.status,
    createdAt: row.created_at,
  };
}

export function isTableMissingError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  const msg = (error.message ?? '').toLowerCase();
  return (
    error.code === '42P01' ||
    error.code === 'PGRST205' ||
    msg.includes('could not find the table') ||
    msg.includes('does not exist')
  );
}

export function isPermissionDeniedError(
  error: { code?: string; message?: string } | null
): boolean {
  if (!error) return false;
  const msg = (error.message ?? '').toLowerCase();
  return error.code === '42501' || msg.includes('permission denied');
}

export function isOwnerEmail(email: string | null | undefined): boolean {
  return (email ?? '').trim().toLowerCase() === OWNER_EMAIL;
}

export function generatePassId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `MH2025-${randomDigits}`;
}

export function escapeCsvCell(value: unknown): string {
  const raw = String(value ?? '');
  // Guard against spreadsheet formula injection
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function buildRegistrationsCsv(records: RegistrationRecord[]): string {
  const headers = [
    'Participation ID',
    'Status',
    'Event',
    'Entry Type',
    'Participant Name',
    'Gmail',
    'Phone',
    'College',
    'Team Count',
    'Team Members',
    'Venue',
    'Event Date',
    'Registered At',
  ];

  const rows = records.map((r) => [
    r.participationId,
    r.status ?? 'confirmed',
    r.eventTitle,
    r.entryType,
    r.participantName,
    r.email,
    r.phone,
    r.college,
    r.teamCount ?? 1,
    r.teamMembers ?? '',
    r.venue,
    r.dateLabel,
    r.createdAt,
  ]);

  return [headers, ...rows]
    .map((line) => line.map(escapeCsvCell).join(','))
    .join('\n');
}

export async function fetchProfileFromDb(userId: string): Promise<Partial<UserProfile> | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('name, college, course, email, phone, pass_id')
    .eq('id', userId)
    .maybeSingle();

  if (error || !data) return null;
  return {
    name: data.name || undefined,
    college: data.college || undefined,
    course: data.course || undefined,
    email: data.email || undefined,
    phone: data.phone || undefined,
    passId: data.pass_id || undefined,
  };
}

export async function upsertProfileInDb(
  userId: string,
  profile: UserProfile
): Promise<{ error: { code?: string; message?: string } | null }> {
  if (!supabase) return { error: null };
  const { error } = await supabase.from('profiles').upsert(
    {
      id: userId,
      email: profile.email.toLowerCase(),
      name: profile.name,
      college: profile.college,
      course: profile.course,
      phone: profile.phone,
      pass_id: profile.passId,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );
  return { error: error ? { code: error.code, message: error.message } : null };
}

export const SETUP_SQL_SNIPPET = `-- Run in Supabase Dashboard -> SQL Editor -> New Query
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

alter table public.profiles enable row level security;
alter table public.registrations enable row level security;

create or replace function public.is_malhaar_owner()
returns boolean language sql stable as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = 'jpari2115@gmail.com';
$$;

drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles for select
  using (auth.uid() = id or public.is_malhaar_owner());

drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile" on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles for update
  using (auth.uid() = id or public.is_malhaar_owner())
  with check (auth.uid() = id or public.is_malhaar_owner());

drop policy if exists "Users create own registration" on public.registrations;
create policy "Users create own registration" on public.registrations for insert
  with check (auth.uid() = user_id or (auth.uid() is not null and user_id is null));

drop policy if exists "Users read own or owner reads all" on public.registrations;
create policy "Users read own or owner reads all" on public.registrations for select
  using (public.is_malhaar_owner() or auth.uid() = user_id);

drop policy if exists "Users update own or owner updates all" on public.registrations;
create policy "Users update own or owner updates all" on public.registrations for update
  using (public.is_malhaar_owner() or auth.uid() = user_id)
  with check (public.is_malhaar_owner() or auth.uid() = user_id);

drop policy if exists "Users delete own or owner deletes all" on public.registrations;
create policy "Users delete own or owner deletes all" on public.registrations for delete
  using (public.is_malhaar_owner() or auth.uid() = user_id);

grant usage on schema public to anon, authenticated;
grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.registrations to authenticated;
grant execute on function public.is_malhaar_owner() to authenticated;`;
