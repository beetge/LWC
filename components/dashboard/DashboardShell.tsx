"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Bell, LogOut, Search } from "lucide-react";
import { dashboardLinks } from "@/lib/content";
import { BrandMark } from "@/components/public/BrandMark";
import { useTradeHubAffiliateUrl } from "@/lib/useTradeHubAffiliateUrl";

type DashboardShellProps = {
  children: React.ReactNode;
};

type DemoUser = {
  firstName: string;
  email: string;
  role: string;
  accessStatus: string;
  referralCode: string;
};

export function DashboardShell({ children }: DashboardShellProps) {
  const tradeHubUrl = useTradeHubAffiliateUrl();
  const pathname = usePathname();
  const [user, setUser] = useState<DemoUser | null>(null);
  const [checkedSession, setCheckedSession] = useState(false);
  const [query, setQuery] = useState("");
  const [unread, setUnread] = useState(3);

  useEffect(() => {
    const stored = localStorage.getItem("lwc_demo_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setCheckedSession(true);
  }, []);

  const visibleLinks = useMemo(() => {
    if (!query.trim()) return dashboardLinks;
    const normalized = query.toLowerCase();
    return dashboardLinks.filter((link) => link.label.toLowerCase().includes(normalized));
  }, [query]);

  function logout() {
    localStorage.removeItem("lwc_demo_user");
    window.location.assign(tradeHubUrl);
  }

  if (!checkedSession) {
    return (
      <main className="auth-layout">
        <section className="panel auth-card">
          <BrandMark />
          <h1>Opening LWC Terminal.</h1>
          <p className="muted">Checking your local demo session.</p>
        </section>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="auth-layout">
        <section className="panel auth-card">
          <BrandMark />
          <h1>Terminal access required.</h1>
          <p className="muted">
            Login or create a free account to open the LWC Terminal demo workspace.
          </p>
          <div className="button-row">
            <Link className="btn btn-primary" href="/login">
              Login
            </Link>
            <Link className="btn btn-secondary" href="/register">
              Register
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <BrandMark />
        <div className="chip" style={{ marginTop: 16 }}>
          {user.accessStatus}
        </div>
        <nav className="side-nav" aria-label="Dashboard navigation">
          {visibleLinks.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link className={`side-link ${active ? "active" : ""}`} href={item.href} key={item.href}>
                <Icon aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="dashboard-main">
        <header className="topbar">
          <label className="search-box">
            <Search size={18} aria-hidden />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search LWC content, tools, calls, FAQs"
            />
          </label>
          <div className="button-row">
            <button className="btn btn-secondary" type="button" onClick={() => setUnread(0)}>
              <Bell size={16} aria-hidden />
              {unread} unread
            </button>
            <button className="btn btn-secondary" type="button" onClick={logout}>
              <LogOut size={16} aria-hidden />
              Logout
            </button>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
