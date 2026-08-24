create extension if not exists "pgcrypto";

create type public.lwc_role as enum (
  'super_admin',
  'admin',
  'dalton_admin',
  'member',
  'free_user',
  'pending_user',
  'suspended_user'
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique,
  full_name text,
  email text not null unique,
  phone text,
  avatar_url text,
  role public.lwc_role not null default 'free_user',
  access_status text not null default 'free',
  access_tier text not null default 'free',
  referral_code text not null unique,
  referred_by_user_id uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.access_tiers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  funding_amount numeric,
  description text,
  enabled boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.broker_partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  affiliate_url text,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.broker_verifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  broker_partner_id uuid references public.broker_partners(id),
  claimed_tier text,
  verified_tier text,
  status text not null default 'pending_verification',
  admin_notes text,
  verified_by uuid references public.profiles(id),
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.affiliate_links (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  url text not null,
  tracking_label text,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.affiliate_clicks (
  id uuid primary key default gen_random_uuid(),
  affiliate_link_id uuid references public.affiliate_links(id),
  user_id uuid references public.profiles(id),
  session_id text,
  referrer text,
  user_agent text,
  ip_hash text,
  clicked_at timestamptz not null default now()
);

create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_user_id uuid references public.profiles(id),
  referred_user_id uuid references public.profiles(id),
  referral_code text not null,
  source_url text,
  status text not null default 'clicked',
  broker_status text,
  tier_unlocked text,
  created_at timestamptz not null default now(),
  verified_at timestamptz,
  notes text
);

create table if not exists public.tradehub_iframe_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  iframe_url text not null,
  icon text,
  category text,
  required_access_tier text not null default 'free',
  enabled boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.strategy_vault_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  content_type text,
  video_url text,
  document_url text,
  required_access_tier text not null default 'free',
  status text not null default 'draft',
  sort_order integer not null default 0,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.course_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  video_url text,
  document_url text,
  required_access_tier text not null default 'free',
  status text not null default 'draft',
  sort_order integer not null default 0,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.live_calls (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  platform text not null,
  event_url text,
  starts_at timestamptz,
  ends_at timestamptz,
  audience text not null default 'all',
  rsvp_limit integer,
  description text,
  status text not null default 'draft',
  reminder_minutes_before integer default 60,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.live_call_rsvps (
  id uuid primary key default gen_random_uuid(),
  live_call_id uuid references public.live_calls(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  status text not null default 'going',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (live_call_id, user_id)
);

create table if not exists public.proof_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text,
  media_url text,
  external_url text,
  status text not null default 'draft',
  sort_order integer not null default 0,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text,
  quote text not null,
  media_url text,
  status text not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  audience text not null default 'all',
  pinned boolean not null default false,
  status text not null default 'draft',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  title text not null,
  message text not null,
  type text not null,
  read boolean not null default false,
  link_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.community_links (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  platform text not null,
  url text not null,
  required_access_tier text not null default 'free',
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb,
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.access_tiers enable row level security;
alter table public.broker_partners enable row level security;
alter table public.broker_verifications enable row level security;
alter table public.affiliate_links enable row level security;
alter table public.affiliate_clicks enable row level security;
alter table public.referrals enable row level security;
alter table public.tradehub_iframe_items enable row level security;
alter table public.strategy_vault_items enable row level security;
alter table public.course_items enable row level security;
alter table public.live_calls enable row level security;
alter table public.live_call_rsvps enable row level security;
alter table public.proof_items enable row level security;
alter table public.testimonials enable row level security;
alter table public.announcements enable row level security;
alter table public.notifications enable row level security;
alter table public.community_links enable row level security;
alter table public.audit_logs enable row level security;
