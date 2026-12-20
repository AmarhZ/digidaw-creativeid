"use client";

import { useActionState } from "react";
import { sendMessage, type FormState } from "@/lib/public-actions";

export function ContactForm({ title }: { title?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendMessage, null);
  return (
    <form action={action} className="form" id="form">
      {title && <h2 className="h" style={{ fontSize: 30 }}>{title}</h2>}
      {state?.ok && <p className="msg-ok" role="status">Terima kasih! Pesan Anda sudah kami terima dan akan segera kami balas.</p>}
      {state && !state.ok && <p className="msg-err" role="alert">{state.error}</p>}
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="name">Nama</label>
        <input className="in" id="name" name="name" type="text" required maxLength={120} autoComplete="name" />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        <div className="f">
          <label htmlFor="email">Email Kerja</label>
          <input className="in" id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
        </div>
        <div className="f">
          <label htmlFor="phone">Telepon / WhatsApp</label>
          <input className="in" id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" />
        </div>
      </div>
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="company">Perusahaan</label>
        <input className="in" id="company" name="company" type="text" maxLength={160} autoComplete="organization" />
      </div>
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="message">Pesan</label>
        <textarea className="in" id="message" name="message" rows={5} required maxLength={5000} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Jangan diisi</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-dark" type="submit" disabled={pending} style={{ minHeight: 52 }}>
        {pending ? "Mengirim..." : "Kirim Pesan"}
      </button>
    </form>
  );
}
