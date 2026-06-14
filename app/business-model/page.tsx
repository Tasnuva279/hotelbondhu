"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { bdt } from "@/lib/utils";
import { Toast } from "@/components/Toast";

export default function BusinessModelPage() {
  const { t } = useI18n();
  const b = t.business;
  const [tab, setTab] = useState<1 | 2 | 3>(1);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  const plans = [
    { key: "Basic", name: b.basicName, price: 1500, forWho: b.basicFor, features: b.basic, btn: b.basicBtn, highlight: false },
    { key: "Standard", name: b.standardName, price: 3000, forWho: b.standardFor, features: b.standard, btn: b.standardBtn, highlight: true },
    { key: "Premium", name: b.premiumName, price: 6000, forWho: b.premiumFor, features: b.premium, btn: b.premiumBtn, highlight: false },
  ];

  const choosePlan = (key: string) => {
    setSelectedPlan(key);
    try { localStorage.setItem("hhbd_selected_plan", key); } catch {}
    setToast(`${b.planSelected}: ${key}`);
  };

  // calculator
  const [roomPrice, setRoomPrice] = useState(5000);
  const [pct, setPct] = useState(8);
  const commission = Math.round((roomPrice * pct) / 100);
  const earning = roomPrice - commission;

  const stories = [
    { title: b.s1t, before: b.s1b, after: b.s1a, quote: b.s1q },
    { title: b.s2t, before: b.s2b, after: b.s2a, quote: b.s2q },
    { title: b.s3t, before: b.s3b, after: b.s3a, quote: b.s3q },
  ];

  const tabs = [{ id: 1, label: b.tab1 }, { id: 2, label: b.tab2 }, { id: 3, label: b.tab3 }] as const;

  return (
    <div>
      <section className="bg-navy py-14 text-white">
        <div className="section text-center">
          <h1 className="font-serif text-3xl font-extrabold sm:text-4xl">{b.title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">{b.subtitle}</p>
        </div>
      </section>

      <div className="section py-10">
        {/* Tabs */}
        <div className="mx-auto mb-8 flex w-fit flex-wrap gap-1 rounded-xl border border-border bg-white p-1">
          {tabs.map((tb) => (
            <button key={tb.id} onClick={() => setTab(tb.id as 1 | 2 | 3)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === tb.id ? "bg-teal text-white" : "text-ink hover:bg-bg"}`}>
              {tb.label}
            </button>
          ))}
        </div>

        {/* TAB 1: Plans */}
        {tab === 1 && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 hb-fade">
            {plans.map((p) => (
              <div key={p.key} className={`card relative flex flex-col p-6 ${p.highlight ? "ring-2 ring-teal" : ""} ${selectedPlan === p.key ? "ring-2 ring-gold" : ""}`}>
                {p.highlight && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal px-3 py-1 text-xs font-bold text-white">{b.mostPopular}</span>}
                <h3 className="text-lg font-bold text-navy">{p.name}</h3>
                <p className="text-xs text-muted">{p.forWho}</p>
                <p className="mt-3"><span className="text-3xl font-extrabold text-navy">{bdt(p.price)}</span><span className="text-sm text-muted">{b.perMonth}</span></p>
                <ul className="mt-4 flex-1 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink"><span className="mt-0.5 text-teal">✓</span>{f}</li>
                  ))}
                </ul>
                <button onClick={() => choosePlan(p.key)} className={`mt-6 ${selectedPlan === p.key ? "btn-gold" : p.highlight ? "btn-primary" : "btn-outline"} w-full`}>
                  {selectedPlan === p.key ? `✓ ${b.planSelected}` : p.btn}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: Commission */}
        {tab === 2 && (
          <div className="mx-auto max-w-3xl hb-fade">
            <div className="card p-6">
              <h2 className="text-xl font-bold text-navy">{b.commTitle}</h2>
              <p className="mt-2 text-sm text-muted">{b.commBody}</p>
              <p className="mt-3 inline-block rounded-lg bg-teal/10 px-3 py-1.5 text-sm font-semibold text-teal">{b.commRange}</p>
            </div>

            <div className="card mt-6 p-6">
              <h3 className="font-bold text-navy">{b.calcTitle}</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">{b.roomPrice}</label>
                  <input type="number" className="input" value={roomPrice} onChange={(e) => setRoomPrice(Math.max(0, Number(e.target.value)))} />
                </div>
                <div>
                  <label className="label">{b.commPct}: {pct}%</label>
                  <input type="range" min={5} max={10} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="mt-3 w-full accent-teal" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-gold/10 p-4 text-center">
                  <p className="text-xs font-medium uppercase text-muted">{b.commAmount}</p>
                  <p className="mt-1 text-2xl font-extrabold text-gold-hover">{bdt(commission)}</p>
                </div>
                <div className="rounded-xl bg-tgreen/10 p-4 text-center">
                  <p className="text-xs font-medium uppercase text-muted">{b.hotelEarning}</p>
                  <p className="mt-1 text-2xl font-extrabold text-tgreen">{bdt(earning)}</p>
                </div>
              </div>
              <p className="mt-5 rounded-lg border border-teal/20 bg-teal/5 p-3 text-sm text-teal">{b.note}</p>
            </div>
          </div>
        )}

        {/* TAB 3: Stories */}
        {tab === 3 && (
          <div className="hb-fade">
            <h2 className="text-center text-xl font-bold text-navy">{b.storiesTitle}</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {stories.map((s) => (
                <div key={s.title} className="card flex flex-col p-6">
                  <h3 className="font-bold text-navy">{s.title}</h3>
                  <div className="mt-4 rounded-lg bg-danger/5 p-3">
                    <p className="text-xs font-semibold uppercase text-danger/70">{b.before}</p>
                    <p className="mt-1 text-sm text-ink">{s.before}</p>
                  </div>
                  <div className="mt-3 rounded-lg bg-tgreen/10 p-3">
                    <p className="text-xs font-semibold uppercase text-tgreen">{b.after}</p>
                    <p className="mt-1 text-sm text-ink">{s.after}</p>
                  </div>
                  <blockquote className="mt-4 border-l-4 border-gold pl-3 text-sm italic text-navy">“{s.quote}”</blockquote>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/register-hotel" className="btn-primary px-5 py-3">{t.buttons.registerHotel}</Link>
          <Link href="/support" className="btn-outline px-5 py-3">{t.buttons.contactSales}</Link>
        </div>
      </div>

      {toast && <Toast message={toast} onDone={() => setToast("")} />}
    </div>
  );
}
