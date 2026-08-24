"use client";

import { ImageOff, Link as LinkIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";
import {
  readLocalResultsProofStore,
  sortProofCategories,
  sortProofItems,
  starterResultsProofStore,
  type ProofCategory,
  type ProofRecord
} from "@/lib/resultsProof";

function mapCategory(row: { id: string; name: string; slug: string; description: string | null; sort_order: number; active: boolean }): ProofCategory {
  return { id: row.id, name: row.name, slug: row.slug, description: row.description ?? "", sortOrder: row.sort_order, active: row.active };
}

function mapItem(row: { id: string; title: string; description: string | null; media_url: string | null; external_url: string | null; category_id: string | null; status: string; sort_order: number; created_at: string; updated_at: string }): ProofRecord {
  return {
    id: row.id, title: row.title, description: row.description ?? "", mediaUrl: row.media_url, externalUrl: row.external_url,
    categoryId: row.category_id ?? "", status: row.status === "published" || row.status === "archived" ? row.status : "draft",
    sortOrder: row.sort_order, createdAt: row.created_at, updatedAt: row.updated_at
  };
}

export function ResultsProofGallery() {
  const [categories, setCategories] = useState<ProofCategory[]>([]);
  const [items, setItems] = useState<ProofRecord[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [message, setMessage] = useState("Loading approved results and proof.");

  useEffect(() => {
    async function load() {
      if (!hasSupabaseConfig()) {
        const local = readLocalResultsProofStore();
        setCategories(sortProofCategories(local.categories));
        setItems(sortProofItems(local.items));
        setMessage("Browse approved proof by category.");
        return;
      }
      try {
        const supabase = getSupabaseBrowserClient();
        const [{ data: categoryRows, error: categoryError }, { data: itemRows, error: itemError }] = await Promise.all([
          supabase.from("proof_categories").select("id,name,slug,description,sort_order,active").eq("active", true).order("sort_order"),
          supabase.from("proof_items").select("id,title,description,media_url,external_url,category_id,status,sort_order,created_at,updated_at").eq("status", "published").order("sort_order")
        ]);
        if (categoryError || itemError) throw new Error("Results and proof could not be loaded.");
        setCategories(sortProofCategories((categoryRows ?? []).map(mapCategory)));
        setItems(sortProofItems((itemRows ?? []).map(mapItem)));
        setMessage("Browse approved proof by category.");
      } catch {
        const fallback = readLocalResultsProofStore();
        setCategories(sortProofCategories(fallback.categories));
        setItems(sortProofItems(fallback.items));
        setMessage("Showing proof saved in this browser.");
      }
    }
    void load();
  }, []);

  const visibleItems = useMemo(() => items.filter((item) => item.status === "published" && (selectedCategory === "all" || item.categoryId === selectedCategory)), [items, selectedCategory]);
  const activeCategories = categories.filter((category) => category.active);

  return (
    <section className="results-proof-gallery" aria-label="Results and proof gallery">
      <div className="results-proof-tabs" role="tablist" aria-label="Proof categories">
        <button className={`proof-tab ${selectedCategory === "all" ? "active" : ""}`} role="tab" aria-selected={selectedCategory === "all"} type="button" onClick={() => setSelectedCategory("all")}>All proof</button>
        {activeCategories.map((category) => (
          <button className={`proof-tab ${selectedCategory === category.id ? "active" : ""}`} role="tab" aria-selected={selectedCategory === category.id} type="button" onClick={() => setSelectedCategory(category.id)} key={category.id}>{category.name}</button>
        ))}
      </div>
      <p className="results-proof-note">{message}</p>
      {visibleItems.length ? (
        <div className="results-proof-grid">
          {visibleItems.map((item) => {
            const category = categories.find((entry) => entry.id === item.categoryId);
            return (
              <article className="result-proof-card" key={item.id}>
                <div className="result-proof-media">
                  {item.mediaUrl ? <img src={item.mediaUrl} alt="" /> : <div className="result-proof-media-empty"><ImageOff size={28} aria-hidden /><span>Image coming soon</span></div>}
                </div>
                <div className="result-proof-copy">
                  {category && <span className="badge">{category.name}</span>}
                  <h2>{item.title}</h2>
                  {item.description && <p>{item.description}</p>}
                  {item.externalUrl && <a className="result-proof-link" href={item.externalUrl} target="_blank" rel="noreferrer"><LinkIcon size={15} aria-hidden /> View source</a>}
                </div>
              </article>
            );
          })}
        </div>
      ) : <div className="results-proof-empty"><ImageOff size={24} aria-hidden /><p>No approved proof has been added to this category yet.</p></div>}
    </section>
  );
}

export { mapCategory, mapItem };
