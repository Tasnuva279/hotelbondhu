"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store";
import { DashboardShell, HOTEL_NAV } from "@/components/DashboardShell";
import { SUBSCRIPTION_PLANS } from "@/lib/seed";
import { bdt } from "@/lib/utils";

export default function SettingsPage() {
  const { hotels, activeHotelId, updateHotel, resetDemo, ready } = useStore();
  const hotel = hotels.find((h) => h.id === activeHotelId);
  const [plan, setPlan] = useState("Standard");
  const [saved, setSaved] = useState(false);

  if (!ready) return <DashboardShell title="Settings" nav={HOTEL_NAV}><p className="text-muted">Loading...</p></DashboardShell>;
  if (!hotel) return <DashboardShell title="Settings" nav={HOTEL_NAV}><p className="text-muted">No property selected.</p></DashboardShell>;

  return (
    <DashboardShell title="Settings" subtitle="Property profile and subscription" nav={HOTEL_NAV}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="font-bold text-navy">Property Profile</h3>
          <div className="mt-4 space-y-3">
            <div><label className="label">Hotel name</label><input className="input" defaultValue={hotel.name} onChange={(e) => updateHotel(hotel.id, { name: e.target.value })} /></div>
            <div><label className="label">Description</label><textarea className="input" rows={3} defaultValue={hotel.description} onChange={(e) => updateHotel(hotel.id, { description: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Phone</label><input className="input" defaultValue={hotel.phone} onChange={(e) => updateHotel(hotel.id, { phone: e.target.value })} /></div>
              <div><label className="label">Email</label><input className="input" defaultValue={hotel.email} onChange={(e) => updateHotel(hotel.id, { email: e.target.value })} /></div>
            </div>
            <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }} className="btn-primary">Save Profile</button>
            {saved && <p className="text-sm text-ok">Profile saved.</p>}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-bold text-navy">Subscription Plan</h3>
          <div className="mt-4 space-y-3">
            {SUBSCRIPTION_PLANS.map((p) => (
              <button key={p.name} onClick={() => setPlan(p.name)}
                className={`flex w-full items-center justify-between rounded-lg border p-4 text-left ${plan === p.name ? "border-teal bg-teal/10" : "border-border"}`}>
                <div>
                  <p className="font-semibold text-navy">{p.name}</p>
                  <p className="text-xs text-muted">{p.features.join(" · ")}</p>
                </div>
                <span className="font-bold text-navy">{bdt(p.price)}/mo</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">Current plan: <strong className="text-teal">{plan}</strong></p>
        </div>

        <div className="card p-6 lg:col-span-2">
          <h3 className="font-bold text-navy">Demo Controls</h3>
          <p className="mt-1 text-sm text-muted">Reset all demo data (hotels, rooms, bookings, customers) back to the original sample set.</p>
          <button onClick={resetDemo} className="btn-outline mt-3 text-danger">Reset Demo Data</button>
        </div>
      </div>
    </DashboardShell>
  );
}
