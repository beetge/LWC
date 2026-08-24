# 10 — Implementation Plan for Codex

## Build Order

### Phase 1 — Repository Inspection

1. Inspect existing project structure.
2. Find LWC style guide/assets folder.
3. Identify existing Next.js/Tailwind/Supabase setup if present.
4. Do not overwrite existing work unnecessarily.

### Phase 2 — Foundation

1. Configure routes for public website and terminal dashboard.
2. Add auth.
3. Add protected dashboard routes.
4. Add roles.
5. Add base database migrations.
6. Add RLS policies.
7. Add `.env.example`.

### Phase 3 — Public Website

Build static multi-page website:

- Home.
- About.
- Training.
- Results.
- Challenges.
- Deposit.
- Copy Trading.
- FAQ.
- Contact.
- Legal pages.

Add placeholders for proof/testimonials.

### Phase 4 — Dashboard Shell

Build `terminal.lwc.com` dashboard experience:

- Login/register.
- Dashboard shell.
- Sidebar.
- Welcome page.
- Access status.
- Broker checklist.
- Notifications.
- Global search.

### Phase 5 — TradeHub Iframe Integration

1. Create iframe wrapper component.
2. Create admin-configurable iframe records.
3. Create placeholder TradeHub menu items.
4. Add access tier restrictions.
5. Add fallback text and open-new-tab fallback.

### Phase 6 — Broker Verification & Access

1. Add broker partner records.
2. Add affiliate link records.
3. Add broker verification table.
4. Add tier unlock actions.
5. Add unlock email.
6. Add audit logs.

### Phase 7 — IB Hub

1. Generate referral codes.
2. Create unique referral links.
3. Track referred users.
4. Show user referral dashboard.
5. Show Super Admin referral tree.
6. Prepare multi-level hierarchy support.

### Phase 8 — Live Calls

1. Admin live call CRUD.
2. Dashboard live calls page.
3. Next live call card.
4. RSVP system.
5. Calendar exports.
6. Email reminders.

### Phase 9 — Content/Admin CMS

1. Strategy Vault placeholders.
2. Course Library placeholders.
3. Proof/testimonial CMS.
4. Announcements.
5. Notifications.
6. Community links controlled by admin.

### Phase 10 — Polish

1. Responsive testing.
2. SEO metadata.
3. Loading states.
4. Empty states.
5. Error states.
6. Security review.
7. Deployment checklist.

## Important Do/Do Not Rules

### Do

- Use placeholders when information is not final.
- Make affiliate links admin-configurable.
- Make broker partners admin-configurable.
- Track affiliate clicks.
- Protect dashboard routes.
- Use API-first architecture.
- Use audit logs.
- Keep design aligned to LWC style guide.
- Keep dashboard dark mode only.

### Do Not

- Do not build a signals engine.
- Do not build a full AI trading assistant.
- Do not build a market calendar if TradeHub already provides it.
- Do not build a duplicate journaling system if TradeHub provides it.
- Do not invent strategy chapters.
- Do not mention private partnership details.
- Do not hard-code broker names.
- Do not hard-code final affiliate links unless provided.
- Do not create payment processing.

## Deployment Checklist

Create `DEPLOYMENT.md` with:

- Environment variables.
- Supabase setup.
- Migration steps.
- Admin user creation.
- SMTP setup.
- Domain setup for `lwc.com`.
- Subdomain setup for `terminal.lwc.com`.
- TradeHub iframe configuration.
- Broker link configuration.
- Security checklist.

## Definition of Done

The V1 build is complete when:

- Public multi-page website works.
- Dashboard login/register works.
- Dashboard is protected.
- Free/pending/verified tiers exist.
- Broker checklist exists.
- Admin can verify users.
- Admin can manage affiliate links.
- Affiliate clicks are tracked.
- TradeHub iframe items are configurable.
- TradeHub iframe pages load inside dashboard.
- Fallback appears if iframe fails.
- IB Hub generates referral links.
- User can see direct referrals.
- Super Admin can see referral tree.
- Live call scheduling and RSVP work.
- SMTP email placeholders are configured.
- Proof/testimonial placeholders work.
- Admin audit logs work.
- No private business details are included.
