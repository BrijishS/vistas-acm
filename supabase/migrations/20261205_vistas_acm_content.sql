create extension if not exists "pgcrypto";

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  source_id integer unique,
  name text not null,
  role text not null,
  department text,
  category text,
  bio text,
  responsibilities text,
  email text,
  linkedin text,
  github text,
  instagram text,
  image text,
  show_portrait boolean not null default true,
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  event_date timestamptz,
  venue text,
  status text not null default 'draft' check (status in ('draft','published','cancelled')),
  poster text,
  registration_link text,
  tags text[] not null default '{}',
  gallery jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text,
  tech_stack text[] not null default '{}',
  image text,
  github_url text,
  live_url text,
  author text,
  tags text[] not null default '{}',
  published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  src text not null,
  alt text not null,
  caption text,
  category text,
  event_id uuid references public.events(id) on delete set null,
  date date,
  published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.membership_registrations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  department text,
  year text,
  interests text[] not null default '{}',
  status text not null default 'pending' check (status in ('pending','accepted','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor text,
  action text not null,
  entity_type text,
  entity_id text,
  details jsonb not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.team_members enable row level security;
alter table public.events enable row level security;
alter table public.projects enable row level security;
alter table public.announcements enable row level security;
alter table public.gallery_items enable row level security;
alter table public.membership_registrations enable row level security;
alter table public.activity_logs enable row level security;

create policy "Public can read published team members"
  on public.team_members for select
  using (published = true);

create policy "Public can read published events"
  on public.events for select
  using (status = 'published');

create policy "Public can read published projects"
  on public.projects for select
  using (published = true);

create policy "Public can read published announcements"
  on public.announcements for select
  using (published = true);

create policy "Public can read published gallery"
  on public.gallery_items for select
  using (published = true);
