"use client";

import React, { useRef } from "react";
import Link from "next/link";
import type { Hotel } from "@/lib/types";
import { SmartImage } from "./SmartImage";
import { Badge } from "./Badge";
import { Stars } from "./Stars";
import { bdt } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

export function PartnersCarousel({ hotels }: { hotels: Hotel[] }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div ref={ref} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {hotels.map((h) => (
          <div key={h.id} className="card flex w-[280px] shrink-0 snap-start flex-col overflow-hidden sm:w-[320px]">
            <div className="relative h-44">
              <SmartImage src={h.images[0]} alt={h.name} label={h.location} className="h-44 w-full" />
              <div className="absolute left-3 top-3"><Badge status="Verified" label={t.partners.badge} /></div>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-bold text-navy">{h.name}</h3>
              <p className="mt-0.5 text-sm text-muted">{h.location}</p>
              <div className="mt-1.5 flex items-center gap-1.5"><Stars rating={h.rating} /><span className="text-xs text-muted">{h.rating.toFixed(1)}</span></div>
              {h.benefit && (
                <p className="mt-2 rounded-lg bg-sand px-2.5 py-1.5 text-xs font-medium text-tgreen">{t.partners.benefit}: {h.benefit}</p>
              )}
              <div className="mt-3">
                <span className="text-xs text-muted">{t.partners.from}</span>
                <p className="text-lg font-extrabold text-navy">{bdt(h.startingPrice)} <span className="text-xs font-normal text-muted">/ {t.partners.perNight}</span></p>
              </div>
              <div className="mt-auto flex gap-2 pt-3">
                <Link href={`/hotels/${h.id}`} className="btn-outline flex-1">{t.buttons.viewDetails}</Link>
                <Link href={`/booking/${h.id}`} className="btn-primary flex-1">{t.buttons.bookNow}</Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex justify-end gap-2">
        <button onClick={() => scroll(-1)} aria-label={t.buttons.prev} className="rounded-full border-2 border-teal p-2 text-teal hover:bg-teal/10">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button onClick={() => scroll(1)} aria-label={t.buttons.next} className="rounded-full border-2 border-teal p-2 text-teal hover:bg-teal/10">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>
    </div>
  );
}
