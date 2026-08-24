"use client";

import { useState } from "react";
import { Copy, Download } from "lucide-react";
import {
  courseItems,
  proofItems,
  referralRows,
  strategyItems,
  verificationRows
} from "@/lib/content";
import { buildTradeHubReferralUrl } from "@/lib/tradehub";
import { useTradeHubAffiliateUrl } from "@/lib/useTradeHubAffiliateUrl";
import { SupportRequestForm } from "@/components/support/SupportRequestForm";
import { AnnouncementFeed } from "@/components/dashboard/AnnouncementFeed";
import { LiveCallsBoard } from "@/components/dashboard/LiveCalls";

type DashboardSectionProps = {
  title: string;
  description: string;
  kind:
    | "strategy"
    | "live-calls"
    | "courses"
    | "copy-trading"
    | "ib"
    | "verification"
    | "proof"
    | "announcements"
    | "support"
    | "settings";
};

export function DashboardSection({ title, description, kind }: DashboardSectionProps) {
  const tradeHubUrl = useTradeHubAffiliateUrl();
  const [copied, setCopied] = useState(false);

  async function copyReferral() {
    await navigator.clipboard.writeText(buildTradeHubReferralUrl(tradeHubUrl, "LWC-DALTON"));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <main className="dashboard-content">
      <div className="dashboard-title">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
      <div className="dashboard-grid">
        {kind === "strategy" &&
          strategyItems.map((item) => (
            <article className="panel dash-card span-6" key={item.title}>
              <span className="badge">{item.tier}</span>
              <h2>{item.title}</h2>
              <p>{item.type}. {item.status}.</p>
            </article>
          ))}

        {kind === "live-calls" && <LiveCallsBoard />}

        {kind === "courses" &&
          courseItems.map((item) => (
            <article className="panel dash-card span-4" key={item.title}>
              <span className="badge">{item.tier}</span>
              <h2>{item.title}</h2>
              <p>{item.format}. {item.status}.</p>
            </article>
          ))}

        {kind === "copy-trading" && (
          <>
            {["MT5 copy trading setup", "Performance placeholder", "Broker link placeholder"].map((item) => (
              <article className="panel dash-card span-4" key={item}>
                <span className="badge muted-badge">Admin configurable</span>
                <h2>{item}</h2>
                <p>
                  This area is prepared for approved copy-trading data and partner links
                  without hard-coding final providers.
                </p>
              </article>
            ))}
          </>
        )}

        {kind === "ib" && (
          <section className="panel dash-card span-12">
            <h2>Direct referrals</h2>
            <p>Share the main TradeHub affiliate link with your referral code included.</p>
            <button className="btn btn-secondary" type="button" onClick={copyReferral}>
              <Copy size={16} aria-hidden />
              {copied ? "Copied" : "Copy referral link"}
            </button>
            {referralRows.map((row) => (
              <div className="table-row" key={row.name}>
                <strong>{row.name}</strong>
                <span>{row.status}</span>
                <span>{row.brokerStatus}</span>
                <span className="badge">{row.tier}</span>
              </div>
            ))}
          </section>
        )}

        {kind === "verification" && (
          <>
            <section className="panel dash-card span-5">
              <h2>Your unlock checklist</h2>
              <p>
                Create a third-party broker account through the configured LWC link,
                fund externally, and wait for admin verification.
              </p>
              <a className="btn btn-primary" href={tradeHubUrl}>
                Open TradeHub
              </a>
            </section>
            <section className="panel dash-card span-7">
              <h2>Verification support</h2>
              {verificationRows.slice(0, 1).map((row) => (
                <div className="table-row" key={row.email}>
                  <strong>{row.status}</strong>
                  <span>{row.claimedTier}</span>
                  <span>{row.notes}</span>
                </div>
              ))}
            </section>
          </>
        )}

        {kind === "proof" &&
          proofItems.map((item) => (
            <article className="panel dash-card span-4" key={item.title}>
              <span className="badge">{item.category}</span>
              <h2>{item.title}</h2>
              <p>{item.status}</p>
            </article>
          ))}

        {kind === "announcements" && <AnnouncementFeed />}

        {kind === "support" && (
          <SupportRequestForm
            topics={["Broker verification", "TradeHub access", "Training", "Referral programme"]}
            defaultTopic="Broker verification"
          />
        )}

        {kind === "settings" && (
          <section className="panel dash-card span-7">
            <h2>Profile basics</h2>
            <div className="field">
              <label htmlFor="display-name">Display name</label>
              <input id="display-name" defaultValue="Dalton" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" defaultValue="member@lwc.com" />
            </div>
            <button className="btn btn-secondary" type="button">
              <Download size={16} aria-hidden />
              Export account data
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
