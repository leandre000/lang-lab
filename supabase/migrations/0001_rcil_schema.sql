-- RCIL (Research Companionship and Intelligence Lab) Schema
-- Run in Supabase SQL Editor or via `supabase db push`

create extension if not exists "pgcrypto";

-- 1. Enums
do $$ begin
  create type public.user_role as enum ('student', 'companion', 'university', 'researcher', 'funder', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.user_status as enum ('active', 'suspended');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.application_type as enum ('companion', 'university', 'research', 'student', 'data_request', 'pledge');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.application_status as enum ('new', 'in_review', 'accepted', 'waitlisted', 'rejected');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.session_mode as enum ('remote', 'in_person');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.feedback_status as enum ('new', 'read', 'actioned');
exception when duplicate_object then null; end $$;

-- 2. Tables
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null unique,
  phone text default '',
  role public.user_role not null default 'student',
  university text default '',
  faculty text default '',
  year text default '',
  status public.user_status not null default 'active',
  notify_email boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  type public.application_type not null,
  applicant_id uuid references public.profiles(id) on delete set null,
  applicant_email text not null,
  payload jsonb not null default '{}'::jsonb,
  status public.application_status not null default 'new',
  assigned_to uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.application_notes (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.cohorts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  university text not null,
  faculty text not null default '',
  status text not null default 'active',
  start_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.cohort_members (
  id uuid primary key default gen_random_uuid(),
  cohort_id uuid references public.cohorts(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete set null,
  display_name text not null,
  faculty text not null default '',
  university text not null default '',
  quote text not null default '',
  photo_url text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  cohort_id uuid not null references public.cohorts(id) on delete cascade,
  companion_id uuid references public.profiles(id) on delete set null,
  starts_at timestamptz not null,
  mode public.session_mode not null default 'in_person',
  location_or_link text not null default '',
  notes text default '',
  reminder_sent boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  session_id uuid not null references public.sessions(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  present boolean not null default false,
  primary key (session_id, student_id)
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  file_path text,
  title text not null,
  text_extract text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_reviews (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.documents(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  flags jsonb not null default '[]'::jsonb,
  tokens_used integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references public.ai_reviews(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  tokens_used integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text not null,
  body text not null default '',
  image_url text,
  published_at timestamptz,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  from_role text not null,
  message text not null,
  email text,
  status public.feedback_status not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity text not null,
  entity_id text not null,
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.rate_limits (
  key text primary key,
  count integer not null default 1,
  reset_at timestamptz not null
);

-- Indexes
create index if not exists idx_applications_email on public.applications(lower(applicant_email));
create index if not exists idx_applications_status on public.applications(status);
create index if not exists idx_applications_type on public.applications(type);
create index if not exists idx_sessions_starts_at on public.sessions(starts_at);
create index if not exists idx_ai_reviews_owner on public.ai_reviews(owner_id, created_at desc);

-- Updated_at trigger for applications
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_applications_updated_at on public.applications;
create trigger trg_applications_updated_at
  before update on public.applications
  for each row execute function public.touch_updated_at();

-- Helper: Role check (security definer so RLS policies don't recurse)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and status = 'active'
  );
$$;

create or replace function public.is_companion()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'companion' and status = 'active'
  );
$$;

-- Trigger: Create profile on auth.users insert and link prior applications by email
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role public.user_role := 'student';
begin
  if new.raw_user_meta_data ? 'role' then
    begin
      v_role := (new.raw_user_meta_data ->> 'role')::public.user_role;
    exception when others then
      v_role := 'student';
    end;
  end if;

  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    lower(new.email),
    v_role
  )
  on conflict (id) do update set email = excluded.email;

  update public.applications
  set applicant_id = new.id
  where lower(applicant_email) = lower(new.email)
    and applicant_id is null;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. Enable RLS on every table
alter table public.profiles enable row level security;
alter table public.applications enable row level security;
alter table public.application_notes enable row level security;
alter table public.cohorts enable row level security;
alter table public.cohort_members enable row level security;
alter table public.sessions enable row level security;
alter table public.attendance enable row level security;
alter table public.documents enable row level security;
alter table public.ai_reviews enable row level security;
alter table public.ai_messages enable row level security;
alter table public.posts enable row level security;
alter table public.feedback enable row level security;
alter table public.audit_log enable row level security;
alter table public.site_settings enable row level security;
alter table public.rate_limits enable row level security;

-- 4. RLS Policies

-- profiles
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

create policy "profiles_update_own_or_admin" on public.profiles
  for update using (id = auth.uid() or public.is_admin())
  with check (
    (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()))
    or public.is_admin()
  );

create policy "profiles_companion_view_cohort_students" on public.profiles
  for select using (
    public.is_companion() and exists (
      select 1 from public.cohort_members cm
      join public.sessions s on s.cohort_id = cm.cohort_id
      where cm.profile_id = profiles.id and s.companion_id = auth.uid()
    )
  );

-- applications (public inserts go via server route using service role)
create policy "applications_select_own_or_admin" on public.applications
  for select using (applicant_id = auth.uid() or public.is_admin());

create policy "applications_admin_all" on public.applications
  for all using (public.is_admin()) with check (public.is_admin());

-- application_notes
create policy "application_notes_admin_all" on public.application_notes
  for all using (public.is_admin()) with check (public.is_admin());

-- cohorts
create policy "cohorts_select_authenticated" on public.cohorts
  for select using (auth.role() = 'authenticated' or public.is_admin());

create policy "cohorts_admin_all" on public.cohorts
  for all using (public.is_admin()) with check (public.is_admin());

-- cohort_members (public can read published Ambassadors to Ripple)
create policy "cohort_members_public_published" on public.cohort_members
  for select using (published = true or profile_id = auth.uid() or public.is_admin());

create policy "cohort_members_companion_cohort" on public.cohort_members
  for select using (
    public.is_companion() and exists (
      select 1 from public.sessions s
      where s.cohort_id = cohort_members.cohort_id and s.companion_id = auth.uid()
    )
  );

create policy "cohort_members_admin_all" on public.cohort_members
  for all using (public.is_admin()) with check (public.is_admin());

-- sessions
create policy "sessions_select_member_companion_admin" on public.sessions
  for select using (
    public.is_admin()
    or companion_id = auth.uid()
    or exists (
      select 1 from public.cohort_members cm
      where cm.cohort_id = sessions.cohort_id and cm.profile_id = auth.uid()
    )
  );

create policy "sessions_admin_all" on public.sessions
  for all using (public.is_admin()) with check (public.is_admin());

create policy "sessions_companion_update_own" on public.sessions
  for update using (companion_id = auth.uid())
  with check (companion_id = auth.uid());

-- attendance
create policy "attendance_select_own_companion_admin" on public.attendance
  for select using (
    student_id = auth.uid()
    or public.is_admin()
    or exists (
      select 1 from public.sessions s
      where s.id = attendance.session_id and s.companion_id = auth.uid()
    )
  );

create policy "attendance_companion_or_admin_write" on public.attendance
  for all using (
    public.is_admin()
    or exists (
      select 1 from public.sessions s
      where s.id = attendance.session_id and s.companion_id = auth.uid()
    )
  ) with check (
    public.is_admin()
    or exists (
      select 1 from public.sessions s
      where s.id = attendance.session_id and s.companion_id = auth.uid()
    )
  );

-- documents
create policy "documents_owner_or_admin" on public.documents
  for all using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

-- ai_reviews
create policy "ai_reviews_owner_or_admin" on public.ai_reviews
  for all using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

-- ai_messages
create policy "ai_messages_owner_or_admin" on public.ai_messages
  for all using (
    public.is_admin()
    or exists (
      select 1 from public.ai_reviews r
      where r.id = ai_messages.review_id and r.owner_id = auth.uid()
    )
  ) with check (
    public.is_admin()
    or exists (
      select 1 from public.ai_reviews r
      where r.id = ai_messages.review_id and r.owner_id = auth.uid()
    )
  );

-- posts (public reads published posts; admin manages all)
create policy "posts_public_published" on public.posts
  for select using (published = true or public.is_admin());

create policy "posts_admin_all" on public.posts
  for all using (public.is_admin()) with check (public.is_admin());

-- feedback (admin reads/manages; public inserts via server route)
create policy "feedback_admin_all" on public.feedback
  for all using (public.is_admin()) with check (public.is_admin());

-- audit_log
create policy "audit_log_admin_select" on public.audit_log
  for select using (public.is_admin());

-- site_settings
create policy "site_settings_public_read" on public.site_settings
  for select using (true);

create policy "site_settings_admin_all" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- rate_limits (service role only; no public policies)

-- 5. Private Storage Bucket for student papers
insert into storage.buckets (id, name, public)
values ('student-documents', 'student-documents', false)
on conflict (id) do nothing;

create policy "student_documents_owner_insert" on storage.objects
  for insert with check (
    bucket_id = 'student-documents'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "student_documents_owner_select" on storage.objects
  for select using (
    bucket_id = 'student-documents'
    and (auth.uid()::text = (storage.foldername(name))[1] or public.is_admin())
  );

create policy "student_documents_owner_delete" on storage.objects
  for delete using (
    bucket_id = 'student-documents'
    and (auth.uid()::text = (storage.foldername(name))[1] or public.is_admin())
  );

-- Default site settings
insert into public.site_settings (key, value)
values
  ('ai_enabled', '{"enabled": true}'::jsonb),
  ('announcement', '{"text": "", "active": false}'::jsonb),
  ('org', '{"orgName": "RCIL", "contactEmail": "hello@rcil.rw", "teamInboxEmail": "team@rcil.rw"}'::jsonb)
on conflict (key) do nothing;
