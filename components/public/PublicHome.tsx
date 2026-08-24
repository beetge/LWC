"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { funnelPaths, proofItems, strategyItems } from "@/lib/content";
import { useTradeHubAffiliateUrl } from "@/lib/useTradeHubAffiliateUrl";

export function PublicHome() {
  const tradeHubUrl = useTradeHubAffiliateUrl();

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <BrandMark compact />
            <h1>Build trading skill with structure, tools, and discipline.</h1>
            <p>
              LWC is a premium trading education, market-support, community, and member
              terminal built for growth-focused traders in South Africa and beyond.
            </p>
            <div className="button-row">
              <Link className="btn btn-primary" href={tradeHubUrl}>
                Create Free LWC Account <ArrowRight size={16} aria-hidden />
              </Link>
              <Link className="btn btn-secondary" href="/training">
                Explore Training
              </Link>
            </div>
            <div className="hero-proof">
              <div className="panel metric">
                <strong>Free</strong>
                <span className="muted">registration path</span>
              </div>
              <div className="panel metric">
                <strong>$100</strong>
                <span className="muted">configurable tier</span>
              </div>
              <div className="panel metric">
                <strong>$500</strong>
                <span className="muted">configurable tier</span>
              </div>
            </div>
          </div>
          <div className="panel terminal-preview" aria-label="LWC Terminal preview">
            <div className="preview-topbar">
              <div>
                <span className="chip">LWC Terminal</span>
                <h2>Member command center</h2>
              </div>
              <div className="preview-dot-row" aria-hidden>
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="preview-chart">
              <svg viewBox="0 0 520 280" role="img" aria-label="Abstract trading chart preview">
                <path
                  d="M18 218 C82 188 116 204 158 162 C204 118 244 150 286 102 C336 44 374 92 420 70 C462 50 486 34 506 42"
                  fill="none"
                  stroke="#ffbf00"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M18 230 C86 214 122 224 168 190 C214 154 252 176 300 136 C342 102 384 126 432 100 C466 84 490 78 506 84"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </div>
            <div className="dashboard-grid" style={{ marginTop: 14 }}>
              {["Broker checklist", "TradeHub access", "Live call RSVP"].map((label) => (
                <div className="panel dash-card span-4" key={label}>
                  <CheckCircle2 color="#ffbf00" size={18} aria-hidden />
                  <p>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Choose your path into LWC.</h2>
            <p>
              Each funnel route is built as its own page so the platform can educate,
              build trust, and convert without relying on one generic landing page.
            </p>
          </div>
          <div className="path-grid">
            {funnelPaths.map((path) => (
              <Link className="panel path-card" href={path.href} key={path.title}>
                <h3>{path.title}</h3>
                <p>{path.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section founder-panel">
        <div className="container split">
          <div className="page-copy">
            <h2>Founder-led, brand-first, and built to scale.</h2>
            <p>
              Dalton is positioned publicly as founder, leader, trading coach, and
              entrepreneur. LWC remains the independent brand with a future-ready
              education ecosystem behind it.
            </p>
            <div className="button-row">
              <Link className="btn btn-primary" href="/about">
                About LWC
              </Link>
              <Link className="btn btn-secondary" href="/terminal">
                Preview Terminal
              </Link>
            </div>
          </div>
          <div className="feature-grid">
            {[
              { icon: ShieldCheck, title: "Risk-aware guidance", body: "Education and support without guaranteed-profit claims." },
              { icon: UsersRound, title: "Community development", body: "Member workflows for live calls, updates, support, and learning." },
              { icon: Sparkles, title: "Premium terminal", body: "A branded hub for access, tools, content, and referrals." }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div className="panel feature-card" key={item.title}>
                  <Icon color="#ffbf00" size={24} aria-hidden />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Proof, strategies, and testimonials are CMS-ready.</h2>
            <p>
              V1 ships with clean placeholders so real approved media can be uploaded
              later without inventing results or hard-coding unsupported claims.
            </p>
          </div>
          <div className="proof-grid">
            {[...proofItems, ...strategyItems].slice(0, 5).map((item) => (
              <div className="panel proof-card" key={item.title}>
                <span className="badge muted-badge">Admin managed</span>
                <h3>{item.title}</h3>
                <p>{"status" in item ? item.status : "Ready for approved upload"}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container section-heading">
          <h2>Enter the terminal and start with the free account path.</h2>
          <div className="button-row">
            <Link className="btn btn-primary" href={tradeHubUrl}>
              Create Free Account
            </Link>
            <Link className="btn btn-secondary" href="/risk-disclaimer">
              Read Risk Disclaimer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
