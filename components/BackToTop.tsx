"use client";

import { useEffect, useState } from "react";
import { getDict, type Lang } from "@/lib/i18n";

/** Tombol kembali ke atas dengan cincin progres scroll; muncul setelah menggulir cukup jauh. */
export function BackToTop({ lang }: { lang: Lang }) {
  const [p, setP] = useState(0); // 0..1
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(typeof window !== "undefined" && window.scrollY > 600), [p]);
  const C = 2 * Math.PI * 20;
  return (
    <button
      type="button"
      className={`totop${shown ? " on" : ""}`}
      aria-label={getDict(lang).common.backTop}
      tabIndex={shown ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
    >
      <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
        <circle cx="24" cy="24" r="20" fill="none" stroke="#ffc21a" strokeWidth="3" strokeDasharray={C} strokeDashoffset={C * (1 - p)} strokeLinecap="round" transform="rotate(-90 24 24)" />
        <path d="M24 31V17M17 23l7-7 7 7" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
