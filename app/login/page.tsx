"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore, DEMO_USERS } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { Logo } from "@/components/Logo";

export default function LoginPage() {
  const { login } = useStore();
  const { t } = useI18n();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const dest = (role: string) => (role === "traveler" ? "/traveler-dashboard" : role === "hotel" ? "/hotel-dashboard" : "/admin");

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const u = login(email, password);
    if (!u) { setError(true); setSuccess(false); return; }
    setError(false); setSuccess(true);
    setTimeout(() => router.push(dest(u.role)), 700);
  };

  const quickFill = (em: string, pw: string) => { setEmail(em); setPassword(pw); setError(false); };

  return (
    <div className="section py-10">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Form */}
        <div className="card p-7">
          <div className="mb-6"><Logo /></div>
          <h1 className="text-2xl font-extrabold text-navy">{t.login.title}</h1>
          <p className="mt-1 text-sm text-muted">{t.login.subtitle}</p>

          {error && <div className="mt-4 rounded-lg border border-danger/20 bg-danger/10 p-3 text-sm font-medium text-danger">{t.login.error}</div>}
          {success && <div className="mt-4 rounded-lg border border-ok/20 bg-ok/10 p-3 text-sm font-medium text-ok">{t.login.success}</div>}

          <form onSubmit={submit} className="mt-5 space-y-4">
            <div>
              <label className="label">{t.login.email}</label>
              <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@hotelbondhu.com" autoComplete="username" />
            </div>
            <div>
              <label className="label">{t.login.password}</label>
              <input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" />
            </div>
            <p className="text-xs text-muted">{t.login.roleHint}</p>
            <button type="submit" className="btn-primary w-full py-3">{t.login.loginBtn}</button>
          </form>

          <p className="mt-5 text-center text-sm text-muted">
            {t.login.noAccount}{" "}
            <Link href="/register-hotel" className="font-semibold text-teal hover:underline">{t.nav.register}</Link>
          </p>
        </div>

        {/* Demo credentials */}
        <div className="card bg-sand p-7">
          <h2 className="text-lg font-bold text-navy">{t.login.demoTitle}</h2>
          <p className="mt-1 text-sm text-muted">{t.login.roleHint}</p>
          <div className="mt-5 space-y-3">
            {DEMO_USERS.map((d) => (
              <div key={d.email} className="card p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-navy">{t.roles[d.user.role]}</p>
                    <p className="text-xs text-muted">
                      {d.user.role === "traveler" ? t.login.travelerHint : d.user.role === "hotel" ? t.login.ownerHint : t.login.adminHint}
                    </p>
                  </div>
                  <button onClick={() => quickFill(d.email, d.password)} className="btn-outline px-3 py-1.5 text-xs">{t.login.useThis}</button>
                </div>
                <div className="mt-3 rounded-lg bg-bg p-2.5 text-xs text-ink">
                  <p><span className="text-muted">{t.login.email}:</span> <strong>{d.email}</strong></p>
                  <p><span className="text-muted">{t.login.password}:</span> <strong>{d.password}</strong></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
