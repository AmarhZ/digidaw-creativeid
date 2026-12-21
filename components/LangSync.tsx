"use client";

import { useEffect } from "react";

/** Menyesuaikan atribut lang pada <html> dengan bahasa halaman yang dibuka. */
export function LangSync({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
