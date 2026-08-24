import {
  BadgeCheck,
  Bell,
  BookOpen,
  CalendarDays,
  ChartCandlestick,
  CircleDollarSign,
  ClipboardCheck,
  FileText,
  Gauge,
  GraduationCap,
  Handshake,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  Megaphone,
  Network,
  Newspaper,
  PieChart,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  TestTube2,
  UserRoundCheck,
  UsersRound,
  WalletCards
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { defaultTradeHubAffiliateUrl } from "@/lib/tradehub";

export type PublicPage = {
  slug: string;
  title: string;
  intro: string;
  cta: string;
  secondaryCta?: string;
  sections: Array<{
    title: string;
    body: string;
  }>;
};

export type DashboardLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type AccessTier = "free" | "100" | "500";
export type TradeHubIconKey =
  | "target"
  | "sparkles"
  | "bell"
  | "gauge"
  | "pie-chart"
  | "circle-dollar-sign"
  | "calendar-days"
  | "newspaper"
  | "book-open"
  | "graduation-cap";

export type TradeHubItem = {
  id: string;
  title: string;
  slug: string;
  description?: string;
  iframeUrl: string;
  icon: LucideIcon;
  iconKey: TradeHubIconKey;
  category: string;
  requiredAccessTier: AccessTier;
  enabled: boolean;
  sortOrder: number;
};

export const defaultTradeHubUrl = defaultTradeHubAffiliateUrl;

export const tradeHubIconMap: Record<TradeHubIconKey, LucideIcon> = {
  target: Target,
  sparkles: Sparkles,
  bell: Bell,
  gauge: Gauge,
  "pie-chart": PieChart,
  "circle-dollar-sign": CircleDollarSign,
  "calendar-days": CalendarDays,
  newspaper: Newspaper,
  "book-open": BookOpen,
  "graduation-cap": GraduationCap
};

export const tradeHubIconOptions = Object.keys(tradeHubIconMap) as TradeHubIconKey[];

export function normalizeAccessTier(value?: string | null): AccessTier {
  if (value === "100" || value === "500") return value;
  return "free";
}

export function normalizeTradeHubIconKey(value?: string | null): TradeHubIconKey {
  return tradeHubIconOptions.includes(value as TradeHubIconKey) ? (value as TradeHubIconKey) : "target";
}

export function getTradeHubIcon(value?: string | null) {
  return tradeHubIconMap[normalizeTradeHubIconKey(value)];
}

export const siteNav = [
  { label: "About", href: "/about" },
  { label: "Training", href: "/training" },
  { label: "Results", href: "/results" },
  { label: "Challenges", href: "/challenges" },
  { label: "Terminal", href: "/terminal" }
];

export const funnelPaths = [
  {
    title: "I Want to Learn Trading",
    href: "/training",
    body: "Start with structured education, live sessions, and a practical introduction to risk-aware trading."
  },
  {
    title: "I Want Proof and Results",
    href: "/results",
    body: "Review placeholder proof areas prepared for verified withdrawals, setups, testimonials, and community wins."
  },
  {
    title: "I Want a Prop Firm Challenge",
    href: "/challenges",
    body: "Learn how challenge preparation works and use admin-managed affiliate links when partners are confirmed."
  },
  {
    title: "I Want to Fund a Broker Account",
    href: "/deposit",
    body: "Follow the broker unlock checklist for the $100 and $500 tier flows without processing payments on LWC."
  },
  {
    title: "I Want Copy Trading",
    href: "/copy-trading",
    body: "Explore the MT5 copy-trading path with performance placeholders and clear risk reminders."
  }
];

export const publicPages: Record<string, PublicPage> = {
  about: {
    slug: "about",
    title: "Built for disciplined trader development.",
    intro:
      "LWC is positioned as an independent education, community, and market-support ecosystem led by Dalton as founder, trading coach, and entrepreneur.",
    cta: "Create Free LWC Account",
    secondaryCta: "Explore Training",
    sections: [
      {
        title: "Founder story placeholder",
        body:
          "Dalton's full founder story, professional image, and approved credibility highlights can be added from the admin content workflow."
      },
      {
        title: "Long-term education ecosystem",
        body:
          "The platform is structured to grow beyond trading into entrepreneurship, marketing, business creation, and practical wealth-building skills."
      },
      {
        title: "Risk-aware positioning",
        body:
          "Every relevant area avoids guaranteed outcomes and focuses on education, market insight, structure, discipline, and community support."
      }
    ]
  },
  training: {
    slug: "training",
    title: "Learn trading with structure, community, and support.",
    intro:
      "A top-of-funnel education page for beginners and intermediate traders who need live training, market education, and a clear account path.",
    cta: "Join Free Training",
    secondaryCta: "Create Free LWC Account",
    sections: [
      {
        title: "Live training registration",
        body:
          "Capture interest for live sessions, beginner trading education, and dashboard access without promising specific trading outcomes."
      },
      {
        title: "Community introduction",
        body:
          "Explain how members can learn around structured calls, announcements, and future course material controlled by admin."
      },
      {
        title: "Free dashboard CTA",
        body:
          "Route interested learners into the terminal registration flow where verification status can be managed later."
      }
    ]
  },
  results: {
    slug: "results",
    title: "Proof areas ready for real verified uploads.",
    intro:
      "Results and proof content are admin-managed placeholders until verified assets are uploaded. The page builds trust without unsupported claims.",
    cta: "View Testimonials",
    secondaryCta: "Submit Contact Request",
    sections: [
      {
        title: "Withdrawal proof",
        body:
          "CMS-ready cards for approved withdrawal screenshots, descriptions, order, visibility, and status."
      },
      {
        title: "Competition and setup proof",
        body:
          "Separate categories support future competition results, accurate setup examples, and community wins."
      },
      {
        title: "Client stories",
        body:
          "Testimonials can include quote, media URL, role/title, status, and display order."
      }
    ]
  },
  challenges: {
    slug: "challenges",
    title: "Prepare for prop firm challenges without hype.",
    intro:
      "This bottom-of-funnel page explains challenge education, preparation, risk reminders, and admin-configurable affiliate links.",
    cta: "View Challenge Path",
    secondaryCta: "Speak to Support",
    sections: [
      {
        title: "Challenge walkthrough",
        body:
          "Break down the decision path, preparation checklist, and risk controls before a user follows any partner link."
      },
      {
        title: "Configurable partners",
        body:
          "No prop firm name is hard-coded. Admin can add, disable, and track challenge affiliate links later."
      },
      {
        title: "Risk reminders",
        body:
          "Challenge pages repeat that trading and funded-account attempts involve risk and no result is guaranteed."
      }
    ]
  },
  deposit: {
    slug: "deposit",
    title: "Broker funding unlock flow, managed outside LWC.",
    intro:
      "Guide users through creating and funding a third-party broker account, then waiting for manual or report-based verification.",
    cta: "Start Unlock Checklist",
    secondaryCta: "Create Free Account",
    sections: [
      {
        title: "$100 and $500 tiers",
        body:
          "Initial access tiers are configurable and reflect broker funding verification rather than LWC payment processing."
      },
      {
        title: "No payment processor",
        body:
          "LWC does not process deposits. Users follow admin-managed third-party links and verification is handled by admin."
      },
      {
        title: "Manual verification",
        body:
          "The admin table supports pending, approved, expired, and suspended states with audit logging."
      }
    ]
  },
  "copy-trading": {
    slug: "copy-trading",
    title: "A future-ready MT5 copy-trading path.",
    intro:
      "This page explains copy trading for users who do not want to trade manually and leaves performance widgets configurable until integrations are ready.",
    cta: "Explore Copy Trading",
    secondaryCta: "Create Free Account",
    sections: [
      {
        title: "MT5 support",
        body:
          "Copy trading is framed around MT5 and does not require a paid LWC membership by default in V1."
      },
      {
        title: "Performance placeholders",
        body:
          "Admin-configured performance cards can be replaced with verified data once integrations are approved."
      },
      {
        title: "Broker link controls",
        body:
          "Any signup or broker flow remains admin-configurable, tracked, and free of hard-coded partner details."
      }
    ]
  },
  services: {
    slug: "services",
    title: "Education, market support, and member tools.",
    intro:
      "A clear services page for training, terminal access, live calls, TradeHub wrappers, referral tools, and future content modules.",
    cta: "Explore Terminal",
    secondaryCta: "Contact LWC",
    sections: [
      {
        title: "Education and live calls",
        body:
          "Live calls, course placeholders, and strategy vault content are built for admin-managed expansion."
      },
      {
        title: "White-labelled tools",
        body:
          "TradeHub-powered tools are embedded inside LWC wrappers rather than rebuilt internally."
      },
      {
        title: "Referral programme",
        body:
          "Members receive unique referral links and a simple direct-referral view while the database supports hierarchy later."
      }
    ]
  },
  terminal: {
    slug: "terminal",
    title: "Your LWC Terminal member hub.",
    intro:
      "The terminal brings access status, broker verification, TradeHub iframe wrappers, live calls, strategy placeholders, announcements, and referrals into one branded workspace.",
    cta: "Open Terminal",
    secondaryCta: "Register Free",
    sections: [
      {
        title: "Protected dashboard experience",
        body:
          "The V1 demo includes a local session flow. Supabase Auth hooks are documented for production deployment."
      },
      {
        title: "TradeHub iframe wrappers",
        body:
          "Multiple configurable menu items load the TradeHub placeholder URL with fallback and open-new-tab support."
      },
      {
        title: "Role-ready architecture",
        body:
          "Member, admin, dalton admin, and super admin roles are represented in data, routes, and migrations."
      }
    ]
  },
  testimonials: {
    slug: "testimonials",
    title: "Member stories, ready for approved proof.",
    intro:
      "Testimonials are status-controlled and admin-managed so only approved stories are visible publicly.",
    cta: "Create Account",
    secondaryCta: "View Results",
    sections: [
      {
        title: "Approved visibility",
        body:
          "Only approved testimonials should be published once Supabase and moderation rules are connected."
      },
      {
        title: "Media ready",
        body:
          "The data model supports image URLs, video embeds, display order, and status."
      }
    ]
  },
  contact: {
    slug: "contact",
    title: "Speak to LWC support.",
    intro:
      "A clean contact surface for training interest, broker unlock help, copy-trading questions, and support requests.",
    cta: "Send Request",
    secondaryCta: "Open FAQ",
    sections: [
      {
        title: "Lead capture placeholder",
        body:
          "This frontend includes form-ready fields. Production submission should use validated API routes with rate limiting."
      },
      {
        title: "Support categories",
        body:
          "Users can be routed by training, verification, referrals, TradeHub access, or general support."
      }
    ]
  }
};

export const legalPages: Record<string, PublicPage> = {
  privacy: {
    slug: "privacy",
    title: "Privacy policy placeholder.",
    intro:
      "Replace this with reviewed legal copy before launch. The platform should collect only what is needed for membership, verification, referrals, and support.",
    cta: "Return Home",
    sections: [
      {
        title: "Data handling",
        body:
          "Profiles, access status, referral records, affiliate clicks, and audit logs must be protected by role-based access and RLS."
      }
    ]
  },
  terms: {
    slug: "terms",
    title: "Terms of service placeholder.",
    intro:
      "Replace this with reviewed legal copy before launch. LWC provides education, community, tools, and guidance rather than financial advice.",
    cta: "Return Home",
    sections: [
      {
        title: "Membership access",
        body:
          "V1 access is unlocked through admin verification of external broker or partner activity, not direct payments to LWC."
      }
    ]
  },
  "risk-disclaimer": {
    slug: "risk-disclaimer",
    title: "Risk disclaimer.",
    intro:
      "Trading involves risk. LWC provides education, community, tools, and guidance. LWC does not provide financial advice and does not guarantee results.",
    cta: "Return Home",
    sections: [
      {
        title: "No guaranteed outcomes",
        body:
          "All trading education, trade ideas, market insights, broker preparation, and copy-trading references must be treated as risk-bearing."
      }
    ]
  },
  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie policy placeholder.",
    intro:
      "Replace this with reviewed legal copy before launch. Analytics, referral attribution, and session cookies should be disclosed clearly.",
    cta: "Return Home",
    sections: [
      {
        title: "Referral tracking",
        body:
          "Referral and affiliate click tracking should avoid storing raw IP addresses and should respect applicable privacy rules."
      }
    ]
  }
};

