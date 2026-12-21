"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Animasi muncul saat elemen masuk layar.
 *
 * Cara kerja (ringan dan tahan banting):
 *  - Elemen yang masih di bawah layar diberi kelas `rv` (tersembunyi) setelah halaman siap.
 *  - IntersectionObserver memicu animasi; berjalan di luar main thread dan tidak memakai event scroll.
 *  - Animasi dimainkan dengan Web Animations API (opacity + transform, dijalankan compositor),
 *    lalu kelas `rv` dilepas seketika. Tidak ada timer, tidak ada kelas sisa, dan tidak bentrok
 *    dengan transisi hover milik .card, .spec, dan lainnya.
 *  - Jaring pengaman: pengecekan posisi saat scroll berhenti/resize/load, sehingga tidak ada elemen
 *    yang tertinggal tersembunyi (kotak kosong).
 *  - Tanpa JavaScript atau dengan "kurangi gerakan": elemen langsung terlihat.
 */
export type RevealVariant = "up" | "left" | "right" | "zoom" | "fade" | "line";

const FROM: Record<RevealVariant, string> = {
  up: "translateY(28px)",
  left: "translateX(-40px)",
  right: "translateX(40px)",
  zoom: "scale(0.92)",
  fade: "none",
  line: "scaleX(0)",
};
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

type Item = { el: HTMLElement; variant: RevealVariant; delay: number };
const pending = new Map<Element, Item>();
let observer: IntersectionObserver | null = null;
let listening = false;
let settle: ReturnType<typeof setTimeout> | undefined;

function play({ el, variant, delay }: Item) {
  pending.delete(el);
  observer?.unobserve(el);
  el.classList.remove("rv", `rv-${variant}`);
  el.classList.add("rv-played");
  if (typeof el.animate !== "function") return;
  const line = variant === "line";
  const origin = line ? { transformOrigin: "left" } : {};
  el.animate(
    [
      { opacity: line ? 1 : 0, transform: FROM[variant], ...origin },
      { opacity: 1, transform: "none", ...origin },
    ],
    { duration: line ? 1100 : 700, delay, easing: EASE, fill: "backwards" },
  );
  if (!pending.size) unlisten();
}

/** Pengecekan posisi: tampilkan yang sudah terlihat atau sudah terlewati. */
function sweep() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  pending.forEach((it) => {
    const r = it.el.getBoundingClientRect();
    if (r.top < vh - 2 || r.bottom < 0) play(it);
  });
}
const onSettle = () => {
  clearTimeout(settle);
  settle = setTimeout(sweep, 120);
};

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", onSettle, { passive: true });
  window.addEventListener("resize", onSettle);
  window.addEventListener("hashchange", onSettle);
  window.addEventListener("load", sweep);
}
function unlisten() {
  if (!listening) return;
  listening = false;
  clearTimeout(settle);
  window.removeEventListener("scroll", onSettle);
  window.removeEventListener("resize", onSettle);
  window.removeEventListener("hashchange", onSettle);
  window.removeEventListener("load", sweep);
}
function getObserver() {
  if (!observer && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const it = pending.get(e.target);
          if (it) play(it);
        }
      },
      { rootMargin: "0px 0px -2px 0px", threshold: 0 },
    );
  }
  return observer;
}

export function Reveal({
  children,
  className = "",
  style,
  delay = 0,
  variant = "up",
  immediate = false,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** jeda sebelum animasi mulai, dalam milidetik (untuk efek berurutan) */
  delay?: number;
  /** arah masuk: dari bawah, kiri, kanan, membesar, memudar, atau garis yang memanjang */
  variant?: RevealVariant;
  /** tetap dianimasikan walau elemen sudah terlihat saat halaman dibuka (untuk footer) */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // sudah terlihat saat halaman dibuka: jangan disembunyikan
    if (!immediate && el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    const cls = ["rv", `rv-${variant}`];
    el.classList.add(...cls);
    pending.set(el, { el, variant, delay });
    getObserver()?.observe(el);
    listen();
    onSettle();
    return () => {
      if (pending.delete(el)) {
        observer?.unobserve(el);
        el.classList.remove(...cls);
      }
      if (!pending.size) unlisten();
    };
  }, [variant, delay, immediate]);

  return (
    <div ref={ref} className={className || undefined} style={style}>
      {children}
    </div>
  );
}
