alter table public.announcements
  add column if not exists summary text,
  add column if not exists category text not null default 'announcement'
    check (category in (
      'announcement',
      'technical_article',
      'event_summary',
      'student_achievement',
      'competition',
      'workshop_report',
      'newsletter'
    ));

update public.announcements
set published_at = created_at
where published = true and published_at is null;

drop policy if exists "Public can read published announcements"
  on public.announcements;

create policy "Public can read published announcements"
  on public.announcements for select
  using (published = true and published_at is not null and published_at <= now());

create index if not exists announcements_publication_order_idx
  on public.announcements (published_at desc)
  where published = true;
