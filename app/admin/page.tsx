"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { DashboardShell, ADMIN_NAV, StatCard } from "@/components/DashboardShell";
import { Badge } from "@/components/Badge";
import { bdt, SERVICE_FEE_RATE } from "@/lib/utils";
import { SUBSCRIPTION_PLANS } from "@/lib/seed";

function AdminInner() {
  const sp = useSearchParams();
  const tab = sp.get("tab") || "overview";
  const { hotels, bookings, customers, support, updateHotel, ready } = useStore();
  const { t } = useI18n();

  const verified = hotels.filter((h) => h.verified);
  const pending = hotels.filter((h) => h.pending && !h.verified);
  const activeBookings = bookings.filter((b) => b.status !== "Cancelled");
  const commissionRevenue = activeBookings.reduce((s, b) => s + b.serviceFee, 0);
  const subscriptionRevenue = verified.length * SUBSCRIPTION_PLANS[1].price;
  const platformRevenue = commissionRevenue + subscriptionRevenue;

  const approve = (id: string) => updateHotel(id, { verified: true, pending: false, rating: 4.0, reviewCount: 0 });
  const reject = (id: string) => updateHotel(id, { pending: false, verified: false });

  return (
    <DashboardShell title={t.dash.adminTitle} subtitle={t.dash.adminSub} nav={ADMIN_NAV}>
      {!ready ? <p className="text-muted">{t.common.loading}</p> : (
        <>
          {(tab === "overview" || tab === "revenue") && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <StatCard label={t.dash.totalHotels} value={String(hotels.length)} accent="navy" />
              <StatCard label={t.dash.verifiedHotels} value={String(verified.length)} accent="green" />
              <StatCard label={t.dash.totalBookings} value={String(bookings.length)} accent="info" />
              <StatCard label={t.dash.totalTravelers} value={String(customers.length)} accent="teal" />
              <StatCard label={t.dash.platformRevenue} value={bdt(platformRevenue)} accent="gold" />
              <StatCard label={t.dash.commissionRevenue} value={bdt(commissionRevenue)} accent="teal" />
              <StatCard label={t.dash.subscriptionRevenue} value={bdt(subscriptionRevenue)} accent="navy" />
              <StatCard label={t.dash.pendingVerification} value={String(pending.length)} accent="navy" />
            </div>
          )}

          {tab === "revenue" && (
            <div className="mt-6 card p-6">
              <h3 className="font-bold text-navy">Revenue Streams</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg bg-bg p-4">
                  <p className="font-semibold text-navy">1. Hotel SaaS Subscriptions</p>
                  <p className="mt-1 text-sm text-muted">Basic {bdt(1500)} · Standard {bdt(3000)} · Premium {bdt(6000)} per month</p>
                  <p className="mt-2 text-lg font-extrabold text-teal">{bdt(subscriptionRevenue)}/mo</p>
                </div>
                <div className="rounded-lg bg-bg p-4">
                  <p className="font-semibold text-navy">2. Booking Commission</p>
                  <p className="mt-1 text-sm text-muted">{SERVICE_FEE_RATE * 100}% per successful booking (range 5–10%)</p>
                  <p className="mt-2 text-lg font-extrabold text-teal">{bdt(commissionRevenue)}</p>
                </div>
              </div>
            </div>
          )}

          {(tab === "overview" || tab === "verification" || tab === "hotels") && (
            <div className="mt-6 card p-5">
              <h3 className="font-bold text-navy">Hotel Verification Queue</h3>
              <div className="mt-3 space-y-3">
                {pending.length === 0 && <p className="text-sm text-muted">No hotels awaiting verification.</p>}
                {pending.map((h) => (
                  <div key={h.id} className="flex flex-col gap-3 rounded-lg bg-bg p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-navy">{h.name}</p>
                      <p className="text-sm text-muted">{h.location} · {h.hotelType} · {h.totalRooms} rooms · Owner: {h.ownerName}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge status="Pending" />
                      <button onClick={() => approve(h.id)} className="btn-primary px-3 py-1.5 text-sm">Approve Hotel</button>
                      <button onClick={() => reject(h.id)} className="btn-ghost px-3 py-1.5 text-sm text-danger">Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "hotels" && (
            <div className="mt-6 card overflow-x-auto p-0">
              <table className="w-full text-sm">
                <thead className="bg-bg text-left text-xs uppercase text-muted"><tr><Th>Hotel</Th><Th>Location</Th><Th>Type</Th><Th>Rating</Th><Th>Status</Th></tr></thead>
                <tbody>
                  {hotels.map((h) => (
                    <tr key={h.id} className="border-t border-border">
                      <Td className="font-semibold text-navy">{h.name}</Td><Td>{h.location}</Td><Td>{h.hotelType}</Td><Td>{h.rating || "—"}</Td>
                      <Td><Badge status={h.verified ? "Verified" : "Pending"} /></Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(tab === "overview" || tab === "bookings") && (
            <div className="mt-6 card overflow-x-auto p-0">
              <div className="flex items-center justify-between p-5 pb-3"><h3 className="font-bold text-navy">Recent Bookings</h3></div>
              <table className="w-full text-sm">
                <thead className="bg-bg text-left text-xs uppercase text-muted"><tr><Th>ID</Th><Th>Guest</Th><Th>Hotel</Th><Th>Dates</Th><Th>Status</Th><Th>Total</Th></tr></thead>
                <tbody>
                  {bookings.slice(0, 8).map((b) => (
                    <tr key={b.id} className="border-t border-border">
                      <Td className="font-semibold text-navy">{b.id}</Td><Td>{b.travelerName}</Td><Td>{b.hotelName}</Td>
                      <Td>{b.checkIn} → {b.checkOut}</Td><Td><Badge status={b.status} /></Td><Td>{bdt(b.totalPrice)}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(tab === "overview" || tab === "support") && (
            <div className="mt-6 card p-5">
              <h3 className="font-bold text-navy">Support Requests</h3>
              <div className="mt-3 space-y-2">
                {support.length === 0 && <p className="text-sm text-muted">No support requests.</p>}
                {support.map((s) => (
                  <div key={s.id} className="rounded-lg bg-bg p-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-ink">{s.name} <span className="text-muted">({s.userType})</span></span>
                      <span className="text-xs text-muted">{s.date}</span>
                    </div>
                    <p className="mt-1 text-muted">{s.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </DashboardShell>
  );
}

const Th = ({ children }: { children: React.ReactNode }) => <th className="px-4 py-3 font-semibold">{children}</th>;
const Td = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <td className={`px-4 py-3 ${className}`}>{children}</td>;

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="section py-20 text-center text-muted">Loading...</div>}>
      <AdminInner />
    </Suspense>
  );
}
