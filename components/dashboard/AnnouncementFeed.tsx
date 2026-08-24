"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Megaphone, Pin } from "lucide-react";
import { announcements as starterAnnouncements } from "@/lib/content";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";
import { isAnnouncementVisible, type AnnouncementRecord } from "@/components/dashboard/AnnouncementManager";

const announcementStoreKey = "lwc_announcements_v1";

function mapStarter(): AnnouncementRecord[] {
  const now = new Date().toISOString();
  return starterAnnouncements.map((item, index) => ({
    id: `starter-${index}`,
    title: item.title,
    content: item.content,
    audience: item.audience === "All users" ? "All members & clients" : item.audience,
    pinned: item.pinned,
    status: "published",
    publishedAt: new Date(Date.now() - (index + 1) * 86_400_000).toISOString(),
    createdAt: now,
    updatedAt: now
  }));
}

function formatDate(value: string | null) {
  if (!value) return "Just published";
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export function AnnouncementFeed() {
  const [items, setItems] = useState<AnnouncementRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        if (hasSupabaseConfig()) {
          const now = new Date().toISOString();
          const { data, error } = await getSupabaseBrowserClient().from("announcements")
            .select("id,title,content,audience,pinned,status,published_at,created_at,updated_at")
            .in("status", ["published", "scheduled"])
            .or(`published_at.is.null,published_at.lte.${now}`)
            .order("pinned", { ascending: false })
            .order("published_at", { ascending: false, nullsFirst: false });
          if (error) throw error;
          setItems((data ?? []).map((row) => ({
            id: row.id, title: row.title, content: row.content, audience: row.audience, pinned: row.pinned,
            status: row.status as AnnouncementRecord["status"], publishedAt: row.published_at,
            createdAt: row.created_at, updatedAt: row.updated_at
          })));
          return;
        }
        const stored = localStorage.getItem(announcementStoreKey);
        setItems(stored ? JSON.parse(stored) : mapStarter());
      } catch {
        setItems(mapStarter());
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  const visibleItems = items.filter(isAnnouncementVisible);
  if (loading) return <p className="muted">Loading announcements…</p>;
  if (!visibleItems.length) return <section className="panel dash-card span-12 announcement-empty"><Megaphone aria-hidden /><h2>No announcements right now</h2><p>Check back soon for updates from the LWC team.</p></section>;

  return <div className="announcement-feed">{visibleItems.map((item) => (
    <article className={`panel dash-card announcement-feed-card ${item.pinned ? "is-pinned" : ""}`} key={item.id}>
      <div className="announcement-feed-top"><span className="announcement-feed-icon"><Megaphone size={18} aria-hidden /></span><div><span className="badge">{item.audience}</span><h2>{item.title}</h2></div>{item.pinned && <span className="pinned-label"><Pin size={14} aria-hidden /> Pinned</span>}</div>
      <p>{item.content}</p>
      <footer><CalendarDays size={15} aria-hidden /> {formatDate(item.publishedAt)}</footer>
    </article>
  ))}</div>;
}
