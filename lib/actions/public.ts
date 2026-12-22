"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { after } from "next/server";
import { getSettings } from "@/lib/content";
import { notifyEnabled, notifyNewMessage } from "@/lib/site/notify";
import { getDict, isLang } from "@/lib/i18n";
import { createClient, hasSupabase } from "@/lib/supabase/server";

export type FormState = { ok: boolean; error?: string } | null;

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const l = String(formData.get("lang") ?? "id");
  const f = getDict(isLang(l) ? l : "id").form;
  // kolom jebakan untuk bot
  if (String(formData.get("website") ?? "").trim() !== "") return { ok: true };

  // terlalu cepat setelah form dibuka = hampir pasti bot
  const opened = Number(formData.get("t"));
  if (opened && Date.now() - opened < 2500) return { ok: false, error: f.eFast };

  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const phone = String(formData.get("phone") ?? "").trim().slice(0, 40);
  const company = String(formData.get("company") ?? "").trim().slice(0, 160);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);

  if (!name || !message) return { ok: false, error: f.eRequired };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: f.eEmail };
  if (!hasSupabase) return { ok: false, error: f.eOff };

  // sidik IP (di-hash, tidak disimpan mentah) untuk pembatas kiriman
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "";
  const ip_hash = ip ? createHash("sha256").update(`${process.env.IP_HASH_SALT ?? "digidaw"}:${ip}`).digest("hex").slice(0, 32) : null;

  const supabase = await createClient();
  const { error } = await supabase.from("messages").insert({ name, email, phone: phone || null, company: company || null, message, ip_hash });
  if (error?.message?.includes("rate_limit")) return { ok: false, error: f.eRate };
  if (error) return { ok: false, error: f.eFail };

  // email notifikasi dikirim setelah balasan ke pengunjung, jadi formulir tidak menunggu
  if (notifyEnabled()) {
    const data = { name, email, phone: phone || null, company: company || null, message, lang: (isLang(l) ? l : "id") as "id" | "en" };
    after(async () => notifyNewMessage(data, (await getSettings()).email));
  }
  return { ok: true };
}
