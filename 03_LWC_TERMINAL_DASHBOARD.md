# 03 — LWC Terminal Dashboard

## Dashboard Domain

`terminal.lwc.com`

## Dashboard Purpose

The LWC Terminal is a protected, branded, white-label member hub.

It should not rebuild features already provided by TradeHub. Instead, it should organise LWC-specific access, branding, education, live calls, strategy placeholders, IB/referral tools, broker verification, and embedded TradeHub tools.

## Dashboard App Type

The dashboard should be a web-based app. It should work well on desktop, tablet, iOS browsers, and Android browsers.

Codex may implement PWA support so users can install the web app to their phone home screen, but this is optional unless easy to add.

## Login

Users log in directly through the LWC dashboard.

Users can self-register.

New users may have pending verification status until approved/unlocked.

## Dashboard Style

The dashboard should combine:

- Netflix-style content cards.
- Bloomberg-style data density where useful.
- A unique LWC dark luxury style.
- Subtle LWC branding.
- Dark mode only for V1.

Use the existing LWC style guide in the project folder.

## Dashboard Greeting

When users log in, display:

`Welcome back, {First Name}`

No quote of the day is required.

## Dashboard Home Page

The home page should be simple and premium.

Suggested sections:

1. Personal welcome.
2. Membership/access status.
3. Broker verification checklist.
4. Next live call card.
5. TradeHub quick access cards.
6. Strategy Vault highlights.
7. Latest announcement.
8. Referral/IB Hub summary.
9. Recent updates.

## Required Sidebar Menu Items

Codex should choose a clean menu structure. Recommended:

1. Home
2. TradeHub Tools
   - Predictive Markets iframe
   - Market Psychology iframe
   - Signals iframe
   - AI Signals iframe
   - Trading Tools iframe
   - Calculators iframe
   - Sessions iframe
   - News iframe
   - Journaling iframe
   - Academy iframe
3. Strategy Vault
4. Live Calls
5. Course Library
6. Copy Trading
7. IB Hub
8. Broker Verification
9. Results & Proof
10. Announcements
11. Support
12. Settings

Admin-configured links may appear as needed.

Community links can appear only if configured by admin. Do not show arbitrary links.

## Strategy Vault

Day-one implementation:

- Placeholder strategy cards.
- Start with two placeholder strategies.
- Allow future upload of Dalton strategy documents, videos, insights, and checklists.
- Do not invent strategy names unless placeholder/demo names are clearly marked.

Do not create fake 67 chapters, “Trading Bible” modules, or locked/unlocked chapters unless real content is provided later.

## Course Library

Day-one implementation:

- Placeholder course cards.
- Admin-managed content structure.
- Future-ready video/course uploads.
- No need to fully build a complex LMS if not required, but architecture should allow expansion.

## Live Calls

Live calls may happen through:

- Instagram Live.
- TikTok Live.
- YouTube Live.
- Zoom.
- Google Meet.

The exact platform may vary per call.

Dashboard requirements:

- Show next live call on homepage.
- Live call schedule/calendar.
- RSVP flow.
- Join Live button close to event start.
- Email notifications before live calls.
- Add to Google Calendar, Outlook Calendar, and Apple Calendar.
- No recording upload required for now.

## Copy Trading

LWC will offer copy trading.

Platform:

- MT5.

Copy trading does not require a paid LWC membership by default.

Dashboard should allow future display/tracking of copy-trading performance.

Create placeholders/admin-configurable performance cards if data integration is not ready.

## Bots

LWC may have trading bots in the future.

Members may eventually access, purchase, or subscribe to bots.

Do not build a bot performance dashboard now.

Create placeholders/future extension points only.

## Indicators

LWC has custom indicators, but for V1:

- No indicator download system required.
- No indicator documentation required.
- Do not build this unless specified later.

## Notifications

In-app notifications required.

Notification types:

- New live call.
- New strategy.
- New TradeHub tool.
- New course.
- Market update.
- Admin announcement.
- New affiliate opportunity.
- Broker verification update.
- Membership/tier unlock.

Notifications should have read/unread state and disappear from unread after being read.

Admins must be able to broadcast announcements/notifications to all members.

## Global Search

Add global dashboard search across LWC-owned content:

- Strategies.
- Videos.
- Courses.
- Live calls.
- FAQs.
- Admin-created pages.
- Announcements.

Do not attempt to search inside TradeHub iframes.

## Downloads

Downloads are future functionality.

Do not build a full download management module now unless easy to add as placeholders.

## Profile Pages

No public member profile pages are required.

Settings/profile editing can exist only for account basics.
