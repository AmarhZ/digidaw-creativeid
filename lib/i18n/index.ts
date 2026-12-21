/** Dua bahasa: Indonesia (default, tanpa awalan) dan Inggris (/en). */
export type Lang = "id" | "en";
export const LANGS: Lang[] = ["id", "en"];
export const isLang = (v: string): v is Lang => v === "id" || v === "en";

/** Alamat internal sesuai bahasa. href("en", "/karya") -> /en/karya ; href("id", "/") -> / */
export function href(lang: Lang, path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (lang === "id") return p;
  return p === "/" ? "/en" : `/en${p}`;
}

/** Pisahkan bahasa dari alamat yang tampil di browser. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  if (pathname === "/en" || pathname.startsWith("/en/")) return { lang: "en", path: pathname.slice(3) || "/" };
  return { lang: "id", path: pathname || "/" };
}

import { id, type Dict } from "./id";
import { en } from "./en";

export type { Dict };

export const DICT: Record<Lang, Dict> = { id, en };
export const getDict = (lang: Lang): Dict => DICT[lang];
