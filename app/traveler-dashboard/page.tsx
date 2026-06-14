"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { Badge } from "@/components/Badge";
import { bdt } from "@/lib/utils";
import { SEED_DESTINATIONS } from "@/lib/seed";

export default function TravelerDashboard() {
  const { bookings, updateBooking, hotels, ready } = useStore();
  const { t } = useI18n();

  const today = "2026-06-14";
  const active = bookings.filter((b) => b.status !== "Cancelled" && b.checkOut >= today);
  const past = bookings.filter((b) => b.status === "Cancelled" || b.checkOut < today);
  const saved = hotels.filter((h) => h.verified).slice(0, 3);

  return (
    <div className="section py-8">
      <h1 className="text-3xl font-extrabold text-navy">{t.dash.travelerTitle}</h1>
      <p className="mt-2 text-muted">{t.dash.travelerSub}</p>

      {!ready ? (
        <p className="mt-8 text-muted">{t.common.loading}</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <Section title={t.dash.upcoming} count={active.length}>
              {active.length === 0 && <Empty text={t.dash.noUpcoming} />}
              {active.map((b) => (
                <BookingCard key={b.id} b={b} onCancel={() => updateBooking(b.id, { status: "Cancelled" })} t={t} />
              ))}
            </Section>

            <Section title={t.dash.past} count={past.length}>
              {past.length === 0 && <Empty text={t.dash.noUpcoming} />}
              {past.map((b) => <BookingCard key={b.id} b={b} t={t} />)}
            </Section>
          </div>

          <div className="space-y-8">
            <Section title={t.dash.savedHotels} count={saved.length}>
              {saved.map((h) => (
                <Link key={h.id} href={`/hotels/${h.id}`} className="card flex items-center gap-3 p-3 hover:shadow-lift">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={h.images[0]} alt={h.name} className="h-14 w-14 rounded-lg object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-navy">{h.name}</p>
                    <p className="text-xs text-muted">{h.location} · {bdt(h.startingPrice)}</p>
                  </div>
                </Link>
              ))}
            </Section>

            <div className="card p-5">
              <h3 className="font-bold text-navy">{t.dash.destinationTips}</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {SEED_DESTINATIONS.slice(0, 3).map((d) => (
                  <li key={d.id}><strong className="text-ink">{d.name}:</strong> {d.bestFor}</li>
                ))}
              </ul>
              <Link href="/destinations" className="mt-3 inline-block text-sm text-teal">Explore destinations →</Link>
            </div>

            <div className="card bg-sand p-5">
              <h3 className="font-bold text-navy">{t.dash.needHelp}</h3>
              <p className="mt-1 text-sm text-muted">{t.trust.support}</p>
              <Link href="/support" className="btn-outline mt-3">{t.buttons.contactSales}</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <h2 className="text-lg font-bold text-navy">{title}</h2>
        <span className="rounded-full bg-bg px-2 py-0.5 text-xs font-semibold text-muted">{count}</span>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <div className="card p-6 text-center text-sm text-muted">{text}</div>;
}

function BookingCard({ b, onCancel, t }: { b: any; onCancel?: () => void; t: any }) {
  return (
    <div className="card p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-navy">{b.hotelName}</p>
          <p className="text-sm text-muted">{b.location} · {b.roomType}</p>
        </div>
        <Badge status={b.status} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        <Meta k={t.hotelsPage.checkIn} v={b.checkIn} />
        <Meta k={t.hotelsPage.checkOut} v={b.checkOut} />
        <Meta k="ID" v={b.id} />
        <Meta k="Total" v={bdt(b.totalPrice)} />
      </div>
      <div className="mt-4 flex gap-2">
        <Link href={`/hotels/${b.hotelId}`} className="btn-outline">{t.buttons.viewDetails}</Link>
        {onCancel && b.status !== "Cancelled" && (
          <button onClick={onCancel} className="btn-ghost text-danger">{t.buttons.cancel}</button>
        )}
      </div>
    </div>
  );
}
function Meta({ k, v }: { k: string; v: string }) {
  return <div><p className="text-xs text-muted">{k}</p><p className="font-medium text-ink">{v}</p></div>;
}
