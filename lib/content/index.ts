import { cache } from "react";
import { hasPublicSupabase, publicClient } from "@/lib/supabase/public";
import {
  DEFAULT_PAGES,
  DEFAULT_SETTINGS,
  type PageContent,
  type PageKey,
  type Settings,
  type Work,
} from "@/lib/content/shared";

export * from "@/lib/content/shared";

// Data publik dibaca tanpa cookie sehingga halaman bisa dibuat statis (ISR) dan cepat dibuka.
// Setelah admin menyimpan, cache dibersihkan otomatis lewat tag "content".

export const getSettings = cache(async (): Promise<Settings> => {
  if (!hasPublicSupabase) return DEFAULT_SETTINGS;
  try {
    const { data } = await publicClient().from("site_settings").select("data").eq("id", 1).maybeSingle();
    return { ...DEFAULT_SETTINGS, ...(data?.data ?? {}) };
  } catch {
    return DEFAULT_SETTINGS;
  }
});

export const getPage = cache(async (key: PageKey): Promise<PageContent> => {
  const fallback = DEFAULT_PAGES[key];
  if (!hasPublicSupabase) return fallback;
  try {
    const { data } = await publicClient().from("page_content").select("data").eq("key", key).maybeSingle();
    const merged = { ...fallback, ...(data?.data ?? {}) };
    if (fallback.sections) merged.sections = { ...fallback.sections, ...(data?.data?.sections ?? {}) };
    return merged;
  } catch {
    return fallback;
  }
});

/** Karya terbit untuk halaman publik. */
export const getPublishedWorks = cache(async (limit?: number): Promise<Work[]> => {
  if (!hasPublicSupabase) return [];
  try {
    let q = publicClient()
      .from("works")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (limit) q = q.limit(limit);
    const { data } = await q;
    return (data ?? []) as Work[];
  } catch {
    return [];
  }
});

/** Satu karya terbit berdasarkan slug (atau id untuk tautan lama), beserta karya sebelum/sesudahnya. */
export const getWorkBySlug = cache(async (slug: string): Promise<{ work: Work; prev: Work | null; next: Work | null } | null> => {
  const all = await getPublishedWorks();
  const i = all.findIndex((w) => w.slug === slug || w.id === slug);
  if (i < 0) return null;
  return { work: all[i], prev: all[i - 1] ?? null, next: all[i + 1] ?? null };
});
