"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Item = { el: HTMLElement; show: () => void };
const items = new Set<Item>();
let listening = false;
let queued = false;
let poll: ReturnType<typeof setInterval> | undefined;

/** Tampilkan semua elemen yang sudah masuk (atau terlewati) di layar. Tidak bergantung pada IntersectionObserver. */
function check() {
  queued = false;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const doc = document.documentElement;
  const atBottom = window.scrollY + vh >= doc.scrollHeight - 4;
  items.forEach((it) => {
    const r = it.el.getBoundingClientRect();
    // masuk layar (dengan sedikit margin), sudah terlewati, atau halaman sudah di dasar
    if (atBottom || r.top < vh - 24 || r.bottom < 0) {
      items.delete(it);
      it.show();
    }
  });
  if (!items.size) stop();
}
function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(check);
}
function start() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  window.addEventListener("hashchange", queue);
  window.addEventListener("load", queue);
  // layout bisa bergeser tanpa event scroll (font, gambar, animasi halaman): cek ulang berkala
  poll = setInterval(queue, 300);
}
function stop() {
  if (!listening) return;
  listening = false;
  window.removeEventListener("scroll", queue);
  window.removeEventListener("resize", queue);
  window.removeEventListener("hashchange", queue);
  window.removeEventListener("load", queue);
  if (poll) clearInterval(poll);
}

/**
 * Memunculkan elemen dengan animasi saat masuk layar.
 * Tanpa JavaScript, atau bila pengguna memilih "kurangi gerakan", elemen langsung terlihat.
 * Pengecekan memakai posisi elemen saat scroll (bukan IntersectionObserver) agar tidak pernah
 * ada elemen yang tertinggal tersembunyi (kotak kosong).
 */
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
  delay?: number;
  /** arah masuk: dari bawah, kiri, kanan, membesar, memudar, atau garis yang memanjang */
  variant?: "up" | "left" | "right" | "zoom" | "fade" | "line";
  /** tetap diputar walau elemen sudah terlihat saat halaman dibuka (untuk footer) */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // sudah terlihat saat halaman dibuka: jangan disembunyikan
    if (!immediate && el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const item: Item = {
      el,
      show: () => {
        setState("shown");
        // setelah animasi selesai, lepas kelas agar efek hover tidak tertahan transisi ini
        timer = setTimeout(() => setState("idle"), 800 + delay);
      },
    };
    setState("hidden");
    items.add(item);
    start();
    queue();
    return () => {
      items.delete(item);
      if (timer) clearTimeout(timer);
      if (!items.size) stop();
    };
  }, [delay, immediate]);

  const cls = [className, state === "hidden" ? `rv rv-${variant}` : state === "shown" ? `rv rv-${variant} in` : ""].filter(Boolean).join(" ");
  return (
    <div ref={ref} className={cls} style={{ ...style, ["--d" as string]: `${delay}ms` }}>
      {children}
    </div>
  );
}
