"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { Badge } from "@/components/Badge";
import { SmartImage } from "@/components/SmartImage";
import { bdt, nightsBetween, SERVICE_FEE_RATE, genId } from "@/lib/utils";
import type { Booking } from "@/lib/types";

function BookingInner() {
  const { id } = useParams<{ id: string }>();
  const sp = useSearchParams();
  const router = useRouter();
  const { hotels, addBooking, addCustomer, customers, ready } = useStore();
  const hotel = hotels.find((h) => h.id === id);

  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", nationality: "Bangladeshi", specialRequest: "",
    roomType: sp.get("roomType") || "",
    checkIn: sp.get("checkIn") || "",
    checkOut: sp.get("checkOut") || "",
    guests: Number(sp.get("guests")) || 2,
    paymentMethod: "Pay at Hotel",
  });
  const [confirmed, setConfirmed] = useState<Booking | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!ready) return <div className="section py-20 text-center text-muted">Loading...</div>;
  if (!hotel) return <div className="section py-20 text-center text-muted">Hotel not found. <Link href="/hotels" className="text-teal">Back to search</Link></div>;

  const room = hotel.roomTypes.find((r) => r.type === form.roomType) ?? hotel.roomTypes[0];
  const nights = nightsBetween(form.checkIn, form.checkOut) || 1;
  const roomPrice = room.price * nights;
  const serviceFee = Math.round(roomPrice * SERVICE_FEE_RATE);
  const total = roomPrice + serviceFee;

  const set = (k: string, v: string | number) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Valid email is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!form.checkIn) e.checkIn = "Check-in date required";
    if (!form.checkOut) e.checkOut = "Check-out date required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const confirm = () => {
    if (!validate()) return;
    const booking: Booking = {
      id: genId("BK"), hotelId: hotel.id, hotelName: hotel.name, location: hotel.location,
      travelerName: form.fullName, email: form.email, phone: form.phone, nationality: form.nationality,
      specialRequest: form.specialRequest, checkIn: form.checkIn, checkOut: form.checkOut, nights,
      roomType: room.type, guests: form.guests, status: "Pending", paymentStatus: form.paymentMethod === "Pay at Hotel" ? "Unpaid" : "Paid",
      paymentMethod: form.paymentMethod, roomPrice, serviceFee, totalPrice: total, createdAt: "2026-06-14",
    };
    addBooking(booking);
    if (!customers.some((c) => c.email === form.email && c.hotelId === hotel.id)) {
      addCustomer({
        id: genId("c"), hotelId: hotel.id, name: form.fullName, phone: form.phone, email: form.email,
        nationality: form.nationality, lastStay: form.checkIn, totalBookings: 1, notes: form.specialRequest || "—",
      });
    }
    setConfirmed(booking);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (confirmed) {
    return (
      <div className="section py-12">
        <div className="card mx-auto max-w-lg p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ok/10 text-ok">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-navy">Booking Confirmed</h1>
          <p className="mt-1 text-muted">Your booking request has been saved.</p>
          <div className="mt-6 rounded-lg bg-bg p-4 text-left text-sm">
            <Row k="Booking ID" v={confirmed.id} />
            <Row k="Hotel" v={confirmed.hotelName} />
            <Row k="Room" v={confirmed.roomType} />
            <Row k="Dates" v={`${confirmed.checkIn} → ${confirmed.checkOut} (${confirmed.nights} nights)`} />
            <Row k="Guest" v={confirmed.travelerName} />
            <Row k="Status" v={<Badge status={confirmed.status} />} />
            <Row k="Total" v={<strong className="text-navy">{bdt(confirmed.totalPrice)}</strong>} />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/traveler-dashboard" className="btn-primary">Go to My Bookings</Link>
            <Link href="/hotels" className="btn-outline">Book Another</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section py-8">
      <h1 className="text-3xl font-extrabold text-navy">Complete Your Booking</h1>
      <p className="mt-2 text-muted">{hotel.name} · {hotel.location}</p>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold text-navy">Traveler Information</h2>
              <Link href="/login" className="text-sm font-semibold text-teal hover:underline">Already have an account? Login</Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.fullName}>
                <input className="input" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Your name" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input className="input" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input className="input" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+880 ..." />
              </Field>
              <Field label="Nationality">
                <input className="input" value={form.nationality} onChange={(e) => set("nationality", e.target.value)} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Special request (optional)">
                  <textarea className="input" rows={2} value={form.specialRequest} onChange={(e) => set("specialRequest", e.target.value)} placeholder="Early check-in, sea view, etc." />
                </Field>
              </div>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="font-bold text-navy">Room & Dates</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Room type">
                <select className="input" value={room.type} onChange={(e) => set("roomType", e.target.value)}>
                  {hotel.roomTypes.map((rt) => <option key={rt.type} value={rt.type}>{rt.type} — {bdt(rt.price)}</option>)}
                </select>
              </Field>
              <Field label="Guests"><input type="number" min={1} className="input" value={form.guests} onChange={(e) => set("guests", Number(e.target.value))} /></Field>
              <Field label="Check-in" error={errors.checkIn}><input type="date" className="input" value={form.checkIn} onChange={(e) => set("checkIn", e.target.value)} /></Field>
              <Field label="Check-out" error={errors.checkOut}><input type="date" className="input" value={form.checkOut} onChange={(e) => set("checkOut", e.target.value)} /></Field>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="font-bold text-navy">Payment Method</h2>
            <p className="text-xs text-muted">Demo only — no real payment is processed.</p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {["Card Payment", "Mobile Banking", "Pay at Hotel"].map((m) => (
                <button key={m} onClick={() => set("paymentMethod", m)}
                  className={`rounded-lg border p-3 text-sm font-medium ${form.paymentMethod === m ? "border-teal bg-teal/10 text-teal" : "border-border text-ink"}`}>
                  {m}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Summary */}
        <div>
          <div className="card sticky top-20 p-5">
            <h2 className="font-bold text-navy">Booking Summary</h2>
            <SmartImage src={hotel.images[0]} alt={hotel.name} label={hotel.location} className="mt-3 h-32 w-full rounded-lg" />
            <p className="mt-3 font-semibold text-navy">{hotel.name}</p>
            <p className="text-sm text-muted">{hotel.location} · {room.type}</p>
            <div className="mt-4 rounded-lg bg-bg p-3 text-sm">
              <div className="flex justify-between"><span className="text-muted">{bdt(room.price)} × {nights} night(s)</span><span>{bdt(roomPrice)}</span></div>
              <div className="flex justify-between"><span className="text-muted">Service fee (8%)</span><span>{bdt(serviceFee)}</span></div>
              <div className="mt-2 flex justify-between border-t border-border pt-2"><span className="font-bold text-navy">Total</span><span className="font-extrabold text-navy">{bdt(total)}</span></div>
            </div>
            <button onClick={confirm} className="btn-primary mt-4 w-full py-3">Confirm Booking</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return <div className="flex justify-between py-1"><span className="text-muted">{k}</span><span className="text-ink">{v}</span></div>;
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="section py-20 text-center text-muted">Loading...</div>}>
      <BookingInner />
    </Suspense>
  );
}
