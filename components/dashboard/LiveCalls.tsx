"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, CalendarPlus, Pencil, Plus, Save, Trash2, UsersRound } from "lucide-react";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";

export type LiveCallStatus = "draft" | "published" | "cancelled";

export type LiveCallRecord = {
  id: string;
  title: string;
  platform: string;
  eventUrl: string;
  startsAt: string;
  endsAt: string;
  audience: string;
  capacity: number | null;
  description: string;
  status: LiveCallStatus;
  rsvpCount: number;
  reminderMinutesBefore: number;
  createdAt: string;
  updatedAt: string;
};

const storageKey = "lwc_live_calls_v1";
const platforms = ["Zoom", "YouTube", "Google Meet", "Microsoft Teams", "Discord"];
const audiences = ["All members", "Free users", "Verified members", "$100 Tier", "$500 Tier"];

function makeId() {
  return crypto.randomUUID();
}

function starterCalls(): LiveCallRecord[] {
  const now = new Date().toISOString();
  return [
    {
      id: "00000000-0000-4000-8000-000000000001",
      title: "Weekly Market Preparation",
      platform: "YouTube",
      eventUrl: "",
      startsAt: "2026-07-23T17:00:00.000Z",
      endsAt: "2026-07-23T18:00:00.000Z",
      audience: "All members",
      capacity: null,
      description: "Market structure, risk preparation, and community Q&A.",
      status: "published",
      rsvpCount: 0,
      reminderMinutesBefore: 60,
      createdAt: now,
      updatedAt: now
    },
    {
      id: "00000000-0000-4000-8000-000000000002",
      title: "Broker Unlock Walkthrough",
      platform: "Zoom",
      eventUrl: "",
      startsAt: "2026-07-25T08:00:00.000Z",
      endsAt: "2026-07-25T09:00:00.000Z",
      audience: "Free users",
      capacity: 50,
      description: "Step-by-step guidance for the broker verification checklist.",
      status: "draft",
      rsvpCount: 0,
      reminderMinutesBefore: 60,
      createdAt: now,
      updatedAt: now
    }
  ];
}

function readLocalCalls() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) return JSON.parse(saved) as LiveCallRecord[];
  } catch {
    // Demo data is still available if local storage is unavailable.
  }
  return starterCalls();
}

function writeLocalCalls(items: LiveCallRecord[]) {
  localStorage.setItem(storageKey, JSON.stringify(items));
}

type LiveCallRow = {
  id: string;
  title: string;
  platform: string;
  event_url: string | null;
  starts_at: string | null;
  ends_at: string | null;
  audience: string;
  rsvp_limit: number | null;
  description: string | null;
  status: string;
  reminder_minutes_before: number | null;
  created_at: string;
  updated_at: string;
  live_call_rsvps?: Array<{ count: number | null }>;
};

