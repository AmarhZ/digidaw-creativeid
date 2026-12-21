"use client";

import { useActionState, useEffect, useState } from "react";
import { sendMessage, type FormState } from "@/lib/public-actions";
import { getDict, type Lang } from "@/lib/i18n";

export function ContactForm({ title, lang = "id" }: { title?: string; lang?: Lang }) {
  const t9 = getDict(lang).form;
  const [state, action, pending] = useActionState<FormState, FormData>(sendMessage, null);
  const [t, setT] = useState("");
  useEffect(() => setT(String(Date.now())), []); // waktu form dibuka: pengiriman instan (bot) ditolak
  return (
    <form action={action} className="form" id="form">
      {title && <h2 className="h" style={{ fontSize: 30 }}>{title}</h2>}
      {state?.ok && <p className="msg-ok" role="status">{t9.ok}</p>}
      {state && !state.ok && <p className="msg-err" role="alert">{state.error}</p>}
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="name">{t9.name}</label>
        <input className="in" id="name" name="name" type="text" required maxLength={120} autoComplete="name" />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        <div className="f">
          <label htmlFor="email">{t9.email}</label>
          <input className="in" id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
        </div>
        <div className="f">
          <label htmlFor="phone">{t9.phone}</label>
          <input className="in" id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" />
        </div>
      </div>
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="company">{t9.company}</label>
        <input className="in" id="company" name="company" type="text" maxLength={160} autoComplete="organization" />
      </div>
      <div className="f" style={{ flex: "none" }}>
        <label htmlFor="message">{t9.message}</label>
        <textarea className="in" id="message" name="message" rows={5} required maxLength={5000} />
      </div>
      <input type="hidden" name="t" value={t} />
      <input type="hidden" name="lang" value={lang} />
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">{t9.hp}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-dark" type="submit" disabled={pending} style={{ minHeight: 52 }}>
        {pending ? t9.sending : t9.send}
      </button>
    </form>
  );
}
