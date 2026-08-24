# 04 — TradeHub Iframe Integration

## Third-Party Platform

The LWC dashboard must embed TradeHub tools using iframes.

Primary iframe URL placeholder provided:

`https://tradehub-key-app.com/dashboard`

Confirm final URL/path spelling before deployment.

## Important Naming Note

The user referenced TradeHub/TradeUp verbally. Use the actual configured URL records in admin as source of truth. Do not hard-code assumptions in the UI.

## Purpose

TradeHub already provides many trading tools, so Codex must not rebuild them.

Examples of tools already handled by TradeHub:

- Signals.
- AI signals.
- Trading tools.
- Calculators.
- Sessions.
- News.
- Journaling.
- Academy.
- Predictive markets.
- Market psychology.
- AI-related features.

LWC should frame/white-label access around these tools, not duplicate them.

## Iframe UX

- Iframe should appear inside a dashboard page/card layout.
- It should open inside the LWC dashboard, not a new tab by default.
- Include an LWC header above embedded TradeHub pages.
- Use subtle LWC branding around the iframe.
- Add fallback text if iframe fails to load.
- Add loading skeleton/spinner.
- Add “Open in new tab” fallback if iframe embedding is blocked.

## Authentication

TradeHub requires login.

If user is already signed into TradeHub and cookies/session allow it, the iframe may load automatically.

If not, the user will need to sign into TradeHub manually inside the iframe.

Future SSO can be planned as an extension point only.

## Iframe Menu Items

TradeHub should be split into multiple LWC dashboard menu items that load different TradeHub iframe URLs/endpoints.

Codex should create default placeholder iframe menu items and allow Super Admin to edit/add/remove iframe links.

Recommended placeholder items:

- Predictive Markets
- Market Psychology
- Signals
- AI Signals
- Trading Tools
- Calculators
- Sessions
- News
- Journaling
- Academy

Each iframe record should support at minimum:

- id
- title
- slug
- iframe_url
- icon
- category
- required_access_tier
- enabled
- sort_order
- created_at
- updated_at

The user was unsure if every iframe item needs a description. Keep `description` optional.

## Access Control

Iframe access must be restrictable by membership/access tier.

Free users may see free iframe pages only.

Paid/verified users may see premium iframe pages.

## Admin Management

Super Admin must be able to manage iframe URLs without editing code.

Admin must be able to:

- Add iframe item.
- Edit iframe URL.
- Set required tier.
- Enable/disable item.
- Reorder items.
- Set display name/icon.

## Do Not Build Duplicate Tools

Do not build internal LWC versions of:

- Signals engine.
- AI signals engine.
- Market calendar.
- Trading calculators.
- Journaling system from TradeHub.
- Academy from TradeHub.
- AI trading assistant.
- AI coach.
- AI tutor.
- AI support chat.
- AI journal analysis.

Only create wrappers, navigation, placeholders, admin configuration, and access control.
