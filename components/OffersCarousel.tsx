"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { SmartImage } from "./SmartImage";
import { useI18n } from "@/lib/i18n";

const IMG = (q: string) => `https://images.unsplash.com/${q}?auto=format&fit=crop&w=1400&q=70`;

export function OffersCarousel() {
  const { t } = useI18n();
  const slides = [
    { title: t.offers.o1t, location: t.offers.o1l, offer: t.offers.o1o, benefit: t.offers.o1b, img: IMG("photo-1507525428034-b723cf961d3e"), href: "/hotels/h1" },
    { title: t.offers.o2t, location: t.offers.o2l, offer: t.offers.o2o, benefit: t.offers.o2b, img: IMG("photo-1582719478250-c89cae4dc85b"), href: "/hotels/h2" },
    { title: t.offers.o3t, location: t.offers.o3l, offer: t.offers.o3o, benefit: t.offers.o3b, img: IMG("photo-1464822759023-fed622ff2c3b"), href: "/hotels/h3" },
  ];
  const [i, setI] = useState(0);
  const n = slides.length;
  const go = useCallback((d: number) => setI((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % n), 5000);
    return () => clearInterval(id);
  }, [n]);

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-card">
      <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, idx) => (
          <div key={idx} className="relative min-w-full">
            <SmartImage src={s.img} alt={s.title} label={s.location} className="h-72 w-full sm:h-96" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center gap-3 p-6 sm:p-12">
              <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">{s.location}</span>
              <h3 className="max-w-md text-2xl font-extrabold text-white sm:text-3xl">{s.title}</h3>
              <p className="max-w-md text-lg font-semibold text-gold">{s.offer}</p>
              <p className="max-w-md text-sm text-white/85">{s.benefit}</p>
              <Link href={s.href} className="btn-gold w-fit">{t.buttons.viewOffer}</Link>
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => go(-1)} aria-label={t.buttons.prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-navy shadow hover:bg-white">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button onClick={() => go(1)} aria-label={t.buttons.next}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-navy shadow hover:bg-white">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, idx) => (
          <button key={idx} onClick={() => setI(idx)} aria-label={`Slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${i === idx ? "w-7 bg-gold" : "w-2.5 bg-white/60"}`} />
        ))}
      </div>
    </div>
  );
}
