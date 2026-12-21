import { getDict, type Lang } from "@/lib/i18n";
import type { Settings } from "@/lib/content/shared";

/** Ubah 08xxx / +62 8xxx / 62 8xxx menjadi 628xxx (format wa.me). */
export function waNumber(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = "62" + d.slice(1);
  return d.length >= 8 ? d : "";
}

export function WhatsAppButton({ settings, lang = "id" }: { settings: Settings; lang?: Lang }) {
  const n = waNumber(settings.whatsapp || "");
  if (!n) return null;
  const text = encodeURIComponent((lang === "en" ? settings.whatsappMessageEn : settings.whatsappMessage) || "");
  return (
    <a
      className="wa"
      href={`https://wa.me/${n}${text ? `?text=${text}` : ""}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={getDict(lang).common.whatsapp}
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 15l-.3-.2-3.1.9.9-3-.2-.3A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 3.7c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3l-1.9-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.5-2-.2-.3 0-.4.1-.6l.5-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.4-.5-.6-.5h-.3Z" />
      </svg>
    </a>
  );
}