export const faqs = [
  {
    question: "Does LWC guarantee trading profits?",
    answer:
      "No. LWC provides education, community, tools, trade ideas, and market guidance. Trading involves risk and outcomes are never guaranteed."
  },
  {
    question: "Does LWC process broker deposits?",
    answer:
      "No. Deposits happen through third-party broker or partner websites. LWC tracks affiliate links and admin verification only."
  },
  {
    question: "What do I get as a free user?",
    answer:
      "Free users can register, access free dashboard areas, view selected TradeHub wrappers, RSVP where permitted, and begin the broker unlock checklist."
  },
  {
    question: "Are TradeHub tools rebuilt inside LWC?",
    answer:
      "No. LWC frames approved TradeHub tools through iframe wrappers with access controls and admin-configurable links."
  }
];

export const dashboardLinks: DashboardLink[] = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "TradeHub Tools", href: "/dashboard/tradehub", icon: ChartCandlestick },
  { label: "Strategy Vault", href: "/dashboard/strategy-vault", icon: ShieldCheck },
  { label: "Live Calls", href: "/dashboard/live-calls", icon: CalendarDays },
  { label: "Course Library", href: "/dashboard/course-library", icon: GraduationCap },
  { label: "Copy Trading", href: "/dashboard/copy-trading", icon: Gauge },
  { label: "IB Hub", href: "/dashboard/ib-hub", icon: Network },
  { label: "Broker Verification", href: "/dashboard/broker-verification", icon: ClipboardCheck },
  { label: "Results and Proof", href: "/dashboard/results-proof", icon: BadgeCheck },
  { label: "Announcements", href: "/dashboard/announcements", icon: Megaphone },
  { label: "Support", href: "/dashboard/support", icon: LifeBuoy },
  { label: "Test Login · TradeHub", href: "/dashboard/test-login", icon: TestTube2 },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Admin", href: "/admin", icon: UserRoundCheck }
];

