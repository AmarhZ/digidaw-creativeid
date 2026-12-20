"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Memunculkan elemen dengan animasi saat masuk layar.
 * Tanpa JavaScript, atau bila pengguna memilih "kurangi gerakan", elemen langsung terlihat.
 */
export function Reveal({
  children,
  className = "",
  style,
  delay = 0,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // sudah terlihat saat halaman dibuka: jangan disembunyikan
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    setState("hidden");
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          io.disconnect();
          // setelah animasi selesai, lepas kelas agar efek hover elemen tidak tertahan transisi ini
          timer = setTimeout(() => setState("idle"), 800 + delay);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [delay]);

  const cls = [className, state === "hidden" ? "rv" : state === "shown" ? "rv in" : ""].filter(Boolean).join(" ");
  return (
    <div ref={ref} className={cls} style={{ ...style, ["--d" as string]: `${delay}ms` }}>
      {children}
    </div>
  );
}
