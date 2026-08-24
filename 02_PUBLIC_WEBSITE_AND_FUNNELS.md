# 02 — Public Website & Funnel Architecture

## Domain

Public website domain placeholder:

`lwc.com`

## Website Type

The public LWC website must be a **static multi-page frontend website**, not a single-page landing page.

It should be built in the same overall project if practical, but the public website and dashboard must remain clearly separated.

## Public Website Purpose

The website must act as:

1. A branded authority website.
2. A trust-building platform.
3. A lead generation platform.
4. A funnel system with separate top/middle/bottom funnel pages.

## Suggested Public Sitemap

- `/`
- `/about`
- `/training`
- `/results`
- `/challenges`
- `/deposit`
- `/copy-trading`
- `/services`
- `/terminal`
- `/testimonials`
- `/contact`
- `/faq`
- `/privacy`
- `/terms`
- `/risk-disclaimer`
- `/cookie-policy`

## Homepage

The homepage should be clean and strategic. It can include a “Choose Your Path” section to guide different users.

Suggested path selector:

1. **I Want to Learn Trading** → `/training`
2. **I Want Proof & Results** → `/results`
3. **I Want a Prop Firm Challenge** → `/challenges`
4. **I Want to Fund a Broker Account** → `/deposit`
5. **I Want Copy Trading** → `/copy-trading`

Homepage sections:

1. Hero section.
2. Brief LWC positioning.
3. Choose-your-path cards.
4. LWC Terminal preview.
5. Dalton/founder preview.
6. Proof/testimonial preview.
7. Community/training preview.
8. Final CTA.

## TOF Page — Training / Lead Gen

Route:

`/training`

Purpose:

Top-of-funnel lead generation.

Content:

- Live training.
- Free training registration.
- Beginner trading education.
- Market education.
- Community introduction.
- Email capture.
- Free dashboard registration CTA.

CTA examples:

- Join Free Training.
- Create Free LWC Account.
- Get Access to Training.

## MOF Page — Results / Proof

Route:

`/results`

Purpose:

Build trust and credibility.

Content:

- Competition results.
- Real trading results.
- Proof of withdrawals.
- Successful client testimonials.
- Proof of accurate setups.
- Community wins.
- Placeholder proof cards until real assets are uploaded.

Codex must create admin-managed proof/testimonial upload areas.

## BOF 1 — Challenges

Route:

`/challenges`

Purpose:

Convert users interested in prop firm challenges.

Content:

- Prop firm challenge education.
- Challenge walkthrough.
- Risk reminders.
- Affiliate link buttons.
- Multiple prop firm support for the future.

Important:

The actual prop firm partner is not final yet. Codex must implement affiliate link records configurable from admin. Do not hard-code broker/prop firm names unless provided later.

## BOF 2 — Broker Deposit

Route:

`/deposit`

Purpose:

Convert users to broker-funded membership unlock flow.

Content:

- Broker funding explanation.
- Affiliate signup link.
- Low-budget funding tier: `$100`.
- High-level funding tier: `$500`.
- Step-by-step unlock checklist.
- Risk disclaimer.

Important:

No payment processor is used on LWC. Payments/deposits happen on third-party broker websites.

## BOF 3 — Copy Trading

Route:

`/copy-trading`

Purpose:

Convert users who do not want to trade manually.

Content:

- Copy trading explanation.
- MT5 copy trading support.
- Performance placeholder areas.
- Risk disclaimers.
- Broker/affiliate CTA.

## Testimonials and Proof

The website must include placeholders and admin-managed content for:

- Testimonials.
- Withdrawal proof.
- Accurate setup proof.
- Competition proof.
- Client success stories.

Admin must be able to upload/manage this content without code changes.

## Affiliate Link Requirements

All affiliate links must be admin-configurable.

Affiliate button clicks must be tracked.

Links may include:

- Prop firm challenge links.
- Broker deposit links.
- Copy trading links.
- Training/signup links.

## Public Website Style

Use the LWC style guide from the project folder if available. Codex must not invent a new brand if an existing style guide exists.

Use luxury dark fintech styling, subtle animations, and fast performance.
