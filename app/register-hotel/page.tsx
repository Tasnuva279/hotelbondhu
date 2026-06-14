"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { HOTEL_TYPES, DESTINATIONS_LIST, SUBSCRIPTION_PLANS } from "@/lib/seed";
import { bdt, genId } from "@/lib/utils";
import type { Hotel } from "@/lib/types";

const AMENITY_OPTIONS = ["Wi-Fi", "AC", "Restaurant", "Parking", "Room Service", "Sea View", "Hill View", "Lake View", "Gym", "Conference Room", "Airport Shuttle", "Garden"];

export default function RegisterHotelPage() {
  const router = useRouter();
  const { addHotel, setActiveHotelId, setRole } = useStore();
  const [f, setF] = useState({
    name: "", ownerName: "", phone: "", email: "", location: DESTINATIONS_LIST[0],
    hotelType: HOTEL_TYPES[0], rooms: 10, startingPrice: 3000, description: "", plan: "Standard",
  });
  const [amenities, setAmenities] = useState<string[]>(["Wi-Fi", "AC"]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: string, v: string | number) => setF((s) => ({ ...s, [k]: v }));

  const toggle = (a: string) => setAmenities((p) => p.includes(a) ? p.filter((x) => x !== a) : [...p, a]);

  const submit = () => {
    const e: Record<string, string> = {};
    if (!f.name.trim()) e.name = "Hotel name is required";
    if (!f.ownerName.trim()) e.ownerName = "Owner name is required";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Valid email is required";
    if (!f.phone.trim()) e.phone = "Phone is required";
    setErrors(e);
    if (Object.keys(e).length) return;

    const base = Number(f.startingPrice);
    const hotel: Hotel = {
      id: genId("h"), name: f.name, location: f.location, description: f.description || "A new property on HotelBondhu.",
      images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=70"],
      rating: 0, reviewCount: 0, verified: false, pending: true, amenities,
      startingPrice: base, availableRooms: Number(f.rooms), totalRooms: Number(f.rooms), hotelType: f.hotelType,
      ownerName: f.ownerName, phone: f.phone, email: f.email,
      roomTypes: [
        { type: "Standard Room", capacity: 2, price: base, available: Math.ceil(Number(f.rooms) / 2), amenities: ["Wi-Fi", "AC"] },
        { type: "Deluxe Room", capacity: 2, price: Math.round(base * 1.4), available: Math.floor(Number(f.rooms) / 2), amenities: ["Wi-Fi", "AC", "Balcony"] },
      ],
    };
    addHotel(hotel);
    setActiveHotelId(hotel.id);
    setRole("hotel");
    router.push("/hotel-dashboard");
  };

  return (
    <div className="section py-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-3xl font-extrabold text-navy">Register Your Hotel</h1>
          <Link href="/login" className="text-sm font-semibold text-teal hover:underline">Already have an account? Login</Link>
        </div>
        <p className="mt-2 text-muted">List your property on HotelBondhu and start managing bookings digitally. Your listing will be reviewed and verified by our team.</p>

        <div className="mt-6 card p-6">
          <h2 className="font-bold text-navy">Hotel Details</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Hotel name" error={errors.name}><input className="input" value={f.name} onChange={(e) => set("name", e.target.value)} /></Field>
            <Field label="Owner name" error={errors.ownerName}><input className="input" value={f.ownerName} onChange={(e) => set("ownerName", e.target.value)} /></Field>
            <Field label="Phone" error={errors.phone}><input className="input" value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+880 ..." /></Field>
            <Field label="Email" error={errors.email}><input className="input" value={f.email} onChange={(e) => set("email", e.target.value)} /></Field>
            <Field label="Location"><select className="input" value={f.location} onChange={(e) => set("location", e.target.value)}>{DESTINATIONS_LIST.map((d) => <option key={d}>{d}</option>)}</select></Field>
            <Field label="Hotel type"><select className="input" value={f.hotelType} onChange={(e) => set("hotelType", e.target.value)}>{HOTEL_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
            <Field label="Number of rooms"><input type="number" min={1} className="input" value={f.rooms} onChange={(e) => set("rooms", Number(e.target.value))} /></Field>
            <Field label="Starting price (BDT/night)"><input type="number" className="input" value={f.startingPrice} onChange={(e) => set("startingPrice", Number(e.target.value))} /></Field>
            <div className="sm:col-span-2"><Field label="Description"><textarea className="input" rows={3} value={f.description} onChange={(e) => set("description", e.target.value)} placeholder="Tell travelers what makes your hotel special." /></Field></div>
          </div>

          <div className="mt-4">
            <label className="label">Amenities</label>
            <div className="flex flex-wrap gap-2">
              {AMENITY_OPTIONS.map((a) => (
                <button key={a} onClick={() => toggle(a)} type="button"
                  className={`rounded-lg border px-3 py-1.5 text-sm ${amenities.includes(a) ? "border-teal bg-teal/10 text-teal" : "border-border text-ink"}`}>{a}</button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Hotel image</label>
              <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-border text-sm text-muted">Upload image (placeholder)</div>
            </div>
            <div>
              <label className="label">Business license</label>
              <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-border text-sm text-muted">Upload license (placeholder)</div>
            </div>
          </div>
        </div>

        <div className="mt-6 card p-6">
          <h2 className="font-bold text-navy">Choose a Subscription Plan</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {SUBSCRIPTION_PLANS.map((p) => (
              <button key={p.name} onClick={() => set("plan", p.name)} type="button"
                className={`rounded-lg border p-4 text-left ${f.plan === p.name ? "border-teal bg-teal/10" : "border-border"}`}>
                <p className="font-semibold text-navy">{p.name}</p>
                <p className="text-lg font-extrabold text-navy">{bdt(p.price)}<span className="text-xs font-normal text-muted">/mo</span></p>
              </button>
            ))}
          </div>
        </div>

        <button onClick={submit} className="btn-primary mt-6 w-full py-3 text-base">Register Hotel</button>
        <p className="mt-2 text-center text-xs text-muted">By registering you agree to verification. Demo only — data is saved locally.</p>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <div><label className="label">{label}</label>{children}{error && <p className="mt-1 text-xs text-danger">{error}</p>}</div>;
}