export const tradeHubItems: TradeHubItem[] = [
  {
    id: "predictive-markets",
    title: "Predictive Markets",
    slug: "predictive-markets",
    description: "Embedded TradeHub predictive market view.",
    iframeUrl: defaultTradeHubUrl,
    icon: Target,
    iconKey: "target",
    category: "Markets",
    requiredAccessTier: "free",
    enabled: true,
    sortOrder: 1
  },
  {
    id: "market-psychology",
    title: "Market Psychology",
    slug: "market-psychology",
    description: "TradeHub psychology module wrapper.",
    iframeUrl: defaultTradeHubUrl,
    icon: Sparkles,
    iconKey: "sparkles",
    category: "Education",
    requiredAccessTier: "free",
    enabled: true,
    sortOrder: 2
  },
  {
    id: "signals",
    title: "Signals",
    slug: "signals",
    description: "TradeHub signals iframe. LWC does not rebuild the signals engine.",
    iframeUrl: defaultTradeHubUrl,
    icon: Bell,
    iconKey: "bell",
    category: "Tools",
    requiredAccessTier: "100",
    enabled: true,
    sortOrder: 3
  },
  {
    id: "ai-signals",
    title: "AI Signals",
    slug: "ai-signals",
    description: "TradeHub AI signal area wrapper.",
    iframeUrl: defaultTradeHubUrl,
    icon: Gauge,
    iconKey: "gauge",
    category: "Tools",
    requiredAccessTier: "500",
    enabled: true,
    sortOrder: 4
  },
  {
    id: "trading-tools",
    title: "Trading Tools",
    slug: "trading-tools",
    description: "Calculators, tooling, and utilities supplied by TradeHub.",
    iframeUrl: defaultTradeHubUrl,
    icon: PieChart,
    iconKey: "pie-chart",
    category: "Tools",
    requiredAccessTier: "100",
    enabled: true,
    sortOrder: 5
  },
  {
    id: "calculators",
    title: "Calculators",
    slug: "calculators",
    iframeUrl: defaultTradeHubUrl,
    icon: CircleDollarSign,
    iconKey: "circle-dollar-sign",
    category: "Tools",
    requiredAccessTier: "free",
    enabled: true,
    sortOrder: 6
  },
  {
    id: "sessions",
    title: "Sessions",
    slug: "sessions",
    iframeUrl: defaultTradeHubUrl,
    icon: CalendarDays,
    iconKey: "calendar-days",
    category: "Markets",
    requiredAccessTier: "free",
    enabled: true,
    sortOrder: 7
  },
  {
    id: "news",
    title: "News",
    slug: "news",
    iframeUrl: defaultTradeHubUrl,
    icon: Newspaper,
    iconKey: "newspaper",
    category: "Markets",
    requiredAccessTier: "free",
    enabled: true,
    sortOrder: 8
  },
  {
    id: "journaling",
    title: "Journaling",
    slug: "journaling",
    iframeUrl: defaultTradeHubUrl,
    icon: BookOpen,
    iconKey: "book-open",
    category: "Tools",
    requiredAccessTier: "100",
    enabled: true,
    sortOrder: 9
  },
  {
    id: "academy",
    title: "Academy",
    slug: "academy",
    iframeUrl: defaultTradeHubUrl,
    icon: GraduationCap,
    iconKey: "graduation-cap",
    category: "Education",
    requiredAccessTier: "free",
    enabled: true,
    sortOrder: 10
  }
];

