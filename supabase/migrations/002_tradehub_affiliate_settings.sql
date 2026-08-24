create table if not exists public.platform_settings (
  key text primary key,
  value text not null,
  description text,
  updated_at timestamptz not null default now()
);

insert into public.platform_settings (key, value, description)
values (
  'tradehub_affiliate_url',
  'https://tradehub-app.com/login?from_url=https%3A%2F%2Ftradehub-app.com%2FDashboard%3Fref%3DTRADING',
  'Shared TradeHub login, sign-up, terminal, and referral URL.'
)
on conflict (key) do nothing;

alter table public.platform_settings enable row level security;
