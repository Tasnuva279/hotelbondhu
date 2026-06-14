"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

type Msg = { from: "bot" | "user"; text: string; link?: { label: string; href: string } };

export function LiveChat() {
  const { t, lang } = useI18n();
  const c = t.chat;
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<"traveler" | "owner" | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const endRef = useRef<HTMLDivElement>(null);

  // reset conversation whenever opened fresh or language changes
  useEffect(() => {
    if (open) { setRole(null); setMsgs([{ from: "bot", text: c.greeting }]); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, lang]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  // allow other components (e.g. Support page) to open the chat
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("hb-open-chat", handler);
    return () => window.removeEventListener("hb-open-chat", handler);
  }, []);

  const pickRole = (r: "traveler" | "owner") => {
    setRole(r);
    setMsgs((m) => [
      ...m,
      { from: "user", text: r === "traveler" ? c.iTraveler : c.iOwner },
      { from: "bot", text: r === "traveler" ? c.travelerIntro : c.ownerIntro },
      { from: "bot", text: c.ask },
    ]);
  };

  const travelerQ = [
    { q: c.tQ1, a: c.tA1, href: c.tL1, lbl: c.tLbl1 },
    { q: c.tQ2, a: c.tA2, href: c.tL2, lbl: c.tLbl2 },
    { q: c.tQ3, a: c.tA3, href: c.tL3, lbl: c.tLbl3 },
    { q: c.tQ4, a: c.tA4, href: c.tL4, lbl: c.tLbl4 },
  ];
  const ownerQ = [
    { q: c.oQ1, a: c.oA1, href: c.oL1, lbl: c.oLbl1 },
    { q: c.oQ2, a: c.oA2, href: c.oL2, lbl: c.oLbl2 },
    { q: c.oQ3, a: c.oA3, href: c.oL3, lbl: c.oLbl3 },
    { q: c.oQ4, a: c.oA4, href: c.oL4, lbl: c.oLbl4 },
  ];
  const chips = role === "traveler" ? travelerQ : role === "owner" ? ownerQ : [];

  const ask = (item: { q: string; a: string; href: string; lbl: string }) => {
    setMsgs((m) => [...m, { from: "user", text: item.q }, { from: "bot", text: item.a, link: { label: item.lbl, href: item.href } }]);
  };

  const accent = role === "traveler" ? "bg-tvl" : "bg-own";
  const accentText = role === "traveler" ? "text-tvl" : "text-own";

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={c.open}
        className={`fixed bottom-5 right-5 z-[55] flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lift transition hover:scale-105 ${open ? "bg-navy" : "bg-own"}`}
      >
        {open ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 6l12 12M6 18L18 6" /></svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-[55] flex h-[30rem] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-lift hb-fade">
          {/* Header */}
          <div className={`flex items-center justify-between px-4 py-3 text-white ${accent}`}>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">{c.title}</p>
                <p className="flex items-center gap-1 text-xs text-white/80"><span className="h-1.5 w-1.5 rounded-full bg-ok" /> {c.online}</p>
              </div>
            </div>
            {role && <button onClick={() => { setRole(null); setMsgs([{ from: "bot", text: c.greeting }]); }} className="rounded-md bg-white/15 px-2 py-1 text-xs font-semibold hover:bg-white/25">{c.restart}</button>}
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-bg p-4">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.from === "user" ? `${accent} text-white` : "bg-white text-ink shadow-card"}`}>
                  <p>{m.text}</p>
                  {m.link && (
                    <Link href={m.link.href} onClick={() => setOpen(false)} className={`mt-2 inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-bold ${accentText} ring-1 ring-current/20`}>
                      {m.link.label}
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick replies */}
          <div className="border-t border-border bg-white p-3">
            {!role ? (
              <div className="grid grid-cols-1 gap-2">
                <button onClick={() => pickRole("traveler")} className="btn bg-tvl text-white hover:opacity-90">{c.iTraveler}</button>
                <button onClick={() => pickRole("owner")} className="btn-owner">{c.iOwner}</button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {chips.map((item) => (
                  <button key={item.q} onClick={() => ask(item)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${role === "traveler" ? "border-tvl text-tvl hover:bg-tvl/10" : "border-own text-own hover:bg-own/10"}`}>
                    {item.q}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
