-- Categorised, image-ready proof cards for the member Results and Proof workspace.
create table if not exists public.proof_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.proof_items
  add column if not exists category_id uuid references public.proof_categories(id) on delete restrict,
  add column if not exists external_url text;

create index if not exists proof_categories_active_sort_idx on public.proof_categories (active, sort_order);
create index if not exists proof_items_category_status_sort_idx on public.proof_items (category_id, status, sort_order);

alter table public.proof_categories enable row level security;

drop policy if exists "Active proof categories are readable" on public.proof_categories;
create policy "Active proof categories are readable"
  on public.proof_categories for select to anon, authenticated
  using (active or public.is_lwc_admin());

drop policy if exists "Admins manage proof categories" on public.proof_categories;
create policy "Admins manage proof categories"
  on public.proof_categories for all to authenticated
  using (public.is_lwc_admin()) with check (public.is_lwc_admin());

drop policy if exists "Published proof items are readable" on public.proof_items;
create policy "Published proof items are readable"
  on public.proof_items for select to anon, authenticated
  using (status = 'published' or public.is_lwc_admin());

drop policy if exists "Admins manage proof items" on public.proof_items;
create policy "Admins manage proof items"
  on public.proof_items for all to authenticated
  using (public.is_lwc_admin()) with check (public.is_lwc_admin());

insert into storage.buckets (id, name, public)
values ('proof-media', 'proof-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public proof media is readable" on storage.objects;
create policy "Public proof media is readable"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'proof-media');

drop policy if exists "Admins manage proof media" on storage.objects;
create policy "Admins manage proof media"
  on storage.objects for all to authenticated
  using (bucket_id = 'proof-media' and public.is_lwc_admin())
  with check (bucket_id = 'proof-media' and public.is_lwc_admin());
