"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { bdt, saveSelectedPlan, saveLeadIntent, persistInputs } from "@/lib/utils";
import { Toast } from "@/components/Toast";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";

const PORTRAIT = (q: string) => `https://images.unsplash.com/${q}?auto=format&fit=crop&w=200&h=200&q=70`;

const scrollToPricing = () => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });

export default function HotelOwnerChoicePage() {
  const { t } = useI18n();
  const o = t.ownerPage;
  const router = useRouter();
  const [toast, setToast] = useState("");

  const chooseDemoPlan = (planKey: "Basic" | "Standard" | "Premium") => {
    saveSelectedPlan(planKey);
    saveLeadIntent("selected-plan", planKey);
    setToast(o.plans.selectedToast);
    setTimeout(() => router.push("/register-hotel"), 900);
  };

  return (
    <div className="bg-ownbg">
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden bg-own text-white">
        <div className="section grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-own2" /> {t.choice.ownerLabel}
            </span>
            <h1 className="mt-5 font-serif text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{o.hero.title}</h1>
            <p className="mt-4 max-w-xl text-lg text-white/85">{o.hero.subtitle}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[o.hero.b1, o.hero.b2, o.hero.b3, o.hero.b4].map((b) => (
                <span key={b} className="rounded-full bg-white/10 px-3 py-1 text-sm text-white/90">✓ {b}</span>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/hotel-dashboard" className="btn-gold px-5 py-3 text-base">{o.hero.btnDemo}</Link>
              <button onClick={scrollToPricing} className="btn bg-white px-5 py-3 text-base text-own hover:bg-white/90">{o.hero.btnPricing}</button>
              <Link href="/register-hotel" className="btn-soft border-white bg-white/10 px-5 py-3 text-base text-white hover:bg-white/20">{o.hero.btnRegister}</Link>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs text-white/90">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
              {o.hero.demoAccess}: <strong>owner@hotelbondhu.com / owner123</strong>
            </div>
          </div>

          {/* Dashboard preview card */}
          <div className="rounded-2xl bg-white p-5 text-ink shadow-lift">
            <p className="text-sm font-semibold text-own">{o.hero.previewTitle}</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                { l: t.dash.totalRooms, v: "24", a: "text-navy" },
                { l: t.dash.availableRooms, v: "8", a: "text-own" },
                { l: t.dash.todayBookings, v: "5", a: "text-tvl" },
                { l: t.dash.monthlyRevenue, v: bdt(190000), a: "text-own2" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-border bg-ownbg p-3">
                  <p className="text-xs text-muted">{s.l}</p>
                  <p className={`mt-1 text-xl font-extrabold ${s.a}`}>{s.v}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-xl border border-border bg-white p-3">
              <div className="flex items-center justify-between text-sm"><span className="text-muted">{t.dash.occupancyRate}</span><span className="font-bold text-own">67%</span></div>
              <div className="mt-2 h-2.5 rounded-full bg-ownbg"><div className="h-2.5 rounded-full bg-own" style={{ width: "67%" }} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BEFORE / AFTER */}
      <section className="section py-16">
        <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">{o.prev.title}</h2>
        <div className="mt-10 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-2xl border border-danger/15 bg-danger/5 p-6">
            <h3 className="font-bold text-danger/80">{o.prev.beforeTitle}</h3>
            <ul className="mt-4 space-y-2.5">
              {o.prev.before.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-ink"><span className="mt-0.5 text-danger/60">✕</span>{b}</li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-own text-white lg:rotate-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </div>
          <div className="rounded-2xl border-2 border-own/30 bg-own/5 p-6">
            <h3 className="font-bold text-own">{o.prev.afterTitle}</h3>
            <ul className="mt-4 space-y-2.5">
              {o.prev.after.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm font-medium text-ink"><span className="mt-0.5 text-own">✓</span>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 3: 3-STEP JOURNEY */}
      <section className="bg-white py-16">
        <div className="section">
          <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">{o.steps.title}</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { n: 1, t: o.steps.s1t, d: o.steps.s1d, icon: <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M15 9h.01M15 13h.01" /> },
              { n: 2, t: o.steps.s2t, d: o.steps.s2d, icon: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></> },
              { n: 3, t: o.steps.s3t, d: o.steps.s3d, icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></> },
            ].map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-border bg-ownbg p-6">
                <span className="absolute right-5 top-5 text-4xl font-extrabold text-own/15">{s.n}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-own text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
                </span>
                <h3 className="mt-4 font-bold text-navy">{s.t}</h3>
                <p className="mt-1 text-sm text-muted">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/register-hotel" onClick={() => saveLeadIntent("register-hotel")} className="btn-owner px-6 py-3 text-base">{o.steps.cta}</Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURES */}
      <section className="section py-16">
        <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">{o.features.title}</h2>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: o.features.f1t, d: o.features.f1d }, { t: o.features.f2t, d: o.features.f2d },
            { t: o.features.f3t, d: o.features.f3d }, { t: o.features.f4t, d: o.features.f4d },
            { t: o.features.f5t, d: o.features.f5d }, { t: o.features.f6t, d: o.features.f6d },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl border border-border bg-white p-6 transition hover:shadow-lift">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-own2/15 text-own">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              </div>
              <h3 className="mt-4 font-bold text-navy">{f.t}</h3>
              <p className="mt-1 text-sm text-muted">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: BUSINESS MODEL */}
      <PricingModel o={o} onChoose={chooseDemoPlan} />

      {/* SECTION 6: VALUE CALCULATOR */}
      <ValueCalculator o={o} />

      {/* SECTION 7: TESTIMONIALS CAROUSEL */}
      <section className="bg-white py-16">
        <div className="section">
          <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">{o.stories.title}</h2>
          <TestimonialsCarousel
            labels={{ before: o.stories.before, verified: o.stories.verified }}
            stories={[
              { name: o.stories.t1name, role: o.stories.t1role, loc: o.stories.t1loc, before: o.stories.t1before, quote: o.stories.t1quote, img: PORTRAIT("photo-1633332755192-727a05c4013d") },
              { name: o.stories.t2name, role: o.stories.t2role, loc: o.stories.t2loc, before: o.stories.t2before, quote: o.stories.t2quote, img: PORTRAIT("photo-1573496359142-b8d87734a5a2") },
              { name: o.stories.t3name, role: o.stories.t3role, loc: o.stories.t3loc, before: o.stories.t3before, quote: o.stories.t3quote, img: PORTRAIT("photo-1507003211169-0a1dd7228f2d") },
              { name: o.stories.t4name, role: o.stories.t4role, loc: o.stories.t4loc, before: o.stories.t4before, quote: o.stories.t4quote, img: PORTRAIT("photo-1573497019940-1c28c88b4f3e") },
            ]}
          />
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section className="section py-16">
        <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">{o.faq.title}</h2>
        <div className="mx-auto mt-8 max-w-3xl space-y-2">
          {[
            { q: o.faq.q1, a: o.faq.a1 }, { q: o.faq.q2, a: o.faq.a2 }, { q: o.faq.q3, a: o.faq.a3 },
            { q: o.faq.q4, a: o.faq.a4 }, { q: o.faq.q5, a: o.faq.a5 }, { q: o.faq.q6, a: o.faq.a6 },
          ].map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </section>

      {/* SECTION 9: FINAL CTA — two audiences */}
      <section className="bg-navy py-16">
        <div className="section">
          <h2 className="text-center text-2xl font-extrabold text-white sm:text-3xl">{o.finalCta.heading}</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
            {/* Hotel owner (primary, green) */}
            <div className="rounded-2xl bg-own p-7 text-white">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-own2">{t.choice.ownerLabel}</span>
              <h3 className="mt-3 text-2xl font-extrabold">{o.finalCta.ownerTitle}</h3>
              <p className="mt-2 text-white/85">{o.finalCta.ownerSub}</p>
              <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
                <Link href="/register-hotel" onClick={() => saveLeadIntent("register-hotel")} className="btn-gold w-full">{o.finalCta.ownerBtn1}</Link>
                <Link href="/hotel-dashboard" className="btn bg-white w-full text-own hover:bg-white/90">{o.finalCta.ownerBtn2}</Link>
                <Link href="/support" onClick={() => saveLeadIntent("contact-sales")} className="btn-soft w-full border-white bg-white/10 text-white hover:bg-white/20">{o.finalCta.ownerBtn3}</Link>
              </div>
            </div>
            {/* Traveler (secondary, teal) */}
            <div className="rounded-2xl bg-tvl p-7 text-white">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">{t.choice.travelerLabel}</span>
              <h3 className="mt-3 text-2xl font-extrabold">{o.finalCta.travelerTitle}</h3>
              <p className="mt-2 text-white/85">{o.finalCta.travelerSub}</p>
              <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Link href="/hotels" className="btn bg-white w-full text-tvl hover:bg-white/90">{o.finalCta.travelerBtn1}</Link>
                <Link href="/traveler-choice" className="btn-soft w-full border-white bg-white/10 text-white hover:bg-white/20">{o.finalCta.travelerBtn2}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {toast && <Toast message={toast} onDone={() => setToast("")} />}
    </div>
  );
}

/* ---------- Pricing model with tabs ---------- */
function PricingModel({ o, onChoose }: { o: any; onChoose: (p: "Basic" | "Standard" | "Premium") => void }) {
  const [tab, setTab] = useState<1 | 2 | 3>(1);
  const [roomPrice, setRoomPrice] = useState(5000);
  const [pct, setPct] = useState(8);
  const commission = Math.round((roomPrice * pct) / 100);
  const keeps = roomPrice - commission;

  const onComm = (rp: number, p: number) => { setRoomPrice(rp); setPct(p); persistInputs("hhbd_commission_inputs", { roomPrice: rp, pct: p }); };

  const plans = [
    { key: "Basic" as const, name: o.plans.basicName, price: 1500, forWho: o.plans.basicFor, features: o.plans.basic, btn: o.plans.basicBtn, highlight: false },
    { key: "Standard" as const, name: o.plans.standardName, price: 3000, forWho: o.plans.standardFor, features: o.plans.standard, btn: o.plans.standardBtn, highlight: true },
    { key: "Premium" as const, name: o.plans.premiumName, price: 6000, forWho: o.plans.premiumFor, features: o.plans.premium, btn: o.plans.premiumBtn, highlight: false },
  ];
  const tabs = [{ id: 1, label: o.model.tab1 }, { id: 2, label: o.model.tab2 }, { id: 3, label: o.model.tab3 }] as const;

  return (
    <section id="pricing" className="bg-white py-16">
      <div className="section">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">{o.model.title}</h2>
          <p className="mt-3 text-muted">{o.model.subtitle}</p>
        </div>

        <div className="mx-auto mb-8 mt-8 flex w-fit flex-wrap justify-center gap-1 rounded-xl border border-border bg-ownbg p-1">
          {tabs.map((tb) => (
            <button key={tb.id} onClick={() => setTab(tb.id as 1 | 2 | 3)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === tb.id ? "bg-own text-white" : "text-ink hover:bg-own/10"}`}>
              {tb.label}
            </button>
          ))}
        </div>

        {/* TAB 1 */}
        {tab === 1 && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 hb-fade">
            {plans.map((p) => (
              <div key={p.key} className={`flex flex-col rounded-2xl border bg-white p-6 ${p.highlight ? "border-own ring-2 ring-own" : "border-border"}`}>
                {p.highlight && <span className="mb-3 w-fit rounded-full bg-own2 px-3 py-1 text-xs font-bold text-navy">{o.plans.mostPopular}</span>}
                <h3 className="text-lg font-bold text-navy">{p.name}</h3>
                <p className="text-xs text-muted">{o.plans.bestFor}: {p.forWho}</p>
                <p className="mt-3"><span className="text-3xl font-extrabold text-navy">{bdt(p.price)}</span><span className="text-sm text-muted">{o.plans.perMonth}</span></p>
                <ul className="mt-4 flex-1 space-y-2">
                  {p.features.map((f: string) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink"><span className="mt-0.5 text-own">✓</span>{f}</li>
                  ))}
                </ul>
                <button onClick={() => onChoose(p.key)} className={`mt-6 w-full ${p.highlight ? "btn-owner" : "btn-soft"}`}>{p.btn}</button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2 */}
        {tab === 2 && (
          <div className="mx-auto max-w-3xl hb-fade">
            <div className="rounded-2xl border border-border bg-ownbg p-6">
              <h3 className="text-lg font-bold text-navy">{o.comm.title}</h3>
              <p className="mt-2 text-sm text-muted">{o.comm.body}</p>
              <p className="mt-3 inline-block rounded-lg bg-own/10 px-3 py-1.5 text-sm font-semibold text-own">{o.comm.range}</p>
              <div className="mt-4 grid grid-cols-1 gap-2 rounded-xl bg-white p-4 text-sm sm:grid-cols-3">
                <div><p className="text-xs text-muted">{o.comm.exRoom}</p><p className="font-bold text-navy">{bdt(5000)}</p></div>
                <div><p className="text-xs text-muted">{o.comm.exComm}</p><p className="font-bold text-own2">{bdt(400)}</p></div>
                <div><p className="text-xs text-muted">{o.comm.exKeep}</p><p className="font-bold text-own">{bdt(4600)}</p></div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-white p-6">
              <h3 className="font-bold text-navy">{o.comm.calcTitle}</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">{o.comm.roomPrice}</label>
                  <input type="number" className="input" value={roomPrice} onChange={(e) => onComm(Math.max(0, Number(e.target.value)), pct)} />
                </div>
                <div>
                  <label className="label">{o.comm.pct}: {pct}%</label>
                  <input type="range" min={5} max={10} value={pct} onChange={(e) => onComm(roomPrice, Number(e.target.value))} className="mt-3 w-full accent-own" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-own2/10 p-4 text-center"><p className="text-xs font-medium uppercase text-muted">{o.comm.commissionLabel}</p><p className="mt-1 text-2xl font-extrabold text-own2">{bdt(commission)}</p></div>
                <div className="rounded-xl bg-own/10 p-4 text-center"><p className="text-xs font-medium uppercase text-muted">{o.comm.keepsLabel}</p><p className="mt-1 text-2xl font-extrabold text-own">{bdt(keeps)}</p></div>
              </div>
              <p className="mt-5 rounded-lg border border-own/20 bg-own/5 p-3 text-sm text-own">{o.comm.note}</p>
            </div>
          </div>
        )}

        {/* TAB 3 */}
        {tab === 3 && (
          <div className="hb-fade">
            <h3 className="text-center text-lg font-bold text-navy">{o.which.title}</h3>
            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {[
                { head: o.which.basicHead, list: o.which.basicIf, plan: "Basic" as const },
                { head: o.which.standardHead, list: o.which.standardIf, plan: "Standard" as const },
                { head: o.which.premiumHead, list: o.which.premiumIf, plan: "Premium" as const },
              ].map((c) => (
                <div key={c.plan} className="rounded-2xl border border-border bg-ownbg p-6">
                  <h4 className="font-bold text-own">{c.head}</h4>
                  <ul className="mt-3 space-y-2">
                    {c.list.map((x: string) => (
                      <li key={x} className="flex items-start gap-2 text-sm text-ink"><span className="mt-0.5 text-own">✓</span>{x}</li>
                    ))}
                  </ul>
                  <button onClick={() => onChoose(c.plan)} className="btn-soft mt-5 w-full">{c.plan}</button>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/support" onClick={() => saveLeadIntent("contact-sales")} className="btn-owner px-6 py-3 text-base">{o.which.talkSales}</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- Value calculator ---------- */
function ValueCalculator({ o }: { o: any }) {
  const [rooms, setRooms] = useState(15);
  const [avgPrice, setAvgPrice] = useState(3000);
  const [occupancy, setOccupancy] = useState(60);
  const [addBookings, setAddBookings] = useState(20);

  const set = (next: { rooms?: number; avgPrice?: number; occupancy?: number; addBookings?: number }) => {
    const r = next.rooms ?? rooms, a = next.avgPrice ?? avgPrice, oc = next.occupancy ?? occupancy, ab = next.addBookings ?? addBookings;
    setRooms(r); setAvgPrice(a); setOccupancy(oc); setAddBookings(ab);
    persistInputs("hhbd_value_inputs", { rooms: r, avgPrice: a, occupancy: oc, addBookings: ab });
  };

  const monthlyRevenue = Math.round(rooms * avgPrice * (occupancy / 100) * 30);
  const additional = addBookings * avgPrice;
  const commission = Math.round(additional * 0.08);
  const net = additional - commission;
  const suggested = rooms <= 10 ? o.plans.basicName : rooms <= 30 ? o.plans.standardName : o.plans.premiumName;

  return (
    <section className="section py-16">
      <div className="mx-auto max-w-4xl rounded-2xl border-2 border-own/20 bg-ownbg p-6 sm:p-8">
        <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">{o.value.title}</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <Num label={o.value.rooms} value={rooms} onChange={(v) => set({ rooms: v })} />
            <Num label={o.value.avgPrice} value={avgPrice} onChange={(v) => set({ avgPrice: v })} />
            <div>
              <label className="label">{o.value.occupancy}: {occupancy}%</label>
              <input type="range" min={10} max={100} value={occupancy} onChange={(e) => set({ occupancy: Number(e.target.value) })} className="w-full accent-own" />
            </div>
            <Num label={o.value.addBookings} value={addBookings} onChange={(v) => set({ addBookings: v })} />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Out label={o.value.monthlyRevenue} value={bdt(monthlyRevenue)} accent="text-navy" />
            <Out label={o.value.commission} value={bdt(commission)} accent="text-own2" />
            <Out label={o.value.netEarning} value={bdt(net)} accent="text-own" />
            <div className="rounded-xl bg-own p-4 text-center text-white">
              <p className="text-xs font-medium uppercase opacity-80">{o.value.suggested}</p>
              <p className="mt-1 text-2xl font-extrabold">{suggested}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Num({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <label className="label">{label}</label>
      <input type="number" min={0} className="input" value={value} onChange={(e) => onChange(Math.max(0, Number(e.target.value)))} />
    </div>
  );
}
function Out({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="rounded-xl border border-border bg-white p-4 text-center">
      <p className="text-xs font-medium uppercase text-muted">{label}</p>
      <p className={`mt-1 text-xl font-extrabold ${accent}`}>{value}</p>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      <button onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between gap-3 p-4 text-left">
        <span className="font-semibold text-ink">{q}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`shrink-0 text-own transition ${open ? "rotate-180" : ""}`}><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && <p className="px-4 pb-4 text-sm text-muted">{a}</p>}
    </div>
  );
}
