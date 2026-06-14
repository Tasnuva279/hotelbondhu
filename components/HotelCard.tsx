"use client";

import React from "react";
import Link from "next/link";
import type { Hotel } from "@/lib/types";
import { Badge } from "./Badge";
import { Stars } from "./Stars";
import { SmartImage } from "./SmartImage";
import { bdt } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

export function HotelCard({ hotel }: { hotel: Hotel }) {
  const { t } = useI18n();
  return (
    <div className="card group flex flex-col overflow-hidden transition hover:shadow-lift">
      <div className="relative h-48 w-full">
        <SmartImage src={hotel.images[0]} alt={hotel.name} label={hotel.location} className="h-48 w-full" imgClassName="transition group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex gap-2">
          {hotel.verified && <Badge status="Verified" />}
        </div>
        <div className="absolute right-3 top-3 rounded-lg bg-white/95 px-2 py-1 text-xs font-semibold text-tgreen">
          {hotel.availableRooms} {t.hotelsPage.roomsLeft}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-bold text-navy">{hotel.name}</h3>
        <div className="mt-1 flex items-center gap-1.5 text-sm text-muted">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
          {hotel.location}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Stars rating={hotel.rating} />
          <span className="text-sm font-semibold text-ink">{hotel.rating.toFixed(1)}</span>
          <span className="text-xs text-muted">({hotel.reviewCount})</span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{hotel.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {hotel.amenities.slice(0, 3).map((a) => (
            <span key={a} className="rounded-md bg-bg px-2 py-0.5 text-xs text-muted">{a}</span>
          ))}
          {hotel.amenities.length > 3 && <span className="rounded-md bg-bg px-2 py-0.5 text-xs text-muted">+{hotel.amenities.length - 3}</span>}
        </div>
        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <span className="text-xs text-muted">{t.partners.from}</span>
            <p className="text-lg font-extrabold text-navy">{bdt(hotel.startingPrice)}</p>
            <span className="text-xs text-muted">{t.partners.perNight}</span>
          </div>
          <div className="flex gap-2">
            <Link href={`/hotels/${hotel.id}`} className="btn-outline">{t.buttons.viewDetails}</Link>
            <Link href={`/booking/${hotel.id}`} className="btn-primary">{t.buttons.bookNow}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
