"use client";

import { useActionState } from "react";
import { login } from "@/lib/actions/admin";
import { Logo } from "@/components/site/Logo";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <div className="login">
      <form action={action} className="form">
        <Logo sub="ADMIN PANEL" />
        <h1 className="h" style={{ fontSize: 28 }}>Masuk ke admin</h1>
        {state?.error && <p className="msg-err" role="alert">{state.error}</p>}
        <div className="f" style={{ flex: "none" }}>
          <label htmlFor="email">Email</label>
          <input className="in" id="email" name="email" type="email" required autoComplete="username" />
        </div>
        <div className="f" style={{ flex: "none" }}>
          <label htmlFor="password">Kata sandi</label>
          <input className="in" id="password" name="password" type="password" required autoComplete="current-password" />
        </div>
        <button className="btn btn-dark" type="submit" disabled={pending} style={{ minHeight: 52 }}>
          {pending ? "Memproses..." : "Masuk"}
        </button>
      </form>
    </div>
  );
}
