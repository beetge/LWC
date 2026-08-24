import { proofItems } from "@/lib/content";

export type ProofStatus = "draft" | "published" | "archived";

export type ProofCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  active: boolean;
};

export type ProofRecord = {
  id: string;
  title: string;
  description: string;
  mediaUrl: string | null;
  externalUrl: string | null;
  categoryId: string;
  status: ProofStatus;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type ResultsProofStore = { categories: ProofCategory[]; items: ProofRecord[] };

export const resultsProofStoreKey = "lwc_results_proof_v1";

export const starterProofCategories: ProofCategory[] = [
  { id: "copy-trading", name: "Copy Trading", slug: "copy-trading", description: "Copy-trading proof and updates.", sortOrder: 1, active: true },
  { id: "metatrader", name: "MetaTrader", slug: "metatrader", description: "MT4 and MT5 account proof.", sortOrder: 2, active: true },
  { id: "withdrawals", name: "Withdrawals", slug: "withdrawals", description: "Withdrawal confirmations and payout proof.", sortOrder: 3, active: true },
  { id: "competitions", name: "Competition Results", slug: "competition-results", description: "Competition placements and certificates.", sortOrder: 4, active: true },
  { id: "client-success", name: "Client Success", slug: "client-success", description: "Client success stories and outcomes.", sortOrder: 5, active: true },
  { id: "screenshots", name: "Screenshots", slug: "screenshots", description: "Trading screenshots and platform proof.", sortOrder: 6, active: true },
  { id: "whatsapp", name: "WhatsApps", slug: "whatsapps", description: "Approved WhatsApp feedback and conversations.", sortOrder: 7, active: true },
  { id: "thank-yous", name: "Thank Yous", slug: "thank-yous", description: "Thank-you messages from the community.", sortOrder: 8, active: true }
];

export function makeResultsProofId() {
  return crypto.randomUUID();
}

export function slugifyProofCategory(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "new-category";
}

export function starterResultsProofStore(): ResultsProofStore {
  const now = new Date().toISOString();
  const categoryByLegacyName: Record<string, string> = {
    Withdrawal: "withdrawals",
    Competition: "competitions",
    Testimonial: "client-success"
  };
  return {
    categories: starterProofCategories.map((category) => ({ ...category })),
    items: proofItems.map((item, index) => ({
      id: `starter-proof-${index + 1}`,
      title: item.title,
      description: item.status,
      mediaUrl: null,
      externalUrl: null,
      categoryId: categoryByLegacyName[item.category] ?? "screenshots",
      status: "draft",
      sortOrder: index + 1,
      createdAt: now,
      updatedAt: now
    }))
  };
}

export function readLocalResultsProofStore(): ResultsProofStore {
  try {
    const saved = localStorage.getItem(resultsProofStoreKey);
    if (saved) {
      const parsed = JSON.parse(saved) as ResultsProofStore;
      if (Array.isArray(parsed.categories) && Array.isArray(parsed.items)) return parsed;
    }
  } catch {
    // Local demo storage is an optional fallback.
  }
  return starterResultsProofStore();
}

export function writeLocalResultsProofStore(store: ResultsProofStore) {
  localStorage.setItem(resultsProofStoreKey, JSON.stringify(store));
}

export function sortProofCategories(categories: ProofCategory[]) {
  return [...categories].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
}

export function sortProofItems(items: ProofRecord[]) {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder || b.updatedAt.localeCompare(a.updatedAt));
}