function mapRow(row: LiveCallRow): LiveCallRecord {
  return {
    id: row.id,
    title: row.title,
    platform: row.platform,
    eventUrl: row.event_url ?? "",
    startsAt: row.starts_at ?? "",
    endsAt: row.ends_at ?? "",
    audience: row.audience,
    capacity: row.rsvp_limit,
    description: row.description ?? "",
    status: ["draft", "published", "cancelled"].includes(row.status) ? row.status as LiveCallStatus : "draft",
    rsvpCount: row.live_call_rsvps?.[0]?.count ?? 0,
    reminderMinutesBefore: row.reminder_minutes_before ?? 60,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function asLocalDateTime(value: string) {
  if (!value) return "";
  const date = new Date(value);
  const timezoneOffset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 16);
}

function formatDate(value: string) {
  if (!value) return "Date to be confirmed";
  return new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
}

function platformClass(platform: string) {
  return `live-call-platform ${platform.toLowerCase().replaceAll(" ", "-")}`;
}

function newDraft(): LiveCallRecord {
  const now = new Date().toISOString();
  return {
    id: makeId(), title: "", platform: "Zoom", eventUrl: "", startsAt: "", endsAt: "", audience: "All members",
    capacity: null, description: "", status: "draft", rsvpCount: 0, reminderMinutesBefore: 60, createdAt: now, updatedAt: now
  };
}

function googleCalendarUrl(call: LiveCallRecord) {
  const start = call.startsAt ? new Date(call.startsAt) : new Date();
  const end = call.endsAt ? new Date(call.endsAt) : new Date(start.getTime() + 60 * 60 * 1000);
  const toGoogleDate = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: call.title,
    details: call.description,
    dates: `${toGoogleDate(start)}/${toGoogleDate(end)}`
  });
  if (call.eventUrl) params.set("location", call.eventUrl);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function LiveCallsBoard() {
  const [calls, setCalls] = useState<LiveCallRecord[]>([]);
  const [rsvps, setRsvps] = useState<Record<string, boolean>>({});

  useEffect(() => {
    async function load() {
      if (!hasSupabaseConfig()) {
        setCalls(readLocalCalls().filter((call) => call.status === "published"));
        return;
      }
      try {
        const { data, error } = await getSupabaseBrowserClient()
          .from("live_calls")
          .select("id,title,platform,event_url,starts_at,ends_at,audience,rsvp_limit,description,status,reminder_minutes_before,created_at,updated_at,live_call_rsvps(count)")
          .eq("status", "published")
          .order("starts_at", { ascending: true });
        if (error) throw error;
        setCalls((data ?? []).map((row) => mapRow(row as LiveCallRow)));
      } catch {
        setCalls(readLocalCalls().filter((call) => call.status === "published"));
      }
    }
    void load();
  }, []);

  async function rsvp(call: LiveCallRecord) {
    setRsvps((current) => ({ ...current, [call.id]: true }));
    setCalls((current) => current.map((item) => item.id === call.id ? { ...item, rsvpCount: item.rsvpCount + 1 } : item));
    if (!hasSupabaseConfig()) {
      const updated = readLocalCalls().map((item) => item.id === call.id ? { ...item, rsvpCount: item.rsvpCount + 1 } : item);
      writeLocalCalls(updated);
    }
    try {
      await fetch("/api/live-call-rsvps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ liveCallId: call.id, userId: "demo-member", status: "going" })
      });
    } catch {
      // The confirmation remains available in the demo while offline.
    }
  }

  return (
    <section className="live-calls-list" aria-label="Upcoming live calls">
      {calls.length === 0 ? <div className="panel dash-card"><p className="muted">There are no live calls scheduled yet.</p></div> : calls.map((call) => {
        const full = call.capacity !== null && call.rsvpCount >= call.capacity;
        return (
          <article className="panel live-call-row" key={call.id}>
            <div className="live-call-copy">
              <div className="live-call-meta"><span className={platformClass(call.platform)}>{call.platform}</span><span><CalendarDays size={14} aria-hidden /> {formatDate(call.startsAt)}</span></div>
              <h2>{call.title}</h2>
              <p>{call.description}</p>
              <div className="live-call-audience">For: {call.audience}</div>
            </div>
            <div className="live-call-actions">
              <button className="btn btn-primary" type="button" onClick={() => void rsvp(call)} disabled={rsvps[call.id] || full}>
                {rsvps[call.id] ? "RSVP confirmed" : full ? "Event full" : "Book My Seat"}
              </button>
              <a className="btn btn-secondary" href={googleCalendarUrl(call)} target="_blank" rel="noreferrer"><CalendarPlus size={16} aria-hidden /> Add to Google</a>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export function LiveCallsManager({ onSaved }: { onSaved: () => void }) {
  const [items, setItems] = useState<LiveCallRecord[]>([]);
  const [draft, setDraft] = useState<LiveCallRecord>(newDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("Loading live calls.");

  useEffect(() => {
    async function load() {
      try {
        if (!hasSupabaseConfig()) {
          setItems(readLocalCalls());
          setMessage("Demo mode: changes are saved in this browser.");
          return;
        }
        const { data, error } = await getSupabaseBrowserClient().from("live_calls")
          .select("id,title,platform,event_url,starts_at,ends_at,audience,rsvp_limit,description,status,reminder_minutes_before,created_at,updated_at,live_call_rsvps(count)")
          .order("starts_at", { ascending: true });
        if (error) throw error;
        setItems((data ?? []).map((row) => mapRow(row as LiveCallRow)));
        setMessage("Published events appear in the member workspace.");
      } catch {
        setItems(readLocalCalls());
        setMessage("Could not reach Supabase. Changes will be kept in this browser for now.");
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  const publishedCount = useMemo(() => items.filter((item) => item.status === "published").length, [items]);

  function updateDraft(patch: Partial<LiveCallRecord>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function beginNew() {
    setDraft(newDraft());
    setEditingId(null);
  }

  function edit(item: LiveCallRecord) {
    setDraft({ ...item });
    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    const title = draft.title.trim();
    if (!title || !draft.startsAt) {
      setMessage("Add an event title and start date before saving.");
      return;
    }
    const now = new Date().toISOString();
    const next = { ...draft, title, description: draft.description.trim(), updatedAt: now, startsAt: new Date(draft.startsAt).toISOString(), endsAt: draft.endsAt ? new Date(draft.endsAt).toISOString() : "" };
    setSaving(true);
    try {
      if (hasSupabaseConfig()) {
        const { data, error } = await getSupabaseBrowserClient().from("live_calls").upsert({
          id: next.id, title: next.title, platform: next.platform, event_url: next.eventUrl || null,
          starts_at: next.startsAt, ends_at: next.endsAt || null, audience: next.audience,
          rsvp_limit: next.capacity, description: next.description || null, status: next.status,
          reminder_minutes_before: next.reminderMinutesBefore, updated_at: now
        }).select("id,title,platform,event_url,starts_at,ends_at,audience,rsvp_limit,description,status,reminder_minutes_before,created_at,updated_at,live_call_rsvps(count)").single();
        if (error) throw error;
        const saved = mapRow(data as LiveCallRow);
        setItems((current) => [...current.filter((item) => item.id !== saved.id), saved].sort((a, b) => a.startsAt.localeCompare(b.startsAt)));
        setDraft(saved);
        setEditingId(saved.id);
        setMessage(next.status === "published" ? "Event published to the live calls workspace." : "Event saved as a draft.");
      } else {
        setItems((current) => {
          const updated = [...current.filter((item) => item.id !== next.id), next].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
          writeLocalCalls(updated);
          return updated;
        });
        setDraft(next);
        setEditingId(next.id);
        setMessage(next.status === "published" ? "Event published in this browser demo." : "Event saved as a local draft.");
      }
      onSaved();
    } catch {
      setMessage("Could not save the event. Check Supabase permissions and try again.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: LiveCallRecord) {
    if (!window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
    const previous = items;
    setItems((current) => current.filter((entry) => entry.id !== item.id));
    if (!hasSupabaseConfig()) {
      writeLocalCalls(previous.filter((entry) => entry.id !== item.id));
      if (editingId === item.id) beginNew();
      setMessage(`Deleted “${item.title}” from this browser demo.`);
      onSaved();
      return;
    }
    const { error } = await getSupabaseBrowserClient().from("live_calls").delete().eq("id", item.id);
    if (error) {
      setItems(previous);
      setMessage("Could not delete the event. Check Supabase permissions.");
      return;
    }
    if (editingId === item.id) beginNew();
    setMessage(`Deleted “${item.title}”.`);
    onSaved();
  }

  return (
    <div className="live-calls-manager">
      <section className="panel dash-card live-call-composer">
        <div className="section-heading compact-heading"><div><h2>{editingId ? "Edit live call" : "Create live call"}</h2><p>{message}</p></div><button className="btn btn-secondary" type="button" onClick={beginNew}><Plus size={16} aria-hidden /> New event</button></div>
        <div className="live-call-form-grid">
          <div className="field live-call-title-field"><label htmlFor="live-call-title">Event title</label><input id="live-call-title" value={draft.title} onChange={(event) => updateDraft({ title: event.target.value })} placeholder="e.g. London Pre-Market Setup" /></div>
          <div className="field"><label htmlFor="live-call-platform">Platform badge</label><select id="live-call-platform" value={draft.platform} onChange={(event) => updateDraft({ platform: event.target.value })}>{platforms.map((platform) => <option key={platform}>{platform}</option>)}</select></div>
          <div className="field"><label htmlFor="live-call-start">Start date & time</label><input id="live-call-start" type="datetime-local" value={asLocalDateTime(draft.startsAt)} onChange={(event) => updateDraft({ startsAt: event.target.value ? new Date(event.target.value).toISOString() : "" })} /></div>
          <div className="field"><label htmlFor="live-call-end">End date & time</label><input id="live-call-end" type="datetime-local" value={asLocalDateTime(draft.endsAt)} onChange={(event) => updateDraft({ endsAt: event.target.value ? new Date(event.target.value).toISOString() : "" })} /></div>
          <div className="field"><label htmlFor="live-call-audience">Audience</label><select id="live-call-audience" value={draft.audience} onChange={(event) => updateDraft({ audience: event.target.value })}>{audiences.map((audience) => <option key={audience}>{audience}</option>)}</select></div>
          <div className="field"><label htmlFor="live-call-capacity">Seat limit (optional)</label><input id="live-call-capacity" type="number" min="1" value={draft.capacity ?? ""} onChange={(event) => updateDraft({ capacity: event.target.value ? Number(event.target.value) : null })} placeholder="Unlimited" /></div>
          <div className="field"><label htmlFor="live-call-status">Status</label><select id="live-call-status" value={draft.status} onChange={(event) => updateDraft({ status: event.target.value as LiveCallStatus })}><option value="draft">Draft</option><option value="published">Published</option><option value="cancelled">Cancelled</option></select></div>
          <div className="field"><label htmlFor="live-call-url">Join link (optional)</label><input id="live-call-url" type="url" value={draft.eventUrl} onChange={(event) => updateDraft({ eventUrl: event.target.value })} placeholder="https://..." /></div>
          <div className="field live-call-description-field"><label htmlFor="live-call-description">Description</label><textarea id="live-call-description" rows={4} value={draft.description} onChange={(event) => updateDraft({ description: event.target.value })} placeholder="Explain what members can expect from this session." /></div>
        </div>
        <div className="live-call-composer-actions"><span className="muted">Published events are displayed in the member live calls section.</span><button className="btn btn-primary" type="button" onClick={() => void save()} disabled={saving}><Save size={16} aria-hidden />{saving ? "Saving" : draft.status === "published" ? "Publish event" : "Save event"}</button></div>
      </section>

      <section className="panel dash-card live-call-library"><div className="section-heading compact-heading"><div><h2>Event library</h2><p>{publishedCount} published {publishedCount === 1 ? "event" : "events"}. Edit or delete any event below.</p></div></div>{loading ? <p className="muted">Loading your event library…</p> : <div className="live-call-admin-list">{items.map((item) => <article className="live-call-admin-row" key={item.id}><div><div className="live-call-meta"><span className={platformClass(item.platform)}>{item.platform}</span><span><CalendarDays size={14} aria-hidden /> {formatDate(item.startsAt)}</span></div><h3>{item.title}</h3><p>{item.description || "No description added."}</p><div className="live-call-attendance"><UsersRound size={15} aria-hidden /><span>{item.rsvpCount} confirmed</span><span aria-hidden>•</span><span className={`badge ${item.status === "published" ? "success" : "muted-badge"}`}>{item.status}</span></div></div><div className="live-call-admin-actions"><button className="btn btn-secondary" type="button" onClick={() => edit(item)}><Pencil size={15} aria-hidden /> Edit</button><button className="icon-btn danger-icon-btn" type="button" onClick={() => void remove(item)} aria-label={`Delete ${item.title}`} title="Delete"><Trash2 size={16} aria-hidden /></button></div></article>)}</div>}</section>
    </div>
  );
}
