"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { OffersCarousel } from "@/components/OffersCarousel";
import { PartnersCarousel } from "@/components/PartnersCarousel";
import { Modal } from "@/components/Toast";

export default function HomePage() {
  const { hotels } = useStore();
  const { t } = useI18n();
  const [showMember, setShowMember] = useState(false);
  const partners = hotels.filter((h) => h.verified);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 opacity-25">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=70" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="section relative py-16 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal/30 px-3 py-1 text-sm font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-gold" /> {t.hero.badge}
            </span>
            <h1 className="mt-5 font-serif text-4xl font-extrabold leading-tight sm:text-5xl">{t.hero.title}</h1>
            <p className="mt-5 max-w-2xl text-lg text-white/85">{t.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/hotels" className="btn-gold px-6 py-3 text-base">{t.buttons.exploreHotels}</Link>
              <Link href="/register-hotel" className="btn-primary px-6 py-3 text-base">{t.buttons.registerHotel}</Link>
              <Link href="/hotel-dashboard" className="btn-outline border-white/60 bg-white/10 px-6 py-3 text-base text-white hover:bg-white/20">{t.buttons.viewDemo}</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-8 text-sm text-white/75">
              <div><span className="text-2xl font-extrabold text-white">{partners.length}+</span><br />{t.hero.statHotels}</div>
              <div><span className="text-2xl font-extrabold text-white">6</span><br />{t.hero.statDestinations}</div>
              <div><span className="text-2xl font-extrabold text-white">2-in-1</span><br />{t.hero.statHybrid}</div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="section -mt-8 relative z-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: t.trustCards.verifiedT, d: t.trustCards.verifiedD },
            { t: t.trustCards.realtimeT, d: t.trustCards.realtimeD },
            { t: t.trustCards.digitalT, d: t.trustCards.digitalD },
            { t: t.trustCards.tourismT, d: t.trustCards.tourismD },
          ].map((c) => (
            <div key={c.t} className="card p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              </div>
              <h3 className="mt-3 font-bold text-navy">{c.t}</h3>
              <p className="mt-1 text-sm text-muted">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OFFERS CAROUSEL */}
      <section className="section py-14">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-extrabold text-navy">{t.offers.title}</h2>
          <p className="mt-2 text-muted">{t.offers.subtitle}</p>
        </div>
        <OffersCarousel />
      </section>

      {/* PROBLEM — two columns of bubbles */}
      <section className="bg-sand py-16">
        <div className="section">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-navy">{t.problem.title}</h2>
            <p className="mt-3 text-muted">{t.problem.subtitle}</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="card p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10 text-teal">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                </span>
                <h3 className="text-lg font-bold text-navy">{t.problem.travelerTitle}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {[t.problem.t1, t.problem.t2, t.problem.t3, t.problem.t4, t.problem.t5, t.problem.t6].map((b) => (
                  <span key={b} className="rounded-full border border-teal/20 bg-teal/5 px-3 py-2 text-sm font-medium text-teal">{b}</span>
                ))}
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold/15 text-gold-hover">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M15 9h.01M15 13h.01" /></svg>
                </span>
                <h3 className="text-lg font-bold text-navy">{t.problem.ownerTitle}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {[t.problem.o1, t.problem.o2, t.problem.o3, t.problem.o4, t.problem.o5, t.problem.o6].map((b) => (
                  <span key={b} className="rounded-full border border-gold/30 bg-gold/10 px-3 py-2 text-sm font-medium text-gold-hover">{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION — flow + two blocks */}
      <section className="section py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold text-navy">{t.solution.title}</h2>
          <p className="mt-3 text-muted">{t.solution.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [t.solution.f1a, t.solution.f1b],
            [t.solution.f2a, t.solution.f2b],
            [t.solution.f3a, t.solution.f3b],
            [t.solution.f4a, t.solution.f4b],
          ].map(([a, b], idx) => (
            <div key={idx} className="rounded-xl border border-border bg-white p-4">
              <span className="text-sm text-muted line-through decoration-danger/40">{a}</span>
              <div className="my-2 flex items-center gap-2 text-teal">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
              </div>
              <span className="font-bold text-tgreen">{b}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* For Hotels — hotel owner segment (deep green + gold) */}
          <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-own/20 bg-white shadow-card">
            <div className="bg-own p-6 text-white">
              <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-own2">{t.choice.ownerLabel}</span>
              <h3 className="mt-2 text-xl font-bold">{t.solution.hotelsTitle}</h3>
              <p className="mt-1 text-sm text-white/85">{t.solution.hotelsSub}</p>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[t.solution.h1, t.solution.h2, t.solution.h3, t.solution.h4, t.solution.h5, t.solution.h6].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink"><span className="text-own">✓</span>{f}</li>
                ))}
              </ul>
              <div className="mt-auto grid grid-cols-1 gap-2 pt-6 sm:grid-cols-3">
                <Link href="/hotel-dashboard" className="btn-owner w-full">{t.buttons.viewDemoShort}</Link>
                <Link href="/business-model" className="btn-gold w-full">{t.buttons.subscribe}</Link>
                <Link href="/support" className="btn-soft w-full">{t.buttons.contactSales}</Link>
              </div>
            </div>
          </div>

          {/* For Travelers — traveler segment (teal + sky) */}
          <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-tvl/20 bg-white shadow-card">
            <div className="bg-tvl p-6 text-white">
              <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white">{t.choice.travelerLabel}</span>
              <h3 className="mt-2 text-xl font-bold">{t.solution.travelersTitle}</h3>
              <p className="mt-1 text-sm text-white/85">{t.solution.travelersSub}</p>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[t.solution.tr1, t.solution.tr2, t.solution.tr3, t.solution.tr4, t.solution.tr5, t.solution.tr6].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink"><span className="text-tvl">✓</span>{f}</li>
                ))}
              </ul>
              <div className="mt-auto grid grid-cols-1 gap-2 pt-6 sm:grid-cols-3">
                <Link href="/hotels" className="btn-primary w-full">{t.buttons.exploreHotels}</Link>
                <Link href="/traveler-choice" className="btn-gold w-full">{t.buttons.viewExclusive}</Link>
                <button onClick={() => setShowMember(true)} className="btn-soft w-full">{t.buttons.signupMember}</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHOICE CARDS */}
      <section className="bg-navy py-16">
        <div className="section">
          <h2 className="text-center text-3xl font-extrabold text-white">{t.choice.title}</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="group rounded-2xl bg-white p-7 shadow-card transition hover:shadow-lift">
              <span className="inline-block rounded-full bg-teal/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal">{t.choice.travelerLabel}</span>
              <h3 className="mt-4 text-2xl font-extrabold text-navy">{t.choice.travelerHead}</h3>
              <p className="mt-2 text-muted">{t.choice.travelerDesc}</p>
              <Link href="/traveler-choice" className="btn-primary mt-6 w-full py-3">{t.choice.travelerBtn}</Link>
            </div>
            <div className="group rounded-2xl bg-white p-7 shadow-card transition hover:shadow-lift">
              <span className="inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-hover">{t.choice.ownerLabel}</span>
              <h3 className="mt-4 text-2xl font-extrabold text-navy">{t.choice.ownerHead}</h3>
              <p className="mt-2 text-muted">{t.choice.ownerDesc}</p>
              <Link href="/hotel-owner-choice" className="btn-gold mt-6 w-full py-3">{t.choice.ownerBtn}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS CAROUSEL */}
      <section className="section py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-navy">{t.partners.title}</h2>
            <p className="mt-2 text-muted">{t.partners.subtitle}</p>
          </div>
          <Link href="/hotels" className="btn-ghost hidden sm:inline-flex">{t.buttons.viewAll} →</Link>
        </div>
        <PartnersCarousel hotels={partners} />
      </section>

      {/* CTA */}
      <section className="bg-teal py-16 text-center text-white">
        <div className="section">
          <h2 className="text-3xl font-extrabold">{t.cta.title}</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register-hotel" className="btn-gold px-6 py-3 text-base">{t.cta.register}</Link>
            <Link href="/hotels" className="btn-outline border-white bg-white/10 px-6 py-3 text-base text-white hover:bg-white/20">{t.cta.explore}</Link>
          </div>
        </div>
      </section>

      {showMember && (
        <Modal title={t.member.title} onClose={() => setShowMember(false)}>
          <p className="text-sm text-muted">{t.member.body}</p>
          <button onClick={() => setShowMember(false)} className="btn-primary mt-5 w-full">{t.buttons.close}</button>
        </Modal>
      )}
    </div>
  );
}
