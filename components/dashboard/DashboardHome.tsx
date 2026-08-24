"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Copy, ExternalLink } from "lucide-react";
import {
  accessChecklist,
  announcements,
  liveCalls,
  proofItems,
  referralRows,
  strategyItems,
  tradeHubItems
} from "@/lib/content";
import { buildTradeHubReferralUrl } from "@/lib/tradehub";
import { useTradeHubAffiliateUrl } from "@/lib/useTradeHubAffiliateUrl";

type DemoUser = {
  firstName: string;
  email: string;
  role: string;
  accessStatus: string;
  referralCode: string;
};

export function DashboardHome() {
  const tradeHubUrl = useTradeHubAffiliateUrl();
  const [user, setUser] = useState<DemoUser>({
    firstName: "Dalton",
    email: "member@lwc.com",
    role: "super_admin",
    accessStatus: "Verified $500 Tier",
    referralCode: "LWC-DALTON"
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("lwc_demo_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const referralLink = buildTradeHubReferralUrl(tradeHubUrl, user.referralCode);

  async function copyReferral() {
    await navigator.clipboard.writeText(referralLink);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <main className="dashboard-content">
      <div className="dashboard-title">
        <div>
          <h1>Welcome back, {user.firstName}</h1>
          <p>
            Track access status, continue broker verification, open TradeHub tools, RSVP
            for live calls, and manage referrals from the LWC Terminal.
          </p>
        </div>
        <span className="badge success">{user.accessStatus}</span>
      </div>

      <div className="dashboard-grid">
        <section className="panel dash-card span-4">
          <h2>Membership status</h2>
          <p>Current role: {user.role.replace("_", " ")}</p>
          <ul className="status-list">
            <li>
              Free dashboard areas <span className="badge success">Open</span>
            </li>
            <li>
              Premium tools <span className="badge">Tier controlled</span>
            </li>
            <li>
              Admin workflow <span className="badge info">Demo enabled</span>
            </li>
          </ul>
        </section>

        <section className="panel dash-card span-4">
          <h2>Broker unlock checklist</h2>
          <ul className="status-list">
            {accessChecklist.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                <span className={item.status === "Complete" ? "badge success" : "badge muted-badge"}>
                  {item.status}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel dash-card span-4">
          <h2>Next live call</h2>
          <p>{liveCalls[0].description}</p>
          <ul className="status-list">
            <li>
              Platform <span>{liveCalls[0].platform}</span>
            </li>
            <li>
              Starts <span>{liveCalls[0].startsAt}</span>
            </li>
          </ul>
          <Link className="btn btn-primary" href="/dashboard/live-calls">
            RSVP <ArrowRight size={16} aria-hidden />
          </Link>
        </section>

        <section className="panel dash-card span-12">
          <div className="section-heading" style={{ marginBottom: 18 }}>
            <h2>TradeHub quick access</h2>
            <Link className="btn btn-secondary" href="/dashboard/tradehub">
              View all <ExternalLink size={16} aria-hidden />
            </Link>
          </div>
          <div className="tool-grid">
            {tradeHubItems.slice(0, 5).map((item) => {
              const Icon = item.icon;
              return (
                <Link className="tool-card" href={`/dashboard/tradehub?tool=${item.slug}`} key={item.id}>
                  <Icon size={22} aria-hidden />
                  <strong>{item.title}</strong>
                  <span className="badge">{item.requiredAccessTier === "free" ? "Free" : `$${item.requiredAccessTier}`}</span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="panel dash-card span-4">
          <h2>Strategy Vault</h2>
          <ul className="activity-list">
            {strategyItems.map((item) => (
              <li key={item.title}>
                <span>{item.title}</span>
                <span className="badge muted-badge">{item.status}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel dash-card span-4">
          <h2>Latest announcement</h2>
          <p>{announcements[0].content}</p>
          <span className="badge">{announcements[0].audience}</span>
        </section>

        <section className="panel dash-card span-4">
          <h2>IB Hub summary</h2>
          <p>Your unique referral link is ready for approved member signup flows.</p>
          <button className="btn btn-secondary" type="button" onClick={copyReferral}>
            <Copy size={16} aria-hidden />
            {copied ? "Copied" : "Copy referral link"}
          </button>
          <ul className="status-list">
            <li>
              Direct referrals <span>{referralRows.length}</span>
            </li>
            <li>
              Verified referrals <span>{referralRows.filter((row) => row.status === "verified").length}</span>
            </li>
          </ul>
        </section>

        <section className="panel dash-card span-12">
          <h2>Recent updates</h2>
          <div className="proof-grid">
            {proofItems.map((item) => (
              <div className="panel proof-card" key={item.title}>
                <CheckCircle2 color="#ffbf00" size={18} aria-hidden />
                <h3>{item.title}</h3>
                <p>{item.status}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
