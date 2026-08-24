"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, Plus, Save } from "lucide-react";
import {
  adminCards,
  auditEvents,
  getTradeHubIcon,
  normalizeAccessTier,
  normalizeTradeHubIconKey,
  proofItems,
  referralRows,
  tradeHubIconOptions,
  tradeHubItems,
  type AccessTier,
  type TradeHubIconKey,
  type TradeHubItem,
  verificationRows
} from "@/lib/content";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";
import {
  affiliateSettingKey,
  cacheTradeHubAffiliateUrl,
  isHttpsUrl
} from "@/lib/tradehub";
import { useTradeHubAffiliateUrl } from "@/lib/useTradeHubAffiliateUrl";
import { SmtpSettings } from "@/components/dashboard/SmtpSettings";
import { AnnouncementManager } from "@/components/dashboard/AnnouncementManager";
import { ResultsProofManager } from "@/components/dashboard/ResultsProofManager";
import { LiveCallsManager } from "@/components/dashboard/LiveCalls";

type AdminDashboardProps = {
  mode?: AdminMode;
};

type AdminMode =
  | "home"
  | "verification"
  | "content"
  | "results-proof"
  | "announcements"
  | "live-calls"
  | "referrals"
  | "iframes"
  | "settings"
  | "email-settings"
  | "affiliate-links"
  | "audit";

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

