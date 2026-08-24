"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicPage as PublicPageType } from "@/lib/content";
import { useTradeHubAffiliateUrl } from "@/lib/useTradeHubAffiliateUrl";

type PublicPageProps = {
  page: PublicPageType;
};

export function PublicPage({ page }: PublicPageProps) {
  const tradeHubUrl = useTradeHubAffiliateUrl();

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="page-copy">
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
            <div className="button-row">
              <Link className="btn btn-primary" href={page.cta.includes("Return") ? "/" : tradeHubUrl}>
                {page.cta} <ArrowRight size={16} aria-hidden />
              </Link>
              {page.secondaryCta && (
                <Link className="btn btn-secondary" href="/contact">
                  {page.secondaryCta}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container feature-grid">
          {page.sections.map((section) => (
            <article className="panel feature-card" key={section.title}>
              <h3>{section.title}</h3>
              <p>{section.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
