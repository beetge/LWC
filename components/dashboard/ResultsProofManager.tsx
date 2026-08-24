"use client";

import { Archive, ImagePlus, Pencil, Plus, Save, Trash2 } from "lucide-react";
import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";
import {
  makeResultsProofId, readLocalResultsProofStore, slugifyProofCategory, sortProofCategories, sortProofItems, starterResultsProofStore, writeLocalResultsProofStore,
  type ProofCategory, type ProofRecord, type ProofStatus, type ResultsProofStore
} from "@/lib/resultsProof";
import { mapCategory, mapItem } from "@/components/dashboard/ResultsProofGallery";

const emptyItem = (categoryId = ""): ProofRecord => {
  const now = new Date().toISOString();
  return { id: makeResultsProofId(), title: "", description: "", mediaUrl: null, externalUrl: null, categoryId, status: "draft", sortOrder: 0, createdAt: now, updatedAt: now };
};

async function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Image could not be read."));
    reader.readAsDataURL(file);
  });
}

export function ResultsProofManager({ onSaved }: { onSaved: () => void }) {
  const [store, setStore] = useState<ResultsProofStore>(starterResultsProofStore);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categoryDraft, setCategoryDraft] = useState({ name: "", description: "" });
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [itemDraft, setItemDraft] = useState<ProofRecord>(emptyItem());
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [message, setMessage] = useState("Loading results and proof.");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      if (!hasSupabaseConfig()) {
        setStore(readLocalResultsProofStore());
        setMessage("Demo mode: categories, cards, and image previews are saved in this browser.");
        return;
      }
      try {
        const supabase = getSupabaseBrowserClient();
        const [{ data: categoryRows, error: categoryError }, { data: itemRows, error: itemError }] = await Promise.all([
          supabase.from("proof_categories").select("id,name,slug,description,sort_order,active").order("sort_order"),
          supabase.from("proof_items").select("id,title,description,media_url,external_url,category_id,status,sort_order,created_at,updated_at").order("sort_order")
        ]);
        if (categoryError || itemError) throw new Error();
        setStore({ categories: (categoryRows ?? []).map(mapCategory), items: (itemRows ?? []).map(mapItem) });
        setMessage("Changes here are visible in Results and Proof once a card is published.");
      } catch {
        setStore(readLocalResultsProofStore());
        setMessage("Could not reach Supabase. Changes will be kept in this browser for now.");
      }
    }
    void load();
  }, []);

  const categories = useMemo(() => sortProofCategories(store.categories), [store.categories]);
  const visibleItems = useMemo(() => sortProofItems(store.items.filter((item) => selectedCategory === "all" || item.categoryId === selectedCategory)), [store.items, selectedCategory]);

  function persistLocal(next: ResultsProofStore) {
    setStore(next);
    writeLocalResultsProofStore(next);
  }

  function resetCategoryForm() {
    setCategoryDraft({ name: "", description: "" });
    setEditingCategoryId(null);
  }

  function resetItemForm(categoryId = selectedCategory === "all" ? categories[0]?.id ?? "" : selectedCategory) {
    setItemDraft(emptyItem(categoryId));
    setEditingItemId(null);
    setSelectedFile(null);
  }

  async function saveCategory() {
    const name = categoryDraft.name.trim();
    if (!name) return setMessage("Give the category a name before saving.");
    const now = new Date().toISOString();
    const existing = store.categories.find((category) => category.id === editingCategoryId);
    const category: ProofCategory = existing
      ? { ...existing, name, description: categoryDraft.description.trim(), slug: slugifyProofCategory(name) }
      : { id: makeResultsProofId(), name, description: categoryDraft.description.trim(), slug: slugifyProofCategory(name), sortOrder: categories.length + 1, active: true };
    setSaving(true);
    try {
      if (hasSupabaseConfig()) {
        const { data, error } = await getSupabaseBrowserClient().from("proof_categories").upsert({ id: category.id, name: category.name, slug: category.slug, description: category.description || null, sort_order: category.sortOrder, active: category.active, updated_at: now }).select("id,name,slug,description,sort_order,active").single();
        if (error) throw error;
        setStore((current) => ({ ...current, categories: [...current.categories.filter((entry) => entry.id !== category.id), mapCategory(data)] }));
      } else {
        persistLocal({ ...store, categories: [...store.categories.filter((entry) => entry.id !== category.id), category] });
      }
      setSelectedCategory(category.id);
      resetCategoryForm();
      setMessage(`Saved ${category.name}.`);
      onSaved();
    } catch { setMessage("Could not save this category. Check Supabase permissions, then try again."); }
    finally { setSaving(false); }
  }

  async function removeCategory(category: ProofCategory) {
    const itemCount = store.items.filter((item) => item.categoryId === category.id).length;
    if (itemCount) return setMessage(`Move or delete the ${itemCount} card${itemCount === 1 ? "" : "s"} in ${category.name} before deleting this category.`);
    if (!window.confirm(`Delete the ${category.name} category?`)) return;
    try {
      if (hasSupabaseConfig()) {
        const { error } = await getSupabaseBrowserClient().from("proof_categories").delete().eq("id", category.id);
        if (error) throw error;
      }
      const next = { ...store, categories: store.categories.filter((entry) => entry.id !== category.id) };
      if (hasSupabaseConfig()) setStore(next); else persistLocal(next);
      if (selectedCategory === category.id) setSelectedCategory("all");
      setMessage(`Deleted ${category.name}.`);
      onSaved();
    } catch { setMessage("Could not delete this category. Remove its cards first, then check Supabase permissions."); }
  }

  async function chooseImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return setMessage("Choose an image file (JPG, PNG, WebP, or similar).");
    setSelectedFile(file);
    setItemDraft((current) => ({ ...current, mediaUrl: URL.createObjectURL(file) }));
  }

  async function uploadImage(file: File, itemId: string) {
    const supabase = getSupabaseBrowserClient();
    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const path = `${itemId}/${Date.now()}-${cleanName}`;
    const { error } = await supabase.storage.from("proof-media").upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    return supabase.storage.from("proof-media").getPublicUrl(path).data.publicUrl;
  }

  async function saveItem() {
    const title = itemDraft.title.trim();
    if (!title || !itemDraft.categoryId) return setMessage("Add a title and choose a category before saving.");
    const now = new Date().toISOString();
    let mediaUrl = itemDraft.mediaUrl;
    setSaving(true);
    try {
      if (selectedFile) mediaUrl = hasSupabaseConfig() ? await uploadImage(selectedFile, itemDraft.id) : await fileToDataUrl(selectedFile);
      const item = { ...itemDraft, title, description: itemDraft.description.trim(), externalUrl: itemDraft.externalUrl?.trim() || null, mediaUrl, updatedAt: now, sortOrder: itemDraft.sortOrder || store.items.length + 1 };
      if (hasSupabaseConfig()) {
        const { data, error } = await getSupabaseBrowserClient().from("proof_items").upsert({ id: item.id, title: item.title, description: item.description || null, media_url: item.mediaUrl, external_url: item.externalUrl, category_id: item.categoryId, status: item.status, sort_order: item.sortOrder, updated_at: now }).select("id,title,description,media_url,external_url,category_id,status,sort_order,created_at,updated_at").single();
        if (error) throw error;
        setStore((current) => ({ ...current, items: [...current.items.filter((entry) => entry.id !== item.id), mapItem(data)] }));
      } else {
        persistLocal({ ...store, items: [...store.items.filter((entry) => entry.id !== item.id), item] });
      }
      resetItemForm(item.categoryId);
      setMessage(item.status === "published" ? "Published: this card is now visible in Results and Proof." : "Saved as a draft.");
      onSaved();
    } catch { setMessage("Could not save this proof card. For a new image, run the proof-media storage migration and check Supabase permissions."); }
    finally { setSaving(false); }
  }

  async function removeItem(item: ProofRecord) {
    if (!window.confirm(`Delete “${item.title}”?`)) return;
    try {
      if (hasSupabaseConfig()) {
        const { error } = await getSupabaseBrowserClient().from("proof_items").delete().eq("id", item.id);
        if (error) throw error;
      }
      const next = { ...store, items: store.items.filter((entry) => entry.id !== item.id) };
      if (hasSupabaseConfig()) setStore(next); else persistLocal(next);
      setMessage(`Deleted ${item.title}.`);
      onSaved();
    } catch { setMessage("Could not delete this proof card. Check Supabase permissions."); }
  }

  return (
    <div className="results-proof-manager">
      <section className="panel dash-card results-proof-composer">
        <div className="section-heading compact-heading"><div><h2>{editingItemId ? "Edit result or proof" : "Add result or proof"}</h2><p>{message}</p></div><button className="btn btn-secondary" type="button" onClick={() => resetItemForm()}><Plus size={16} aria-hidden /> New card</button></div>
        <div className="results-proof-form-grid">
          <div className="field"><label htmlFor="proof-title">Card title</label><input id="proof-title" value={itemDraft.title} onChange={(event) => setItemDraft((current) => ({ ...current, title: event.target.value }))} placeholder="e.g. July withdrawal confirmation" /></div>
          <div className="field"><label htmlFor="proof-category">Category</label><select id="proof-category" value={itemDraft.categoryId} onChange={(event) => setItemDraft((current) => ({ ...current, categoryId: event.target.value }))}><option value="">Choose category</option>{categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select></div>
          <div className="field results-proof-description"><label htmlFor="proof-description">Description</label><textarea id="proof-description" rows={4} value={itemDraft.description} onChange={(event) => setItemDraft((current) => ({ ...current, description: event.target.value }))} placeholder="Optional context for this result or proof." /></div>
          <div className="field"><label htmlFor="proof-status">Visibility</label><select id="proof-status" value={itemDraft.status} onChange={(event) => setItemDraft((current) => ({ ...current, status: event.target.value as ProofStatus }))}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></div>
          <div className="field"><label htmlFor="proof-image-url">Image URL</label><input id="proof-image-url" type="url" value={itemDraft.mediaUrl?.startsWith("blob:") ? "" : itemDraft.mediaUrl ?? ""} onChange={(event) => { setSelectedFile(null); setItemDraft((current) => ({ ...current, mediaUrl: event.target.value || null })); }} placeholder="https://..." /></div>
          <div className="field"><label htmlFor="proof-source-url">Optional source link</label><input id="proof-source-url" type="url" value={itemDraft.externalUrl ?? ""} onChange={(event) => setItemDraft((current) => ({ ...current, externalUrl: event.target.value || null }))} placeholder="https://..." /></div>
          <label className="proof-image-upload" htmlFor="proof-image-file"><ImagePlus size={18} aria-hidden /><span>{selectedFile ? selectedFile.name : "Choose image from device"}</span><input id="proof-image-file" type="file" accept="image/*" onChange={(event) => void chooseImage(event)} /></label>
          {itemDraft.mediaUrl && <div className="proof-image-preview"><img src={itemDraft.mediaUrl} alt="Preview of selected proof" /></div>}
        </div>
        <div className="announcement-composer-actions"><span className="muted">Publish only content you have approved and are permitted to share.</span><button className="btn btn-primary" type="button" disabled={saving} onClick={() => void saveItem()}><Save size={16} aria-hidden /> {saving ? "Saving" : itemDraft.status === "published" ? "Publish card" : "Save card"}</button></div>
      </section>

      <div className="results-proof-manager-layout">
        <section className="panel dash-card proof-category-manager">
          <div className="section-heading compact-heading"><div><h2>Categories</h2><p>Create the tabs members use to filter proof.</p></div></div>
          <div className="proof-category-form"><div className="field"><label htmlFor="category-name">Category name</label><input id="category-name" value={categoryDraft.name} onChange={(event) => setCategoryDraft((current) => ({ ...current, name: event.target.value }))} placeholder="e.g. Challenge Passes" /></div><div className="field"><label htmlFor="category-description">Short description</label><input id="category-description" value={categoryDraft.description} onChange={(event) => setCategoryDraft((current) => ({ ...current, description: event.target.value }))} placeholder="Optional" /></div><div className="button-row"><button className="btn btn-primary" type="button" disabled={saving} onClick={() => void saveCategory()}><Save size={16} aria-hidden /> {editingCategoryId ? "Update category" : "Add category"}</button>{editingCategoryId && <button className="btn btn-secondary" type="button" onClick={resetCategoryForm}>Cancel</button>}</div></div>
          <div className="proof-category-list">{categories.map((category) => <div className="proof-category-row" key={category.id}><div><strong>{category.name}</strong><span>{store.items.filter((item) => item.categoryId === category.id).length} cards</span></div><div className="proof-category-actions"><button className="icon-btn" type="button" title={`Edit ${category.name}`} aria-label={`Edit ${category.name}`} onClick={() => { setEditingCategoryId(category.id); setCategoryDraft({ name: category.name, description: category.description }); }}><Pencil size={16} aria-hidden /></button><button className="icon-btn" type="button" title={`Delete ${category.name}`} aria-label={`Delete ${category.name}`} onClick={() => void removeCategory(category)}><Trash2 size={16} aria-hidden /></button></div></div>)}</div>
        </section>
        <section className="panel dash-card proof-library">
          <div className="section-heading compact-heading"><div><h2>Proof card library</h2><p>Edit, replace images, publish, archive, or remove individual cards.</p></div><select className="proof-library-filter" value={selectedCategory} aria-label="Filter proof cards by category" onChange={(event) => setSelectedCategory(event.target.value)}><option value="all">All categories</option>{categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select></div>
          <div className="proof-library-grid">{visibleItems.map((item) => { const category = categories.find((entry) => entry.id === item.categoryId); return <article className="proof-library-card" key={item.id}>{item.mediaUrl ? <img src={item.mediaUrl} alt="" /> : <div className="proof-library-placeholder"><ImagePlus size={22} aria-hidden /> No image</div>}<div><span className={`badge ${item.status === "published" ? "success" : item.status === "archived" ? "muted-badge" : ""}`}>{item.status}</span><h3>{item.title}</h3><p>{category?.name ?? "No category"}</p></div><div className="proof-library-actions"><button className="btn btn-secondary" type="button" onClick={() => { setItemDraft(item); setEditingItemId(item.id); setSelectedFile(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}><Pencil size={15} aria-hidden /> Edit</button><button className="icon-btn" type="button" title={`Delete ${item.title}`} aria-label={`Delete ${item.title}`} onClick={() => void removeItem(item)}><Trash2 size={16} aria-hidden /></button></div></article>; })}</div>
        </section>
      </div>
    </div>
  );
}
