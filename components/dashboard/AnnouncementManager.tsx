"use client";

import { useEffect, useMemo, useState } from "react";
import { Archive, CalendarClock, Copy, Megaphone, Pencil, Plus, RotateCcw, Save, Send } from "lucide-react";
import { announcements as starterAnnouncements } from "@/lib/content";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";

export type AnnouncementStatus = "draft" | "scheduled" | "published" | "archived";

export type AnnouncementRecord = {
  id: string;
  title: string;
  content: string;
  audience: string;
  pinned: boolean;
  status: AnnouncementStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

const announcementStoreKey = "lwc_announcements_v1";
const audiences = ["All members & clients", "Members", "Clients", "Free users", "Pending users", "Verified members"];

function makeId() {
  return crypto.randomUUID();
}

function asLocalDateTime(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  const timezoneOffset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 16);
}

function initialDraft(): AnnouncementRecord {
  const now = new Date().toISOString();
  return {
    id: makeId(),
    title: "",
    content: "",
    audience: audiences[0],
    pinned: false,
    status: "draft",
    publishedAt: null,
    createdAt: now,
    updatedAt: now
  };
}

function starterRecords(): AnnouncementRecord[] {
  const now = new Date().toISOString();
  return starterAnnouncements.map((item, index) => ({
    id: makeId(),
    title: item.title,
    content: item.content,
    audience: item.audience === "All users" ? audiences[0] : item.audience,
    pinned: item.pinned,
    status: "published" as const,
    publishedAt: new Date(Date.now() - (index + 1) * 86_400_000).toISOString(),
    createdAt: now,
    updatedAt: now
  }));
}

function readLocalAnnouncements() {
  try {
    const saved = localStorage.getItem(announcementStoreKey);
    if (saved) return JSON.parse(saved) as AnnouncementRecord[];
  } catch {
    // Local demo storage is an optional fallback.
  }
  return starterRecords();
}

function writeLocalAnnouncements(items: AnnouncementRecord[]) {
  localStorage.setItem(announcementStoreKey, JSON.stringify(items));
}

