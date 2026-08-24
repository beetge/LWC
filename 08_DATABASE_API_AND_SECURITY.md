# 08 — Database, API & Security

## Architecture Principle

Build API-first from day one so the backend can support future mobile/PWA/native clients if needed.

Use reusable server actions or API routes with validation.

## Recommended Stack

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Supabase Auth.
- Supabase Postgres.
- Supabase Storage if uploads are needed.
- Row Level Security.
- Zod validation.
- SMTP email.

## Required Roles

- `super_admin`
- `admin`
- `dalton_admin`
- `member`
- `free_user`
- `pending_user`
- `suspended_user`

## Core Tables

### profiles

- id
- user_id
- full_name
- email
- phone
- avatar_url
- role
- access_status
- access_tier
- referral_code
- referred_by_user_id
- created_at
- updated_at

### access_tiers

- id
- name
- funding_amount
- description
- enabled
- sort_order
- created_at
- updated_at

### broker_partners

- id
- name
- description
- affiliate_url
- active
- sort_order
- created_at
- updated_at

### broker_verifications

- id
- user_id
- broker_partner_id
- claimed_tier
- verified_tier
- status
- admin_notes
- verified_by
- verified_at
- created_at
- updated_at

### affiliate_links

- id
- title
- category
- url
- tracking_label
- active
- sort_order
- created_at
- updated_at

### affiliate_clicks

- id
- affiliate_link_id
- user_id
- session_id
- referrer
- user_agent
- ip_hash
- clicked_at

### referrals

- id
- referrer_user_id
- referred_user_id
- referral_code
- source_url
- status
- broker_status
- tier_unlocked
- created_at
- verified_at
- notes

### tradehub_iframe_items

- id
- title
- slug
- description
- iframe_url
- icon
- category
- required_access_tier
- enabled
- sort_order
- created_at
- updated_at

### strategy_vault_items

- id
- title
- slug
- description
- content_type
- video_url
- document_url
- required_access_tier
- status
- sort_order
- created_by
- created_at
- updated_at

### course_items

- id
- title
- slug
- description
- video_url
- document_url
- required_access_tier
- status
- sort_order
- created_by
- created_at
- updated_at

### live_calls

- id
- title
- platform
- event_url
- starts_at
- ends_at
- audience
- rsvp_limit
- description
- status
- reminder_minutes_before
- created_by
- created_at
- updated_at

### live_call_rsvps

- id
- live_call_id
- user_id
- status
- created_at
- updated_at

### proof_items

- id
- title
- category
- description
- media_url
- external_url
- status
- sort_order
- created_by
- created_at
- updated_at

### testimonials

- id
- name
- title
- quote
- media_url
- status
- sort_order
- created_at
- updated_at

### announcements

- id
- title
- content
- audience
- pinned
- status
- created_by
- created_at
- updated_at
- published_at

### notifications

- id
- user_id
- title
- message
- type
- read
- link_url
- created_at

### community_links

- id
- title
- platform
- url
- required_access_tier
- active
- sort_order
- created_at
- updated_at

### audit_logs

- id
- actor_user_id
- action
- entity_type
- entity_id
- metadata
- ip_hash
- user_agent
- created_at

## RLS Requirements

Use Row Level Security.

Users can only read their own private records.

Users can see public/enabled content allowed by their access tier.

Admins can manage assigned content.

Super Admin can manage everything.

## Security Requirements

- No secrets committed.
- `.env.example` required.
- Validate all forms with Zod.
- Sanitize rich text/content.
- Protect admin routes.
- Protect dashboard routes.
- Audit sensitive admin actions.
- Hash/anonymize IP if stored.
- Rate-limit public forms where practical.
- Prevent open redirects.
- Use safe iframe handling.
- Do not expose private business information.

## Environment Variables

Create `.env.example`:

```env
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_TERMINAL_URL=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=

NEXT_PUBLIC_TRADEHUB_AFFILIATE_URL=https://tradehub-app.com/login?from_url=https%3A%2F%2Ftradehub-app.com%2FDashboard%3Fref%3DTRADING

ADMIN_EMAIL=
```

## API Areas

Create API/server-action modules for:

- Auth/profile.
- Access tier management.
- Broker verification.
- Affiliate link tracking.
- Referrals.
- TradeHub iframe config.
- Live calls.
- RSVP.
- Notifications.
- Proof/testimonials.
- Announcements.
- Audit logs.

## Email Events

Emails required:

- Welcome email.
- Pending verification email.
- Tier unlocked email.
- RSVP confirmation email.
- Live call reminder email.
- Admin notification for new user.

Use SMTP placeholders.
