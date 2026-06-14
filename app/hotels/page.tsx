"use client";

import React, { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { HotelCard } from "@/components/HotelCard";
import { DESTINATIONS_LIST, HOTEL_TYPES } from "@/lib/seed";

export default function HotelsPage() {
  const { hotels, ready } = useStore();
  const { t } = useI18n();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [maxPrice, setMaxPrice] = useState(8000);
  const [type, setType] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const results = useMemo(() => {
    return hotels
      .filter((h) => h.verified)
      .filter((h) => (destination ? h.location === destination : true))
      .filter((h) => h.startingPrice <= maxPrice)
      .filter((h) => (type ? h.hotelType === type : true))
      .filter((h) => h.rating >= minRating)
      .filter((h) => (onlyAvailable ? h.availableRooms > 0 : true));
  }, [hotels, destination, maxPrice, type, minRating, onlyAvailable]);

  return (
    <div className="section py-8">
      <h1 className="text-3xl font-extrabold text-navy">{t.hotelsPage.title}</h1>
      <p className="mt-2 text-muted">{t.hotelsPage.subtitle}</p>

      <div className="mt-6 flex flex-col gap-6 lg:flex-row">
        {/* Filters */}
        <aside className="w-full shrink-0 lg:w-72">
          <div className="card sticky top-20 p-5">
            <h2 className="font-bold text-navy">{t.hotelsPage.filters}</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="label">{t.hotelsPage.destination}</label>
                <select className="input" value={destination} onChange={(e) => setDestination(e.target.value)}>
                  <option value="">{t.hotelsPage.allDestinations}</option>
                  {DESTINATIONS_LIST.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div><label className="label">{t.hotelsPage.checkIn}</label><input type="date" className="input" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} /></div>
                <div><label className="label">{t.hotelsPage.checkOut}</label><input type="date" className="input" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} /></div>
              </div>
              <div>
                <label className="label">{t.hotelsPage.guests}</label>
                <input type="number" min={1} className="input" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
              </div>
              <div>
                <label className="label">{t.hotelsPage.maxPrice}: BDT {maxPrice.toLocaleString()}</label>
                <input type="range" min={2000} max={8000} step={500} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-teal" />
              </div>
              <div>
                <label className="label">{t.hotelsPage.hotelType}</label>
                <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="">{t.hotelsPage.allTypes}</option>
                  {HOTEL_TYPES.map((ht) => <option key={ht} value={ht}>{ht}</option>)}
                </select>
              </div>
              <div>
                <label className="label">{t.hotelsPage.minRating}</label>
                <select className="input" value={minRating} onChange={(e) => setMinRating(Number(e.target.value))}>
                  <option value={0}>{t.hotelsPage.anyRating}</option>
                  <option value={4}>4.0+</option>
                  <option value={4.5}>4.5+</option>
                </select>
              </div>
              <label className="flex items-center gap-2 text-sm text-ink">
                <input type="checkbox" checked={onlyAvailable} onChange={(e) => setOnlyAvailable(e.target.checked)} className="h-4 w-4 accent-teal" />
                {t.hotelsPage.onlyAvailable}
              </label>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="min-w-0 flex-1">
          <p className="mb-4 text-sm text-muted">{ready ? `${results.length} ${t.hotelsPage.found}` : t.hotelsPage.loading}</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((h) => <HotelCard key={h.id} hotel={h} />)}
          </div>
          {ready && results.length === 0 && (
            <div className="card p-10 text-center text-muted">{t.hotelsPage.none}</div>
          )}
        </div>
      </div>
    </div>
  );
}
