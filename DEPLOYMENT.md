# LWC Deployment Checklist

## Environment

Copy `.env.example` to `.env.local` and fill:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_TERMINAL_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `SMTP_FROM`
- `NEXT_PUBLIC_TRADEHUB_AFFILIATE_URL` (optional fallback; the Admin TradeHub Link Settings value takes precedence)
- `ADMIN_EMAIL`

## Supabase

1. Create the Supabase project.
2. Run `supabase/migrations/001_lwc_core_schema.sql`.
3. Review and extend RLS policies before production data is added.
4. Create the first `super_admin` profile for `ADMIN_EMAIL`.
5. Configure Supabase Auth email settings and redirect URLs for `lwc.com` and `terminal.lwc.com`.

## Domains

- Point the public website to `lwc.com`.
- Point the protected dashboard to `terminal.lwc.com`.
- Keep both surfaces in the same codebase unless deployment routing requires a split.

## TradeHub

1. Confirm the final TradeHub URL spelling and paths.
2. Add each iframe item in the admin CMS.
3. Test iframe embedding.
4. If embedding is blocked, rely on the open-new-tab fallback and plan SSO as a future extension.

## Broker and Affiliate Links

1. Add broker partner records in admin.
2. Add active affiliate link records by category.
3. Confirm tracking labels.
4. Test affiliate click tracking.
5. Do not hard-code broker names in code.

## SMTP Email

Configure SMTP before enabling:

- Welcome email.
- Pending verification email.
- Tier unlocked email.
- RSVP confirmation email.
- Live call reminder email.
- Admin new-user notification.

## Security

- Do not commit `.env` files.
- Keep `SUPABASE_SERVICE_ROLE_KEY` server-only.
- Validate API inputs with Zod.
- Sanitize rich text before rendering.
- Protect `/dashboard` and `/admin` with Supabase Auth in production.
- Hash IP addresses before storing.
- Prevent open redirects in affiliate and auth flows.
- Audit sensitive admin actions.
- Review every public claim for risk-aware wording.
