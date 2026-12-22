import { siteUrl } from "@/lib/site/url";

/**
 * Notifikasi email untuk pesan baru, lewat Resend (https://resend.com) memakai fetch biasa,
 * sehingga tidak perlu paket tambahan. Hanya aktif bila RESEND_API_KEY terisi di environment.
 *
 *   RESEND_API_KEY   kunci API Resend (rahasia, hanya di Vercel, jangan diawali NEXT_PUBLIC_)
 *   NOTIFY_EMAIL_TO  alamat penerima notifikasi (bisa beberapa, dipisah koma). Bila kosong, memakai Email di Pengaturan Situs.
 *   NOTIFY_EMAIL_FROM pengirim, misalnya "DIGIDAW <notif@domain-anda.com>". Bawaan: onboarding@resend.dev (hanya bisa mengirim ke email pemilik akun Resend).
 */

export type NewMessage = {
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string;
  lang: "id" | "en";
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const oneLine = (s: string, max = 120) => s.replace(/[\r\n]+/g, " ").slice(0, max);
const EMAIL = /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/;

export function notifyEnabled() {
  return Boolean(process.env.RESEND_API_KEY);
}

/** Mengirim email; tidak pernah melempar galat (kegagalan email tidak boleh menggagalkan formulir). */
export async function notifyNewMessage(m: NewMessage, fallbackTo: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const to = (process.env.NOTIFY_EMAIL_TO || fallbackTo)
    .split(",")
    .map((v) => v.trim())
    .filter((v) => EMAIL.test(v));
  if (!to.length) {
    console.warn("[notify] Tidak ada penerima. Isi NOTIFY_EMAIL_TO atau Email di Pengaturan Situs.");
    return;
  }
  const from = process.env.NOTIFY_EMAIL_FROM || "DIGIDAW <onboarding@resend.dev>";
  const inbox = `${siteUrl()}/admin/pesan`;

  const rows: [string, string][] = [
    ["Nama", m.name],
    ["Email", m.email],
    ["Telepon", m.phone ?? "-"],
    ["Perusahaan", m.company ?? "-"],
    ["Bahasa situs", m.lang === "en" ? "English" : "Indonesia"],
  ];
  const html = `<!doctype html><html><body style="margin:0;background:#f4f3ee;padding:24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a16">
<table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#fff;border-radius:10px;border:1px solid #e3e2da">
<tr><td style="padding:24px 28px;border-bottom:4px solid #f0b400"><strong style="font-size:18px">Pesan baru dari website</strong></td></tr>
<tr><td style="padding:24px 28px">
<table role="presentation" width="100%" style="font-size:15px;line-height:1.5">
${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#6b6a62;width:110px;vertical-align:top">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>`).join("")}
</table>
<p style="margin:20px 0 6px;color:#6b6a62;font-size:13px;text-transform:uppercase;letter-spacing:.08em">Pesan</p>
<div style="white-space:pre-wrap;font-size:16px;line-height:1.6;background:#f4f3ee;border-radius:8px;padding:16px">${esc(m.message)}</div>
<p style="margin:24px 0 0"><a href="${esc(inbox)}" style="display:inline-block;background:#0a0a0a;color:#fff;text-decoration:none;padding:12px 20px;border-radius:6px;font-weight:700">Buka kotak pesan</a></p>
<p style="margin:16px 0 0;color:#6b6a62;font-size:13px">Balas email ini untuk langsung menjawab ${esc(m.name)}.</p>
</td></tr></table></body></html>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${m.message}\n\nBuka kotak pesan: ${inbox}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: EMAIL.test(m.email) ? m.email : undefined,
        subject: `Pesan baru: ${oneLine(m.name, 60)}${m.company ? ` (${oneLine(m.company, 40)})` : ""}`,
        html,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("[notify] Resend menolak:", res.status, (await res.text()).slice(0, 300));
  } catch (e) {
    console.error("[notify] Gagal mengirim email:", e instanceof Error ? e.message : e);
  }
}
