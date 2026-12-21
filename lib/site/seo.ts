import type { Metadata } from "next";
import { href, type Lang } from "@/lib/i18n";
import { getDict } from "@/lib/i18n";

/** Metadata per halaman: kanonik, tautan bahasa lain (hreflang), dan Open Graph. */
export function pageMeta(lang: Lang, path: string, title: string, description?: string, image?: string | null): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, path),
      languages: { id: href("id", path), en: href("en", path), "x-default": href("id", path) },
    },
    openGraph: { title, description, locale: getDict(lang).locale, alternateLocale: getDict(lang === "id" ? "en" : "id").locale, url: href(lang, path), type: "website", images: image ? [image] : undefined },
  };
}
