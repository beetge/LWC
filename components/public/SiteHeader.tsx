"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteNav } from "@/lib/content";
import { BrandMark } from "./BrandMark";
import { useTradeHubAffiliateUrl } from "@/lib/useTradeHubAffiliateUrl";

export function SiteHeader() {
  const tradeHubUrl = useTradeHubAffiliateUrl();

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <BrandMark />
        <nav className="nav-links" aria-label="Public navigation">
          {siteNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="button-row">
          <Link className="btn btn-secondary" href={tradeHubUrl}>
            Login
          </Link>
          <Link className="btn btn-primary" href={tradeHubUrl}>
            Create Account <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </header>
  );
}