export const accessChecklist = [
  { label: "Create broker account", status: "Complete" },
  { label: "Use LWC referral link", status: "Complete" },
  { label: "Fund account", status: "Pending" },
  { label: "Admin verification", status: "Pending" },
  { label: "Access unlocked", status: "Locked" }
];

export const liveCalls = [
  {
    title: "Weekly Market Preparation",
    platform: "YouTube Live",
    startsAt: "Thu, 19:00 SAST",
    audience: "All registered members",
    status: "RSVP open",
    description: "Market structure, risk preparation, and community Q&A."
  },
  {
    title: "Broker Unlock Walkthrough",
    platform: "Zoom",
    startsAt: "Sat, 10:00 SAST",
    audience: "Pending users",
    status: "Draft",
    description: "Step-by-step guidance for the verification checklist."
  }
];

export const strategyItems = [
  {
    title: "Placeholder Strategy 01",
    type: "Checklist",
    tier: "$100 Tier",
    status: "Draft content slot"
  },
  {
    title: "Placeholder Strategy 02",
    type: "Video or document",
    tier: "$500 Tier",
    status: "Awaiting Dalton upload"
  }
];

export const courseItems = [
  {
    title: "Beginner Trading Foundations",
    format: "Course placeholder",
    tier: "Free",
    status: "Ready for upload"
  },
  {
    title: "Risk and Discipline Workshop",
    format: "Video placeholder",
    tier: "$100 Tier",
    status: "Draft"
  },
  {
    title: "Market Support Library",
    format: "Resource collection",
    tier: "$500 Tier",
    status: "Future-ready"
  }
];

