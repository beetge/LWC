create table if not exists public.email_settings (
  id text primary key check (id = 'support'),
  host text not null,
  port integer not null check (port between 1 and 65535),
  secure boolean not null default false,
  username text not null,
  password_ciphertext text not null,
  from_email text not null,
  to_email text not null,
  updated_at timestamptz not null default now()
);

alter table public.email_settings enable row level security;

-- Do not add browser SELECT policies for this table. The server service role is
-- the only reader, and the password ciphertext must never reach a client.
