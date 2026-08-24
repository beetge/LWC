"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, LockKeyhole, LoaderCircle } from "lucide-react";
import {
  getTradeHubIcon,
  normalizeAccessTier,
  normalizeTradeHubIconKey,
  tradeHubItems,
  defaultTradeHubUrl,
  type AccessTier,
  type TradeHubItem
} from "@/lib/content";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";
import { useTradeHubAffiliateUrl } from "@/lib/useTradeHubAffiliateUrl";

type TradeHubIframeRow = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  iframe_url: string;
  icon: string | null;
  category: string | null;
  required_access_tier: string | null;
  enabled: boolean;
  sort_order: number | null;
};

type DemoUser = {
  accessStatus?: string;
};

export function TradeHubFrame() {
  const tradeHubUrl = useTradeHubAffiliateUrl();
  const [items, setItems] = useState<TradeHubItem[]>(() =>
    tradeHubItems.filter((item) => item.enabled).sort((a, b) => a.sortOrder - b.sortOrder)
  );
  const [activeSlug, setActiveSlug] = useState(() => getToolSlugFromLocation() ?? tradeHubItems[0].slug);
  const [frameState, setFrameState] = useState<"loading" | "loaded" | "error">("loading");
  const [sourceNote, setSourceNote] = useState(hasSupabaseConfig() ? "Loading CMS iframe records." : "Using local iframe defaults.");
  const [userTier, setUserTier] = useState<AccessTier>("free");

  useEffect(() => {
    const stored = localStorage.getItem("lwc_demo_user");
    if (!stored) return;

    try {
      const parsed = JSON.parse(stored) as DemoUser;
      setUserTier(accessStatusToTier(parsed.accessStatus));
    } catch {
      setUserTier("free");
    }
  }, []);

  useEffect(() => {
    async function loadTradeHubItems() {
      if (!hasSupabaseConfig()) return;

      try {
        const supabase = getSupabaseBrowserClient();
        const { data, error } = await supabase
          .from("tradehub_iframe_items")
          .select("id,title,slug,description,iframe_url,icon,category,required_access_tier,enabled,sort_order")
          .eq("enabled", true)
          .order("sort_order", { ascending: true });

        if (error) throw error;

        if (data?.length) {
          setItems(data.map(mapTradeHubRow));
          setSourceNote("Loaded from TradeHub iframe CMS.");
          return;
        }

        setSourceNote("No CMS iframe records found yet; using local defaults.");
      } catch {
        setSourceNote("CMS iframe records could not be loaded; using local defaults.");
      }
    }

    void loadTradeHubItems();
  }, []);

  useEffect(() => {
    if (!items.some((item) => item.slug === activeSlug) && items[0]) {
      setActiveSlug(getToolSlugFromLocation() ?? items[0].slug);
    }
  }, [activeSlug, items]);

  useEffect(() => {
    setFrameState("loading");
  }, [activeSlug]);

  const resolvedItems = useMemo(
    () =>
      items.map((item) =>
        item.iframeUrl === defaultTradeHubUrl || item.iframeUrl === "https://tradehub-app.com/Dashboard"
          ? { ...item, iframeUrl: tradeHubUrl }
          : item
      ),
    [items, tradeHubUrl]
  );
  const active = useMemo(
    () => resolvedItems.find((item) => item.slug === activeSlug) ?? resolvedItems[0],
    [activeSlug, resolvedItems]
  );
  const hasAccess = active ? tierRank(userTier) >= tierRank(active.requiredAccessTier) : false;
  const ActiveIcon = active.icon;

  return (
    <main className="dashboard-content">
      <div className="dashboard-title">
        <div>
          <h1>TradeHub Tools</h1>
          <p>
            LWC wraps approved TradeHub tools inside the terminal. These URLs are
            admin-configurable and can be tier-restricted.
          </p>
          <p className="muted">{sourceNote}</p>
        </div>
      </div>

      <div className="tool-grid" style={{ marginBottom: 16 }}>
        {resolvedItems.map((item) => {
          const Icon = item.icon;
          const locked = tierRank(userTier) < tierRank(item.requiredAccessTier);
          return (
            <button
              className={`tool-card ${item.slug === activeSlug ? "active" : ""}`}
              type="button"
              key={item.id}
              onClick={() => setActiveSlug(item.slug)}
              aria-pressed={item.slug === activeSlug}
            >
              <Icon size={22} aria-hidden />
              <strong>{item.title}</strong>
              <span className={locked ? "badge muted-badge" : "badge"}>
                {locked ? <LockKeyhole size={12} aria-hidden /> : null}
                {formatTier(item.requiredAccessTier)}
              </span>
            </button>
          );
        })}
      </div>

      {active ? (
      <section className="panel iframe-wrap">
        <div className="iframe-header">
          <div>
            <span className="chip">
              <ActiveIcon size={14} aria-hidden />
              {active.category}
            </span>
            <h2>{active.title}</h2>
            <p className="muted">{active.description ?? "Configured TradeHub iframe item."}</p>
          </div>
          <Link className="btn btn-secondary" href={active.iframeUrl} target="_blank">
            Open in new tab <ExternalLink size={16} aria-hidden />
          </Link>
        </div>
        <div className={`iframe-frame ${hasAccess ? "" : "locked"}`}>
          {hasAccess ? (
            <>
              <iframe
                title={active.title}
                src={active.iframeUrl}
                loading="lazy"
                onLoad={() => setFrameState("loaded")}
                onError={() => setFrameState("error")}
              />
              {frameState === "loading" && (
                <div className="iframe-status" role="status">
                  <LoaderCircle size={18} aria-hidden />
                  Loading TradeHub.
                </div>
              )}
            </>
          ) : (
            <div className="iframe-locked">
              <LockKeyhole size={24} aria-hidden />
              <h3>{formatTier(active.requiredAccessTier)} access required</h3>
              <p>
                Your current LWC demo session is {formatTier(userTier)}. Complete broker verification
                or ask admin to unlock this TradeHub iframe item.
              </p>
            </div>
          )}
          <div className="iframe-fallback">
            <LoaderCircle size={16} aria-hidden />{" "}
            {frameState === "error"
              ? "TradeHub did not load in the iframe."
              : "If TradeHub blocks embedding or browser cookies interrupt login,"}{" "}
            use Open in new tab. Future SSO can be added as an extension point.
          </div>
        </div>
      </section>
      ) : (
        <section className="panel dash-card">
          <h2>No TradeHub iframe items are enabled.</h2>
          <p>Enable at least one iframe item in the TradeHub iframe CMS.</p>
        </section>
      )}
    </main>
  );
}

function getToolSlugFromLocation() {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("tool");
}

function mapTradeHubRow(row: TradeHubIframeRow): TradeHubItem {
  const iconKey = normalizeTradeHubIconKey(row.icon);

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    description: row.description ?? undefined,
    iframeUrl: row.iframe_url,
    icon: getTradeHubIcon(iconKey),
    iconKey,
    category: row.category ?? "Tools",
    requiredAccessTier: normalizeAccessTier(row.required_access_tier),
    enabled: row.enabled,
    sortOrder: row.sort_order ?? 0
  };
}

function accessStatusToTier(status?: string): AccessTier {
  if (!status) return "free";
  if (status.includes("$500")) return "500";
  if (status.includes("$100")) return "100";
  return "free";
}

function tierRank(tier: AccessTier) {
  if (tier === "500") return 2;
  if (tier === "100") return 1;
  return 0;
}

function formatTier(tier: AccessTier) {
  return tier === "free" ? "Free" : `$${tier}`;
}