export function AdminDashboard({ mode = "home" }: AdminDashboardProps) {
  const [saved, setSaved] = useState(false);

  function fakeSave() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1400);
  }

  return (
    <main className="dashboard-content">
      <div className="admin-workspace">
        <aside className="panel admin-nav-panel">
          <div className="admin-nav-heading">
            <span>Admin workspace</span>
            <strong>Command center</strong>
          </div>
          <nav className="admin-nav" aria-label="Admin command center navigation">
            {adminCards.map((item) => {
              const Icon = item.icon;
              const active = item.mode === mode || (mode === "home" && item.mode === "home");
              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className={`admin-nav-link ${active ? "active" : ""}`}
                  href={item.href}
                  key={item.href}
                >
                  <Icon aria-hidden />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="admin-workspace-content">
          <div className="dashboard-title">
            <div>
              <h1>{mode === "home" ? "Admin Command Center" : adminTitle(mode)}</h1>
              <p>
                Super Admin can manage users, tiers, broker verification, content,
                referrals, TradeHub iframe records, affiliate links, notifications, and audit logs.
              </p>
            </div>
            {saved && <span className="badge success">Saved</span>}
          </div>

          {mode === "home" && (
            <section className="panel dash-card admin-welcome">
              <h2>Choose an admin area</h2>
              <p>
                Use the command center navigation to move between verification, content, referrals,
                integrations, links, email delivery, and audit controls.
              </p>
            </section>
          )}

          {mode === "verification" && (
        <section className="panel dash-card admin-table">
          <h2>Broker verification table</h2>
          {verificationRows.map((row) => (
            <div className="table-row" key={row.email}>
              <strong>{row.name}</strong>
              <span>{row.email}</span>
              <span>{row.claimedTier}</span>
              <span className="badge">{row.status}</span>
              <div className="button-row">
                <button className="btn btn-secondary" type="button" onClick={fakeSave}>
                  Approve $100
                </button>
                <button className="btn btn-secondary" type="button" onClick={fakeSave}>
                  Approve $500
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {mode === "content" && (
        <div className="dashboard-grid">
          {proofItems.map((item) => (
            <form className="panel dash-card span-4" key={item.title}>
              <span className="badge">{item.category}</span>
              <h2>{item.title}</h2>
              <div className="field">
                <label htmlFor={`${item.title}-title`}>Display title</label>
                <input id={`${item.title}-title`} defaultValue={item.title} />
              </div>
              <div className="field">
                <label htmlFor={`${item.title}-status`}>Status</label>
                <select id={`${item.title}-status`} defaultValue="draft">
                  <option value="draft">Draft</option>
                  <option value="approved">Approved</option>
                  <option value="hidden">Hidden</option>
                </select>
              </div>
              <button className="btn btn-primary" type="button" onClick={fakeSave}>
                <Save size={16} aria-hidden />
                Save
              </button>
            </form>
          ))}
        </div>
      )}

      {mode === "results-proof" && <ResultsProofManager onSaved={fakeSave} />}

      {mode === "announcements" && <AnnouncementManager onSaved={fakeSave} />}

      {mode === "live-calls" && <LiveCallsManager onSaved={fakeSave} />}

      {mode === "referrals" && (
        <section className="panel dash-card">
          <h2>Super Admin referral tree preview</h2>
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

      {mode === "iframes" && (
        <TradeHubIframeCms onSaved={fakeSave} />
      )}

      {mode === "settings" && <TradeHubLinkSettings onSaved={fakeSave} />}

      {mode === "email-settings" && <SmtpSettings onSaved={fakeSave} />}

      {mode === "affiliate-links" && <AffiliateLinks />}

      {mode === "audit" && (
        <section className="panel dash-card">
          <h2>Audit log viewer</h2>
          {auditEvents.map((event) => (
            <div className="table-row" key={`${event.actor}-${event.action}`}>
              <strong>{event.actor}</strong>
              <span>{event.action}</span>
              <span>{event.entity}</span>
              <span>
                <CheckCircle2 color="#16a34a" size={16} aria-hidden /> {event.detail}
              </span>
            </div>
          ))}
        </section>
      )}
        </div>
      </div>
    </main>
  );
}

function AffiliateLinks() {
  return (
    <section className="panel dash-card admin-welcome">
      <h2>Affiliate links</h2>
      <p>
        Manage broker, challenge, copy-trading, and training partner links here. Shared TradeHub links
        are maintained separately in TradeHub Link Settings.
      </p>
      <Link className="btn btn-primary" href="/admin/settings">
        Open TradeHub link settings
      </Link>
    </section>
  );
}

function TradeHubLinkSettings({ onSaved }: { onSaved: () => void }) {
  const configuredUrl = useTradeHubAffiliateUrl();
  const [url, setUrl] = useState(configuredUrl);
  const [message, setMessage] = useState(
    hasSupabaseConfig()
      ? "Loading the shared TradeHub link."
      : "Supabase is not configured; changes are saved for this browser session."
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => setUrl(configuredUrl), [configuredUrl]);

  async function saveSettings() {
    const nextUrl = url.trim();
    if (!isHttpsUrl(nextUrl)) {
      setMessage("Enter a valid HTTPS TradeHub URL.");
      return;
    }

    setSaving(true);
    try {
      if (hasSupabaseConfig()) {
        const supabase = getSupabaseBrowserClient();
        const { error } = await supabase.from("platform_settings").upsert(
          {
            key: affiliateSettingKey,
            value: nextUrl,
            description: "Shared TradeHub login, sign-up, terminal, and referral URL.",
            updated_at: new Date().toISOString()
          },
          { onConflict: "key" }
        );
        if (error) throw error;
      }

      cacheTradeHubAffiliateUrl(nextUrl);
      setMessage(
        hasSupabaseConfig()
          ? "Saved. The shared TradeHub link is now updated across LWC."
          : "Saved locally. Configure Supabase to apply this setting for every visitor."
      );
      onSaved();
    } catch {
      setMessage("Could not save the shared link. Check Supabase policies and credentials.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="panel dash-card admin-link-settings">
      <div className="section-heading compact-heading">
        <div>
          <h2>Main TradeHub affiliate link</h2>
          <p>{message}</p>
        </div>
      </div>
      <div className="field">
        <label htmlFor="tradehub-affiliate-url">Login, register, terminal, and referral URL</label>
        <input
          id="tradehub-affiliate-url"
          type="url"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://tradehub-app.com/login?..."
        />
      </div>
      <p className="muted">
        This one link powers all LWC login and sign-up calls to action, the default TradeHub terminal
        destination, and generated member referral links. Individual iframe records can still use a custom URL.
      </p>
      <button className="btn btn-primary" type="button" onClick={() => void saveSettings()}>
        <Save size={16} aria-hidden />
        {saving ? "Saving" : "Save shared link"}
      </button>
    </section>
  );
}

function TradeHubIframeCms({ onSaved }: { onSaved: () => void }) {
  const tradeHubUrl = useTradeHubAffiliateUrl();
  const [items, setItems] = useState<TradeHubItem[]>(() => sortedTradeHubDefaults());
  const [message, setMessage] = useState(
    hasSupabaseConfig() ? "Loading CMS iframe records." : "Supabase is not configured; edits are local to this browser session."
  );
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    async function loadItems() {
      if (!hasSupabaseConfig()) return;

      try {
        const supabase = getSupabaseBrowserClient();
        const { data, error } = await supabase
          .from("tradehub_iframe_items")
          .select("id,title,slug,description,iframe_url,icon,category,required_access_tier,enabled,sort_order")
          .order("sort_order", { ascending: true });

        if (error) throw error;

        if (data?.length) {
          setItems(data.map(mapTradeHubRow));
          setMessage("Loaded iframe records from Supabase.");
          return;
        }

        setMessage("No Supabase iframe records found yet; defaults are ready to save.");
      } catch {
        setMessage("Could not load Supabase iframe records; defaults are shown for editing.");
      }
    }

    void loadItems();
  }, []);

  function updateItem(id: string, patch: Partial<TradeHubItem>) {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              ...patch,
              icon: patch.iconKey ? getTradeHubIcon(patch.iconKey) : item.icon
            }
          : item
      )
    );
  }

  function addItem() {
    const sortOrder = items.length ? Math.max(...items.map((item) => item.sortOrder)) + 1 : 1;
    const id = `local-${crypto.randomUUID()}`;

    setItems((current) => [
      ...current,
      {
        id,
        title: "New TradeHub Item",
        slug: `tradehub-item-${sortOrder}`,
        description: "",
        iframeUrl: tradeHubUrl,
        icon: getTradeHubIcon("target"),
        iconKey: "target",
        category: "Tools",
        requiredAccessTier: "free",
        enabled: true,
        sortOrder
      }
    ]);
  }

  async function saveItem(item: TradeHubItem) {
    if (!isHttpsUrl(item.iframeUrl)) {
      setMessage(`"${item.title}" must use a valid HTTPS iframe URL.`);
      return;
    }

    setSavingId(item.id);

    try {
      if (!hasSupabaseConfig()) {
        setMessage(`Saved "${item.title}" locally for this browser session.`);
        onSaved();
        return;
      }

      const supabase = getSupabaseBrowserClient();
      const payload = {
        title: item.title,
        slug: item.slug,
        description: item.description?.trim() || null,
        iframe_url: item.iframeUrl,
        icon: item.iconKey,
        category: item.category,
        required_access_tier: item.requiredAccessTier,
        enabled: item.enabled,
        sort_order: item.sortOrder
      };

      const query = isUuid(item.id)
        ? supabase.from("tradehub_iframe_items").update(payload).eq("id", item.id).select().single()
        : supabase.from("tradehub_iframe_items").upsert(payload, { onConflict: "slug" }).select().single();

      const { data, error } = await query;
      if (error) throw error;

      if (data) {
        const savedItem = mapTradeHubRow(data as TradeHubIframeRow);
        setItems((current) => current.map((existing) => (existing.id === item.id ? savedItem : existing)));
      }

      setMessage(`Saved "${item.title}" to Supabase.`);
      onSaved();
    } catch {
      setMessage(`Could not save "${item.title}". Check Supabase policies and credentials.`);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <section className="panel dash-card admin-iframe-cms">
      <div className="section-heading compact-heading">
        <div>
          <h2>TradeHub iframe CMS</h2>
          <p>{message}</p>
        </div>
        <button className="btn btn-secondary" type="button" onClick={addItem}>
          <Plus size={16} aria-hidden />
          Add item
        </button>
      </div>

      <div className="iframe-cms-list">
        {items.map((item) => (
          <form className="iframe-cms-row" key={item.id}>
            <div className="field">
              <label htmlFor={`${item.id}-title`}>Title</label>
              <input
                id={`${item.id}-title`}
                value={item.title}
                onChange={(event) => updateItem(item.id, { title: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor={`${item.id}-slug`}>Slug</label>
              <input
                id={`${item.id}-slug`}
                value={item.slug}
                onChange={(event) => updateItem(item.id, { slug: slugifyInput(event.target.value) })}
              />
            </div>
            <div className="field span-2">
              <label htmlFor={`${item.id}-url`}>Iframe URL</label>
              <input
                id={`${item.id}-url`}
                type="url"
                value={item.iframeUrl}
                onChange={(event) => updateItem(item.id, { iframeUrl: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor={`${item.id}-category`}>Category</label>
              <input
                id={`${item.id}-category`}
                value={item.category}
                onChange={(event) => updateItem(item.id, { category: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor={`${item.id}-tier`}>Access tier</label>
              <select
                id={`${item.id}-tier`}
                value={item.requiredAccessTier}
                onChange={(event) => updateItem(item.id, { requiredAccessTier: event.target.value as AccessTier })}
              >
                <option value="free">Free</option>
                <option value="100">$100</option>
                <option value="500">$500</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor={`${item.id}-icon`}>Icon key</label>
              <select
                id={`${item.id}-icon`}
                value={item.iconKey}
                onChange={(event) => updateItem(item.id, { iconKey: event.target.value as TradeHubIconKey })}
              >
                {tradeHubIconOptions.map((iconKey) => (
                  <option value={iconKey} key={iconKey}>
                    {iconKey}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor={`${item.id}-sort`}>Sort order</label>
              <input
                id={`${item.id}-sort`}
                type="number"
                value={item.sortOrder}
                onChange={(event) => updateItem(item.id, { sortOrder: Number(event.target.value) || 0 })}
              />
            </div>
            <div className="field">
              <label htmlFor={`${item.id}-enabled`}>Enabled</label>
              <select
                id={`${item.id}-enabled`}
                value={item.enabled ? "true" : "false"}
                onChange={(event) => updateItem(item.id, { enabled: event.target.value === "true" })}
              >
                <option value="true">Enabled</option>
                <option value="false">Disabled</option>
              </select>
            </div>
            <div className="field span-2">
              <label htmlFor={`${item.id}-description`}>Description</label>
              <textarea
                id={`${item.id}-description`}
                value={item.description ?? ""}
                onChange={(event) => updateItem(item.id, { description: event.target.value })}
                rows={2}
              />
            </div>
            <div className="iframe-cms-actions">
              <span className={item.enabled ? "badge success" : "badge muted-badge"}>
                {item.enabled ? "Enabled" : "Disabled"}
              </span>
              <button className="btn btn-primary" type="button" onClick={() => void saveItem(item)}>
                <Save size={16} aria-hidden />
                {savingId === item.id ? "Saving" : "Save"}
              </button>
            </div>
          </form>
        ))}
      </div>
    </section>
  );
}

function adminTitle(mode: AdminMode) {
  switch (mode) {
    case "verification":
      return "Broker Verification";
    case "content":
      return "Content and Proof CMS";
    case "results-proof":
      return "Results and Proof";
    case "announcements":
      return "Announcements";
    case "live-calls":
      return "Live Calls";
    case "referrals":
      return "Referral Management";
    case "iframes":
      return "TradeHub Iframe CMS";
    case "settings":
      return "TradeHub Link Settings";
    case "email-settings":
      return "Email Delivery Settings";
    case "affiliate-links":
      return "Affiliate Links";
    case "audit":
      return "Audit Logs";
    default:
      return "Admin Command Center";
  }
}

function sortedTradeHubDefaults() {
  return [...tradeHubItems].sort((a, b) => a.sortOrder - b.sortOrder);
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

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function slugifyInput(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