export const proofItems = [
  {
    title: "Withdrawal proof placeholder",
    category: "Withdrawal",
    status: "Awaiting approved media"
  },
  {
    title: "Competition result placeholder",
    category: "Competition",
    status: "Awaiting approved media"
  },
  {
    title: "Client success story placeholder",
    category: "Testimonial",
    status: "Draft"
  }
];

export const announcements = [
  {
    title: "Terminal V1 workspace is live",
    content: "LWC dashboard areas are now available for testing with configurable placeholder records.",
    audience: "All users",
    pinned: true
  },
  {
    title: "Broker verification reminders",
    content: "Pending users should complete the broker unlock checklist before requesting admin review.",
    audience: "Pending users",
    pinned: false
  }
];

export const referralRows = [
  {
    name: "Avery M.",
    status: "registered",
    brokerStatus: "pending verification",
    tier: "Free",
    joined: "2026-06-12"
  },
  {
    name: "Kai R.",
    status: "verified",
    brokerStatus: "approved",
    tier: "$100 Tier",
    joined: "2026-06-18"
  },
  {
    name: "Mila T.",
    status: "clicked",
    brokerStatus: "not started",
    tier: "Free",
    joined: "2026-06-25"
  }
];

export const verificationRows = [
  {
    name: "Nomsa Dlamini",
    email: "nomsa@example.com",
    broker: "Configured broker placeholder",
    claimedTier: "$100 Tier",
    status: "Pending Verification",
    notes: "Awaiting broker report match"
  },
  {
    name: "Liam Jacobs",
    email: "liam@example.com",
    broker: "Configured broker placeholder",
    claimedTier: "$500 Tier",
    status: "Approved",
    notes: "Unlocked by admin"
  },
  {
    name: "Masego Nkosi",
    email: "masego@example.com",
    broker: "Configured broker placeholder",
    claimedTier: "$100 Tier",
    status: "Review Needed",
    notes: "Email mismatch to check"
  }
];

