"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "./Logo";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import type { Role } from "@/lib/types";

export function Navbar() {
  const { role, setRole, ready, user, logout } = useStore();
  const { t, lang, setLang } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const NAV = [
    { href: "/", label: t.nav.home },
    { href: "/hotels", label: t.nav.hotels },
    { href: "/traveler-choice", label: t.nav.travelerChoice },
    { href: "/hotel-owner-choice", label: t.nav.ownerChoice },
    { href: "/business-model", label: t.nav.pricing },
    { href: "/support", label: t.nav.support },
  ];

  const dashHref = (r: Role) => (r === "traveler" ? "/traveler-dashboard" : r === "hotel" ? "/hotel-dashboard" : "/admin");

  const doLogout = () => { logout(); setOpen(false); router.push("/"); };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <nav className="section flex h-16 items-center justify-between gap-3">
        <Link href="/" className="shrink-0"><Logo /></Link>

        <div className="hidden items-center gap-1 xl:flex">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link key={n.href} href={n.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active ? "bg-teal text-white shadow-sm" : "text-ink hover:bg-teal/10 hover:text-teal"
                }`}>
                {n.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <LangSwitch lang={lang} setLang={setLang} />
          {ready && user ? (
            <>
              <Link href={dashHref(user.role)} className="btn-soft px-3.5">{t.nav.dashboard}</Link>
              <button onClick={doLogout} className="text-sm font-semibold text-muted hover:text-ink">{t.nav.logout}</button>
            </>
          ) : (
            <Link href="/login" className="btn-soft px-4">{t.nav.login}</Link>
          )}
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LangSwitch lang={lang} setLang={setLang} />
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-teal text-teal" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-white xl:hidden">
          <div className="section flex flex-col gap-1 py-3">
            {NAV.map((n) => {
              const active = pathname === n.href;
              return (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition ${active ? "bg-teal text-white" : "bg-bg text-ink hover:bg-teal/10"}`}>
                  {n.label}
                </Link>
              );
            })}
            <div className="my-2 border-t border-border" />
            {ready && user ? (
              <>
                <p className="px-3 text-xs text-muted">{t.login.loggedInAs} <strong className="text-ink">{user.name}</strong></p>
                <Link href={dashHref(user.role)} onClick={() => setOpen(false)} className="btn-soft mx-3 mt-2">{t.nav.dashboard}</Link>
                <button onClick={doLogout} className="btn-soft mx-3 mt-1">{t.nav.logout}</button>
              </>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)} className="btn-soft mx-3">{t.nav.login}</Link>
            )}

            <div className="my-2 border-t border-border" />
            <p className="px-3 text-xs font-semibold uppercase tracking-wide text-muted">{t.nav.demoRole}</p>
            <div className="flex flex-wrap gap-2 px-3 py-2">
              {(["traveler", "hotel", "admin"] as Role[]).map((r) => (
                <button key={r} onClick={() => { setRole(r); router.push(dashHref(r)); setOpen(false); }}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${role === r ? "border-teal bg-teal/10 text-teal" : "border-border text-ink"}`}>
                  {t.roles[r]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function LangSwitch({ lang, setLang }: { lang: "en" | "bn"; setLang: (l: "en" | "bn") => void }) {
  return (
    <div className="inline-flex items-center rounded-full border-2 border-teal p-0.5 text-sm font-semibold leading-none">
      <button
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`flex h-8 items-center rounded-full px-3 transition ${lang === "en" ? "bg-teal text-white" : "text-teal hover:bg-teal/10"}`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("bn")}
        aria-pressed={lang === "bn"}
        className={`flex h-8 items-center rounded-full px-3 transition ${lang === "bn" ? "bg-teal text-white" : "text-teal hover:bg-teal/10"}`}
      >
        বাংলা
      </button>
    </div>
  );
}
