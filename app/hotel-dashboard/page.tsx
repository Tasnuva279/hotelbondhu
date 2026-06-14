"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { DashboardShell, HOTEL_NAV, StatCard } from "@/components/DashboardShell";
import { Badge } from "@/components/Badge";
import { bdt } from "@/lib/utils";

export default function HotelOverview() {
  const { rooms, bookings, reviews, hotels, activeHotelId, setActiveHotelId, ready } = useStore();
  const { t } = useI18n();
  const myHotels = hotels.filter((h) => !h.pending);
  const hotel = hotels.find((h) => h.id === activeHotelId) ?? myHotels[0];

  const hotelRooms = rooms.filter((r) => r.hotelId === activeHotelId);
  const hotelBookings = bookings.filter((b) => b.hotelId === activeHotelId);
  const total = hotelRooms.length;
  const available = hotelRooms.filter((r) => r.status === "Available").length;
  const occupied = hotelRooms.filter((r) => r.status === "Occupied").length;
  const occupancy = total ? Math.round((occupied / total) * 100) : 0;
  const todayBookings = hotelBookings.filter((b) => b.createdAt === "2026-06-14").length;
  const revenue = hotelBookings.filter((b) => b.status !== "Cancelled").reduce((s, b) => s + b.totalPrice, 0);
  const pending = hotelBookings.filter((b) => b.status === "Pending").length;
  const hotelReviews = reviews.filter((r) => r.hotelId === activeHotelId);

  const monthlyTrend = [62, 70, 58, 75, 80, occupancy || 65];
  const sources = [{ k: "Direct", v: 45 }, { k: "Marketplace", v: 35 }, { k: "Walk-in", v: 20 }];

  return (
    <DashboardShell title={t.dash.hotelDashboard} subtitle={hotel ? hotel.name : t.dash.manageProperty} nav={HOTEL_NAV}>
      {!ready ? <p className="text-muted">{t.common.loading}</p> : (
        <>
          <div className="mb-6 flex items-center gap-3">
            <label className="text-sm font-medium text-ink">{t.dash.property}:</label>
            <select className="input max-w-xs" value={activeHotelId} onChange={(e) => setActiveHotelId(e.target.value)}>
              {myHotels.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label={t.dash.totalRooms} value={String(total)} accent="navy" />
            <StatCard label={t.dash.availableRooms} value={String(available)} accent="green" />
            <StatCard label={t.dash.occupiedRooms} value={String(occupied)} accent="info" />
            <StatCard label={t.dash.todayBookings} value={String(todayBookings)} accent="teal" />
            <StatCard label={t.dash.monthlyRevenue} value={bdt(revenue)} accent="gold" />
            <StatCard label={t.dash.occupancyRate} value={`${occupancy}%`} accent="teal" />
            <StatCard label={t.dash.pendingReservations} value={String(pending)} accent="navy" />
            <StatCard label={t.dash.customerReviews} value={String(hotelReviews.length)} accent="green" />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="card p-5">
              <h3 className="font-bold text-navy">{t.dash.occupancyTrend}</h3>
              <div className="mt-4 flex h-40 items-end gap-3">
                {monthlyTrend.map((v, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div className="w-full rounded-t bg-teal" style={{ height: `${v}%` }} />
                    <span className="text-xs text-muted">M{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-5">
              <h3 className="font-bold text-navy">{t.dash.bookingSource}</h3>
              <div className="mt-4 space-y-3">
                {sources.map((s) => (
                  <div key={s.k}>
                    <div className="flex justify-between text-sm"><span className="text-ink">{s.k}</span><span className="text-muted">{s.v}%</span></div>
                    <div className="mt-1 h-2 rounded-full bg-bg"><div className="h-2 rounded-full bg-gold" style={{ width: `${s.v}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="card p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-navy">{t.dash.pendingReservations}</h3>
                <Link href="/hotel-dashboard/bookings" className="text-sm text-teal">{t.buttons.viewAll} →</Link>
              </div>
              <div className="mt-3 space-y-2">
                {hotelBookings.filter((b) => b.status === "Pending").slice(0, 4).map((b) => (
                  <div key={b.id} className="flex items-center justify-between rounded-lg bg-bg p-3 text-sm">
                    <div><p className="font-medium text-ink">{b.travelerName}</p><p className="text-xs text-muted">{b.roomType} · {b.checkIn}</p></div>
                    <Badge status={b.status} />
                  </div>
                ))}
                {hotelBookings.filter((b) => b.status === "Pending").length === 0 && <p className="text-sm text-muted">No pending reservations.</p>}
              </div>
            </div>
            <div className="card p-5">
              <h3 className="font-bold text-navy">{t.dash.quickActions}</h3>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link href="/hotel-dashboard/rooms" className="btn-outline">Update Rooms</Link>
                <Link href="/hotel-dashboard/bookings" className="btn-outline">Confirm Bookings</Link>
                <Link href="/hotel-dashboard/customers" className="btn-outline">Add Guest</Link>
                <Link href="/hotel-dashboard/analytics" className="btn-outline">View Analytics</Link>
              </div>
            </div>
          </div>
        </>
      )}
    </DashboardShell>
  );
}
