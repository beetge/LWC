# 05 — Membership, Access Control & Broker Verification

## Payment Principle

LWC will not process user payments directly in V1.

No Stripe/PayFast/Paystack payment processor is required for membership in V1.

Access is unlocked through broker/partner funding and manual/admin verification.

## Access Model

Users register on LWC.

Users are guided to create and fund an account with a partner broker or third-party platform through an affiliate link.

Admin verifies funding manually or via broker reports.

After verification, admin unlocks the relevant access tier.

## Funding Tiers

Initial tiers:

1. Free / Unverified
2. Pending Verification
3. Verified `$100` Tier
4. Verified `$500` Tier
5. Expired
6. Suspended

Low-budget funding tier:

`$100`

High-level funding tier:

`$500`

Tier labels should be configurable in admin.

## Broker Status

The final broker is not decided yet.

There are multiple possible affiliate links, but the chosen broker/partner may change.

Codex must not hard-code a broker.

Admin must be able to manage multiple brokers and affiliate links.

## Broker Unlock Checklist

Dashboard users should see a clear checklist:

1. Create broker account.
2. Use LWC affiliate/referral link.
3. Fund account.
4. Wait for verification.
5. Access unlocked.

The checklist should reflect the user’s current status.

## Verification Flow

Admin verification may happen through:

- Manual broker portal checking.
- Broker reports.
- User email matching broker account.
- Future API integration.

Do not require proof upload from users for V1.

## Admin Verification Table

Admin dashboard must include broker verification table with:

- User name.
- User email.
- Selected broker.
- Claimed tier.
- Current status.
- Admin notes.
- Verification date.
- Verified by.
- Actions: approve `$100`, approve `$500`, mark pending, expire, suspend.

## User Access Rules

- Free users can access free dashboard areas.
- Verified `$100` users unlock tier-specific sections.
- Verified `$500` users unlock higher-tier sections.
- Expired users lose only premium sections, not full dashboard access.
- Suspended users may be blocked according to admin action.

## Manual Unlock

Admin must be able to manually set user tier/status.

Super Admin must be able to override any user status.

## Unlock Emails

Users must receive email when a tier is unlocked.

Use SMTP configuration supplied later.

## Environment Variables for Email

Add placeholders:

```env
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=
```

## Audit Log

Every admin action affecting user access must be recorded.

Examples:

- User approved.
- Tier changed.
- User suspended.
- User expired.
- Affiliate link edited.
- Broker record edited.
