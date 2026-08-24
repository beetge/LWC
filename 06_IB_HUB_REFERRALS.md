# 06 — IB Hub & Referral System

## Purpose

The IB Hub is a major module and should be architected for growth.

It is used to support affiliate/referral activity, referral links, referral tracking, and future hierarchy/team features.

## Important Compliance Note

Avoid using public language such as “pyramid scheme”.

Use professional terminology:

- Referral network.
- Affiliate team.
- Introducing broker network.
- Multi-level referral hierarchy.
- Team structure.
- Referral programme.

## V1 Requirements

The IB Hub should be functional from day one because people may need signup links.

V1 should include:

- Unique referral link per user.
- User referral dashboard.
- Referral count.
- Pending referrals.
- Verified referrals.
- Referral status.
- Basic referral activity.
- Admin referral management.
- Super Admin full referral tree.

## Referral Depth

Recommended approach:

Build the database to support multi-level hierarchy from day one, but initially display a simple user-friendly one-level view to normal users.

Why:

- It avoids refactoring later.
- It supports future IB/team tree growth.
- It keeps V1 simple.

Implementation:

- Store `referred_by_user_id` on user/profile/referral records.
- Add referral tree queries for Super Admin.
- Show direct referrals to normal users.
- Hide deeper hierarchy from normal users unless enabled later.

## Referral Link Format

Example placeholder:

`https://lwc.com/join?ref={referral_code}`

Or:

`https://terminal.lwc.com/register?ref={referral_code}`

Final route can be chosen by Codex based on app structure.

## Referral Record Fields

Recommended table: `referrals`

Fields:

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

## Referral Statuses

- clicked
- registered
- pending_verification
- verified
- expired
- rejected

## Super Admin Referral Tree

Super Admin should see:

- Full referral tree.
- Direct referrals.
- Indirect referrals if enabled.
- User tiers.
- Verification statuses.
- Broker status.
- Date joined.

## Future IB Hub Growth

Prepare placeholders for:

- Team tree.
- Marketing banners.
- WhatsApp templates.
- Email templates.
- QR codes.
- Leaderboards.
- Affiliate training.
- Referral campaigns.
- Performance reporting.
- Commission reports if legally/operationally approved later.

Do not expose private internal commission arrangements.
