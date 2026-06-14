"use client";

import React from "react";
import { useStore } from "@/lib/store";
import { DashboardShell, HOTEL_NAV, StatCard } from "@/components/DashboardShell";
import { bdt } from "@/lib/utils";

export default function AnalyticsPage() {
  const { rooms, bookings, activeHotelId, ready } = useStore();
  const hotelRooms = rooms.filter((r) => r.hotelId === activeHotelId);
  const hotelBookings = bookings.filter((b) => b.hotelId === activeHotelId);
  const active = hotelBookings.filter((b) => b.status !== "Cancelled");

  const occupied = hotelRooms.filter((r) => r.status === "Occupied").length;
  const occupancy = hotelRooms.length ? Math.round((occupied / hotelRooms.length) * 100) : 0;
  const revenue = active.reduce((s, b) => s + b.totalPrice, 0);
  const adr = active.length ? Math.round(active.reduce((s, b) => s + b.roomPrice / b.nights, 0) / active.length) : 0;
  const cancelled = hotelBookings.filter((b) => b.status === "Cancelled").length;
  const cancelRate = hotelBookings.length ? Math.round((cancelled / hotelBookings.length) * 100) : 0;

  const byType: Record<string, number> = {};
  active.forEach((b) => { byType[b.roomType] = (byType[b.roomType] || 0) + 1; });
  const topType = Object.entries(byType).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";

  const revByMonth = [
    { m: "Jan", v: 60 }, { m: "Feb", v: 72 }, { m: "Mar", v: 55 },
    { m: "Apr", v: 85 }, { m: "May", v: 90 }, { m: "Jun", v: 78 },
  ];
  const demand = [
    { k: "Cox's Bazar", v: 90 }, { k: "Sylhet", v: 65 }, { k: "Bandarban", v: 80 },
    { k: "Dhaka", v: 70 }, { k: "Rangamati", v: 55 }, { k: "Khulna", v: 45 },
  ];

  return (
    <DashboardShell title="Business Analytics" subtitle="Understand your hotel's performance" nav={HOTEL_NAV}>
      {!ready ? <p className="text-muted">Loading...</p> : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            <StatCard label="Occupancy Rate" value={`${occupancy}%`} accent="teal" />
            <StatCard label="Monthly Revenue" value={bdt(revenue)} accent="gold" />
            <StatCard label="Average Daily Rate" value={bdt(adr)} accent="navy" />
            <StatCard label="Total Bookings" value={String(hotelBookings.length)} accent="info" />
            <StatCard label="Cancellation Rate" value={`${cancelRate}%`} accent="navy" />
            <StatCard label="Most Booked Room" value={topType} accent="green" />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="card p-5">
              <h3 className="font-bold text-navy">Monthly Revenue Trend</h3>
              <div className="mt-4 flex h-44 items-end gap-3">
                {revByMonth.map((r) => (
                  <div key={r.m} className="flex flex-1 flex-col items-center gap-1">
                    <div className="w-full rounded-t bg-gold" style={{ height: `${r.v}%` }} />
                    <span className="text-xs text-muted">{r.m}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-5">
              <h3 className="font-bold text-navy">Demand by Destination / Season</h3>
              <p className="text-xs text-muted">Sample seasonal demand index</p>
              <div className="mt-4 space-y-3">
                {demand.map((d) => (
                  <div key={d.k}>
                    <div className="flex justify-between text-sm"><span className="text-ink">{d.k}</span><span className="text-muted">{d.v}</span></div>
                    <div className="mt-1 h-2 rounded-full bg-bg"><div className="h-2 rounded-full bg-teal" style={{ width: `${d.v}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 card p-5">
            <h3 className="font-bold text-navy">Bookings by Room Type</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Object.entries(byType).length === 0 && <p className="text-sm text-muted">No booking data yet.</p>}
              {Object.entries(byType).map(([k, v]) => (
                <div key={k} className="rounded-lg bg-bg p-4 text-center">
                  <p className="text-2xl font-extrabold text-teal">{v}</p>
                  <p className="text-xs text-muted">{k}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </DashboardShell>
  );
}