export const auditEvents = [
  {
    actor: "super_admin",
    action: "approved_tier",
    entity: "broker_verification",
    detail: "$100 Tier unlock recorded"
  },
  {
    actor: "dalton_admin",
    action: "created_announcement",
    entity: "announcements",
    detail: "Pinned announcement published"
  },
  {
    actor: "super_admin",
    action: "updated_iframe_item",
    entity: "tradehub_iframe_items",
    detail: "Signals required tier changed"
  }
];

export const adminCards = [
  {
    title: "Overview",
    href: "/admin",
    mode: "home",
    icon: LayoutDashboard,
    body: "Return to the admin command center overview."
  },
  {
    title: "Broker Verification",
    href: "/admin/verification",
    mode: "verification",
    icon: UserRoundCheck,
    body: "Search pending users, approve tiers, suspend or expire access, and record notes."
  },
  {
    title: "Content CMS",
    href: "/admin/content",
    mode: "content",
    icon: FileText,
    body: "Manage proof, testimonials, live calls, strategies, courses, announcements, and notifications."
  },
  {
    title: "Results and Proof",
    href: "/admin/results-proof",
    mode: "results-proof",
    icon: BadgeCheck,
    body: "Create proof categories, upload or replace images, and publish result cards for members."
  },
  {
    title: "Announcements",
    href: "/admin/announcements",
    mode: "announcements",
    icon: Megaphone,
    body: "Create, schedule, archive, and reuse member and client announcements."
  },
  {
    title: "Live Calls",
    href: "/admin/live-calls",
    mode: "live-calls",
    icon: CalendarDays,
    body: "Create, publish, edit, and delete live events, including RSVP capacity and calendar details."
  },
  {
    title: "Referral Tree",
    href: "/admin/referrals",
    mode: "referrals",
    icon: Network,
    body: "Review direct referrals and keep the database ready for multi-level hierarchy."
  },
  {
    title: "TradeHub Iframes",
    href: "/admin/iframes",
    mode: "iframes",
    icon: Landmark,
    body: "Add, edit, disable, reorder, and tier-lock iframe records without code changes."
  },
  {
    title: "TradeHub Link Settings",
    href: "/admin/settings",
    mode: "settings",
    icon: Settings,
    body: "Update the shared TradeHub login, sign-up, terminal, and referral link in one place."
  },
  {
    title: "Email Delivery",
    href: "/admin/email-settings",
    mode: "email-settings",
    icon: Settings,
    body: "Securely configure the SMTP provider that delivers support requests to the team inbox."
  },
  {
    title: "Affiliate Links",
    href: "/admin/affiliate-links",
    mode: "affiliate-links",
    icon: Handshake,
    body: "Configure broker, challenge, copy-trading, and training links with click tracking."
  },
  {
    title: "Audit Logs",
    href: "/admin/audit-logs",
    mode: "audit",
    icon: WalletCards,
    body: "Track sensitive admin actions and support IP/user-agent metadata in production."
  }
];
