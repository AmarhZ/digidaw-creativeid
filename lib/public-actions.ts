"use server";

import { createClient, hasSupabase } from "@/lib/supabase/server";

export type FormState = { ok: boolean; error?: string } | null;

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  // kolom jebakan untuk bot
  if (String(formData.get("website") ?? "").trim() !== "") return { ok: true };

  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const phone = String(formData.get("phone") ?? "").trim().slice(0, 40);
  const company = String(formData.get("company") ?? "").trim().slice(0, 160);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);

  if (!name || !message) return { ok: false, error: "Nama dan pesan wajib diisi." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Format email belum benar." };
  if (!hasSupabase) return { ok: false, error: "Formulir belum aktif. Hubungkan Supabase terlebih dahulu." };

  const supabase = await createClient();
  const { error } = await supabase.from("messages").insert({ name, email, phone: phone || null, company: company || null, message });
  if (error) return { ok: false, error: "Pesan gagal dikirim. Silakan coba lagi." };
  return { ok: true };
}
