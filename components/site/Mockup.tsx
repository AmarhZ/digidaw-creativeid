import Image from "next/image";
import type { Category } from "@/lib/content/shared";

function host(url: string | null, fallback: string) {
  try {
    return new URL(url ?? "").host.replace(/^www\./, "");
  } catch {
    return fallback;
  }
}

/** Kerangka tampilan (jendela browser atau ponsel) untuk gambar karya. Tanpa gambar, tampil rangka wireframe sesuai kategori. */
export function Mockup({
  category, src, alt, link, name, sizes, priority, ratio = "r43",
}: {
  category: Category | string;
  src: string | null;
  alt: string;
  link?: string | null;
  name: string;
  sizes: string;
  priority?: boolean;
  ratio?: string;
}) {
  const phone = category === "mobile-app";
  const kind = ["web-app", "software", "mobile-app"].includes(category) ? category : "website";
  const screen = src ? (
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
  ) : (
    <div className={`mk-wire mk-w-${kind}`} aria-hidden="true">
      <i className="mk-a" /><i /><i /><i /><i /><i />
    </div>
  );
  return (
    <div className={`ph mk-wrap mk-${kind} ${ratio}`}>
      {phone ? (
        <div className="mk-phone" role={src ? undefined : "img"} aria-label={src ? undefined : alt}>
          <span className="mk-notch" aria-hidden="true" />
          <div className="mk-screen">{screen}</div>
        </div>
      ) : (
        <div className="mk-browser" role={src ? undefined : "img"} aria-label={src ? undefined : alt}>
          <div className="mk-bar" aria-hidden="true">
            <b /><b /><b />
            <span className="mk-url">{host(link ?? null, name.toLowerCase().replace(/[^a-z0-9]+/g, "") + ".com")}</span>
          </div>
          <div className="mk-screen">{screen}</div>
        </div>
      )}
    </div>
  );
}
