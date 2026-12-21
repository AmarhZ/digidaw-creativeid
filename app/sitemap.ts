import type { MetadataRoute } from "next";
import { getPublishedWorks } from "@/lib/content";
import { href, LANGS } from "@/lib/i18n";
import { workHref } from "@/lib/content/shared";
import { siteUrl } from "@/lib/site/url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const works = await getPublishedWorks();
  const entry = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${base}${href("id", path)}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
    alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `${base}${href(l, path)}`])) },
  });
  const pages = ["/", "/tentang", "/layanan", "/karya", "/kontak"];
  const items = [
    ...pages.map((p) => entry(p, p === "/" ? 1 : 0.7)),
    ...works.map((w) => entry(workHref(w), 0.6, w.updated_at)),
  ];
  // versi Inggris sebagai entri tersendiri
  const en = items.map((i) => ({ ...i, url: i.url.replace(base, `${base}/en`).replace(/\/en\/$/, "/en") }));
  return [...items, ...en];
}
