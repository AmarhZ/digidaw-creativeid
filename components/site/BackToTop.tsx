"use client";

import { useEffect, useRef } from "react";
import { getDict, type Lang } from "@/lib/i18n";

const CIRCUMFERENCE = 2 * Math.PI * 20;

/**
 * Tombol kembali ke atas dengan cincin progres scroll.
 * Diperbarui langsung ke DOM (tanpa state React) agar tidak merender ulang di setiap frame scroll.
 */
export function BackToTop({ lang }: { lang: Lang }) {
  const btn = useRef<HTMLButtonElement>(null);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let raf = 0;
    let shown = false;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      ring.current?.style.setProperty("stroke-dashoffset", String(CIRCUMFERENCE * (1 - p)));
      const on = window.scrollY > 600;
      if (on !== shown && btn.current) {
        shown = on;
        btn.current.classList.toggle("on", on);
        btn.current.tabIndex = on ? 0 : -1;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      ref={btn}
      type="button"
      className="totop"
      aria-label={getDict(lang).common.backTop}
      tabIndex={-1}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
    >
      <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
        <circle ref={ring} cx="24" cy="24" r="20" fill="none" stroke="#ffc21a" strokeWidth="3" strokeDasharray={CIRCUMFERENCE} strokeDashoffset={CIRCUMFERENCE} strokeLinecap="round" transform="rotate(-90 24 24)" />
        <path d="M24 31V17M17 23l7-7 7 7" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