function mapRow(row: {
  id: string; title: string; content: string; audience: string; pinned: boolean; status: string;
  published_at: string | null; created_at: string; updated_at: string;
}): AnnouncementRecord {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    audience: row.audience,
    pinned: row.pinned,
    status: ["draft", "scheduled", "published", "archived"].includes(row.status)
      ? row.status as AnnouncementStatus
      : "draft",
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function formatSchedule(value: string | null) {
  if (!value) return "No publish time";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

export function isAnnouncementVisible(item: AnnouncementRecord) {
  return (item.status === "published" || item.status === "scheduled") &&
    (!item.publishedAt || new Date(item.publishedAt).getTime() <= Date.now());
}

export function AnnouncementManager({ onSaved }: { onSaved: () => void }) {
  const [items, setItems] = useState<AnnouncementRecord[]>([]);
  const [draft, setDraft] = useState<AnnouncementRecord>(initialDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("Loading announcements.");

  useEffect(() => {
    async function load() {
      try {
        if (!hasSupabaseConfig()) {
          setItems(readLocalAnnouncements());
          setMessage("Demo mode: announcements are saved in this browser.");
          return;
        }
        const { data, error } = await getSupabaseBrowserClient()
          .from("announcements")
          .select("id,title,content,audience,pinned,status,published_at,created_at,updated_at")
          .order("pinned", { ascending: false })
          .order("published_at", { ascending: false, nullsFirst: false });
        if (error) throw error;
        setItems((data ?? []).map(mapRow));
        setMessage("Changes here are visible in the member workspace.");
      } catch {
        setItems(readLocalAnnouncements());
        setMessage("Could not reach Supabase. Changes will be kept in this browser for now.");
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  const summary = useMemo(() => ({
    active: items.filter(isAnnouncementVisible).length,
    scheduled: items.filter((item) => item.status === "scheduled" && !isAnnouncementVisible(item)).length,
    archived: items.filter((item) => item.status === "archived").length
  }), [items]);

  function updateDraft(patch: Partial<AnnouncementRecord>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function beginNew() {
    setDraft(initialDraft());
    setEditingId(null);
  }

  function edit(item: AnnouncementRecord) {
    setDraft({ ...item });
    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    const title = draft.title.trim();
    const content = draft.content.trim();
    if (!title || !content) {
      setMessage("Add a heading and description before saving.");
      return;
    }
    if (draft.status === "scheduled" && !draft.publishedAt) {
      setMessage("Choose a publish date and time before scheduling this announcement.");
      return;
    }

    const now = new Date().toISOString();
    const scheduledFor = draft.publishedAt ? new Date(draft.publishedAt).toISOString() : null;
    const effectiveStatus: AnnouncementStatus = draft.status === "published" && scheduledFor && new Date(scheduledFor) > new Date()
      ? "scheduled"
      : draft.status;
    const next = { ...draft, title, content, status: effectiveStatus, publishedAt: scheduledFor, updatedAt: now };
    setSaving(true);

    try {
      if (hasSupabaseConfig()) {
        const { data, error } = await getSupabaseBrowserClient().from("announcements").upsert({
          id: next.id,
          title: next.title,
          content: next.content,
          audience: next.audience,
          pinned: next.pinned,
          status: next.status,
          published_at: next.publishedAt,
          updated_at: now
        }).select("id,title,content,audience,pinned,status,published_at,created_at,updated_at").single();
        if (error) throw error;
        const saved = mapRow(data);
        setItems((current) => [saved, ...current.filter((item) => item.id !== saved.id)]);
        setDraft(saved);
        setEditingId(saved.id);
        setMessage(effectiveStatus === "scheduled" ? "Scheduled and ready to appear at the chosen time." : "Announcement saved and broadcast updated.");
      } else {
        setItems((current) => {
          const updated = [next, ...current.filter((item) => item.id !== next.id)];
          writeLocalAnnouncements(updated);
          return updated;
        });
        setDraft(next);
        setEditingId(next.id);
        setMessage(effectiveStatus === "scheduled" ? "Scheduled in this browser demo." : "Announcement saved in this browser demo.");
      }
      onSaved();
    } catch {
      setMessage("Could not sync this announcement. Check Supabase permissions, then try again.");
    } finally {
      setSaving(false);
    }
  }

  async function archive(item: AnnouncementRecord) {
    const next = { ...item, status: "archived" as const, updatedAt: new Date().toISOString() };
    setItems((current) => current.map((entry) => entry.id === item.id ? next : entry));
    if (!hasSupabaseConfig()) {
      writeLocalAnnouncements(items.map((entry) => entry.id === item.id ? next : entry));
      setMessage(`Archived “${item.title}”. Restore it any time to reuse it.`);
      onSaved();
      return;
    }
    const { error } = await getSupabaseBrowserClient().from("announcements")
      .update({ status: "archived", archived_at: next.updatedAt, updated_at: next.updatedAt }).eq("id", item.id);
    if (error) {
      setItems((current) => current.map((entry) => entry.id === item.id ? item : entry));
      setMessage("Could not archive the announcement. Check Supabase permissions.");
      return;
    }
    setMessage(`Archived “${item.title}”. Restore it any time to reuse it.`);
    onSaved();
  }

  function restore(item: AnnouncementRecord) {
    edit({ ...item, status: "draft" });
    setMessage("Restored to the editor as a draft. Update it, then publish or schedule it again.");
  }

  function duplicate(item: AnnouncementRecord) {
    const now = new Date().toISOString();
    setDraft({ ...item, id: makeId(), title: `${item.title} (copy)`, status: "draft", publishedAt: null, createdAt: now, updatedAt: now });
    setEditingId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="announcement-manager">
      <section className="panel dash-card announcement-composer">
        <div className="section-heading compact-heading">
          <div>
            <h2>{editingId ? "Edit announcement" : "Create announcement"}</h2>
            <p>{message}</p>
          </div>
          <button className="btn btn-secondary" type="button" onClick={beginNew}>
            <Plus size={16} aria-hidden /> New announcement
          </button>
        </div>
        <div className="announcement-form-grid">
          <div className="field announcement-title-field">
            <label htmlFor="announcement-title">Heading</label>
            <input id="announcement-title" value={draft.title} onChange={(event) => updateDraft({ title: event.target.value })} placeholder="What should everyone know?" />
          </div>
          <div className="field">
            <label htmlFor="announcement-audience">Display to</label>
            <select id="announcement-audience" value={draft.audience} onChange={(event) => updateDraft({ audience: event.target.value })}>
              {audiences.map((audience) => <option key={audience}>{audience}</option>)}
            </select>
          </div>
          <div className="field announcement-description-field">
            <label htmlFor="announcement-description">Description</label>
            <textarea id="announcement-description" rows={5} value={draft.content} onChange={(event) => updateDraft({ content: event.target.value })} placeholder="Share the important details, next steps, or a quick update." />
          </div>
          <div className="announcement-scheduling">
            <div className="field">
              <label htmlFor="announcement-date">Publish date & time</label>
              <input id="announcement-date" type="datetime-local" value={asLocalDateTime(draft.publishedAt)} onChange={(event) => updateDraft({ publishedAt: event.target.value ? new Date(event.target.value).toISOString() : null })} />
            </div>
            <div className="field">
              <label htmlFor="announcement-status">Status</label>
              <select id="announcement-status" value={draft.status} onChange={(event) => updateDraft({ status: event.target.value as AnnouncementStatus })}>
                <option value="draft">Save as draft</option>
                <option value="published">Publish now</option>
                <option value="scheduled">Schedule</option>
                <option value="archived">Archive</option>
              </select>
            </div>
            <label className="announcement-pin">
              <input type="checkbox" checked={draft.pinned} onChange={(event) => updateDraft({ pinned: event.target.checked })} />
              Keep this announcement at the top
            </label>
          </div>
        </div>
        <div className="announcement-composer-actions">
          <span className="muted">{draft.publishedAt ? `Set for ${formatSchedule(draft.publishedAt)}` : "Choose a date and time to schedule a broadcast."}</span>
          <button className="btn btn-primary" type="button" onClick={() => void save()} disabled={saving}>
            {draft.status === "published" ? <Send size={16} aria-hidden /> : <Save size={16} aria-hidden />}
            {saving ? "Saving" : draft.status === "published" ? "Publish announcement" : "Save announcement"}
          </button>
        </div>
      </section>

      <section className="announcement-overview" aria-label="Announcement summary">
        <div><Megaphone aria-hidden /><strong>{summary.active}</strong><span>active now</span></div>
        <div><CalendarClock aria-hidden /><strong>{summary.scheduled}</strong><span>scheduled</span></div>
        <div><Archive aria-hidden /><strong>{summary.archived}</strong><span>archived</span></div>
      </section>

      <section className="panel dash-card announcement-library">
        <div className="section-heading compact-heading">
          <div>
            <h2>Announcement library</h2>
            <p>There is no publishing limit. Active announcements stay visible until you archive them.</p>
          </div>
        </div>
        {loading ? <p className="muted">Loading your announcement library…</p> : (
          <div className="announcement-list">
            {items.map((item) => (
              <article className={`announcement-row ${item.status === "archived" ? "is-archived" : ""}`} key={item.id}>
                <div className="announcement-row-marker"><Megaphone size={17} aria-hidden /></div>
                <div className="announcement-row-copy">
                  <div className="announcement-row-heading"><h3>{item.title}</h3><span className={`badge announcement-status ${isAnnouncementVisible(item) ? "success" : item.status === "archived" ? "muted-badge" : "info"}`}>{isAnnouncementVisible(item) ? "Active" : item.status}</span></div>
                  <p>{item.content}</p>
                  <div className="announcement-meta"><span>{item.audience}</span><span>{formatSchedule(item.publishedAt)}</span>{item.pinned && <span>Kept at top</span>}</div>
                </div>
                <div className="announcement-row-actions">
                  {item.status === "archived" ? (
                    <button className="btn btn-secondary" type="button" onClick={() => restore(item)}><RotateCcw size={15} aria-hidden /> Reuse</button>
                  ) : (
                    <button className="btn btn-secondary" type="button" onClick={() => edit(item)}><Pencil size={15} aria-hidden /> Edit</button>
                  )}
                  <button className="icon-btn" type="button" onClick={() => duplicate(item)} aria-label={`Duplicate ${item.title}`} title="Duplicate"><Copy size={16} aria-hidden /></button>
                  {item.status !== "archived" && <button className="icon-btn" type="button" onClick={() => void archive(item)} aria-label={`Archive ${item.title}`} title="Archive"><Archive size={16} aria-hidden /></button>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
