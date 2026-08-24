-- Announcement publishing, scheduling, and archive support.
alter table public.announcements
  add column if not exists archived_at timestamptz;

create index if not exists announcements_visible_at_idx
  on public.announcements (status, published_at desc);

create or replace function public.is_lwc_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where user_id = auth.uid()
      and role in ('super_admin', 'admin', 'dalton_admin')
  );
$$;

drop policy if exists "Published announcements are readable" on public.announcements;
create policy "Published announcements are readable"
  on public.announcements for select
  to anon, authenticated
  using (
    public.is_lwc_admin()
    or (
      status in ('published', 'scheduled')
      and (published_at is null or published_at <= now())
    )
  );

drop policy if exists "Admins manage announcements" on public.announcements;
create policy "Admins manage announcements"
  on public.announcements for all
  to authenticated
  using (public.is_lwc_admin())
  with check (public.is_lwc_admin());
