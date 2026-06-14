"use client";

import React, { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { DashboardShell, HOTEL_NAV } from "@/components/DashboardShell";
import { Badge } from "@/components/Badge";
import { bdt } from "@/lib/utils";
import type { Booking, BookingStatus } from "@/lib/types";

const STATUSES: BookingStatus[] = ["Pending", "Confirmed", "Checked-in", "Checked-out", "Cancelled"];

export default function BookingsPage() {
  const { bookings, activeHotelId, updateBooking, ready } = useStore();
  const [filter, setFilter] = useState("");
  const [detail, setDetail] = useState<Booking | null>(null);

  const list = useMemo(() => bookings
    .filter((b) => b.hotelId === activeHotelId)
    .filter((b) => (filter ? b.status === filter : true)),
    [bookings, activeHotelId, filter]);

  const action = (b: Booking) => {
    switch (b.status) {
      case "Pending": return { label: "Confirm Reservation", next: "Confirmed" as BookingStatus, pay: true };
      case "Confirmed": return { label: "Mark as Checked-in", next: "Checked-in" as BookingStatus };
      case "Checked-in": return { label: "Mark as Checked-out", next: "Checked-out" as BookingStatus };
      default: return null;
    }
  };

  return (
    <DashboardShell title="Reservation Management" subtitle="Confirm, check-in and manage guest bookings" nav={HOTEL_NAV}>
      {!ready ? <p className="text-muted">Loading...</p> : (
        <>
          <div className="mb-4 flex flex-wrap gap-2">
            <button onClick={() => setFilter("")} className={`rounded-lg border px-3 py-1.5 text-sm ${filter === "" ? "border-teal bg-teal/10 text-teal" : "border-border text-ink"}`}>All</button>
            {STATUSES.map((s) => (
              <button key={s} onClick={() => setFilter(s)} className={`rounded-lg border px-3 py-1.5 text-sm ${filter === s ? "border-teal bg-teal/10 text-teal" : "border-border text-ink"}`}>{s}</button>
            ))}
          </div>

          <div className="card hidden overflow-x-auto lg:block">
            <table className="w-full text-sm">
              <thead className="bg-bg text-left text-xs uppercase text-muted">
                <tr><Th>Booking ID</Th><Th>Guest</Th><Th>Room</Th><Th>Check-in</Th><Th>Check-out</Th><Th>Guests</Th><Th>Status</Th><Th>Payment</Th><Th>Action</Th></tr>
              </thead>
              <tbody>
                {list.map((b) => {
                  const a = action(b);
                  return (
                    <tr key={b.id} className="border-t border-border">
                      <Td className="font-semibold text-navy">{b.id}</Td>
                      <Td>{b.travelerName}</Td>
                      <Td>{b.roomType}</Td>
                      <Td>{b.checkIn}</Td>
                      <Td>{b.checkOut}</Td>
                      <Td>{b.guests}</Td>
                      <Td><Badge status={b.status} /></Td>
                      <Td><Badge status={b.paymentStatus} /></Td>
                      <Td>
                        <div className="flex flex-wrap gap-2">
                          {a && <button onClick={() => updateBooking(b.id, { status: a.next, ...(a.pay ? { paymentStatus: "Paid" } : {}) })} className="text-teal hover:underline">{a.label}</button>}
                          {b.status !== "Cancelled" && b.status !== "Checked-out" && <button onClick={() => updateBooking(b.id, { status: "Cancelled" })} className="text-danger hover:underline">Cancel</button>}
                          <button onClick={() => setDetail(b)} className="text-muted hover:underline">View</button>
                        </div>
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {list.length === 0 && <p className="p-6 text-center text-muted">No reservations found.</p>}
          </div>

          {/* Mobile */}
          <div className="space-y-3 lg:hidden">
            {list.map((b) => {
              const a = action(b);
              return (
                <div key={b.id} className="card p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-navy">{b.id}</span>
                    <Badge status={b.status} />
                  </div>
                  <p className="mt-1 text-sm text-ink">{b.travelerName} · {b.roomType}</p>
                  <p className="text-xs text-muted">{b.checkIn} → {b.checkOut} · {b.guests} guests · {bdt(b.totalPrice)}</p>
                  <div className="mt-2"><Badge status={b.paymentStatus} /></div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {a && <button onClick={() => updateBooking(b.id, { status: a.next, ...(a.pay ? { paymentStatus: "Paid" } : {}) })} className="btn-primary px-3 py-1.5 text-xs">{a.label}</button>}
                    {b.status !== "Cancelled" && b.status !== "Checked-out" && <button onClick={() => updateBooking(b.id, { status: "Cancelled" })} className="btn-ghost px-3 py-1.5 text-xs text-danger">Cancel</button>}
                    <button onClick={() => setDetail(b)} className="btn-outline px-3 py-1.5 text-xs">View</button>
                  </div>
                </div>
              );
            })}
            {list.length === 0 && <p className="card p-6 text-center text-muted">No reservations found.</p>}
          </div>
        </>
      )}

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4" onClick={() => setDetail(null)}>
          <div className="card w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy">Booking {detail.id}</h3>
              <Badge status={detail.status} />
            </div>
            <div className="mt-4 space-y-1 text-sm">
              <Row k="Guest" v={detail.travelerName} /><Row k="Email" v={detail.email} /><Row k="Phone" v={detail.phone} />
              <Row k="Nationality" v={detail.nationality} /><Row k="Room" v={detail.roomType} /><Row k="Guests" v={String(detail.guests)} />
              <Row k="Stay" v={`${detail.checkIn} → ${detail.checkOut} (${detail.nights} nights)`} />
              <Row k="Payment" v={`${detail.paymentMethod} · ${detail.paymentStatus}`} />
              <Row k="Special request" v={detail.specialRequest || "—"} />
              <Row k="Total" v={bdt(detail.totalPrice)} />
            </div>
            <button onClick={() => setDetail(null)} className="btn-outline mt-6 w-full">Close</button>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

const Th = ({ children }: { children: React.ReactNode }) => <th className="px-4 py-3 font-semibold">{children}</th>;
const Td = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <td className={`px-4 py-3 ${className}`}>{children}</td>;
const Row = ({ k, v }: { k: string; v: string }) => <div className="flex justify-between gap-4"><span className="text-muted">{k}</span><span className="text-right font-medium text-ink">{v}</span></div>;
