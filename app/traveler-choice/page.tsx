"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { SmartImage } from "@/components/SmartImage";
import { Modal, Toast } from "@/components/Toast";

const IMG = (q: string) => `https://images.unsplash.com/${q}?auto=format&fit=crop&w=1000&q=70`;

export default function TravelerChoicePage() {
  const { t } = useI18n();
  const { savedPackages, toggleSavedPackage } = useStore();
  const [detail, setDetail] = useState<number | null>(null);
  const [toast, setToast] = useState("");

  const tc = t.travelerChoice;
  const packages = [
    { id: "pkg-eid", hotelId: "h1", title: tc.p1t, location: tc.p1l, benefits: tc.p1b, img: IMG("photo-1507525428034-b723cf961d3e"), tag: "20% OFF" },
    { id: "pkg-sylhet", hotelId: "h2", title: tc.p2t, location: tc.p2l, benefits: tc.p2b, img: IMG("photo-1582719478250-c89cae4dc85b"), tag: "Seasonal" },
    { id: "pkg-bandarban", hotelId: "h3", title: tc.p3t, location: tc.p3l, benefits: tc.p3b, img: IMG("photo-1464822759023-fed622ff2c3b"), tag: "Weekend" },
    { id: "pkg-dhaka", hotelId: "h6", title: tc.p4t, location: tc.p4l, benefits: tc.p4b, img: IMG("photo-1558431382-27e303142255"), tag: "Corporate" },
    { id: "pkg-rangamati", hotelId: "h4", title: tc.p5t, location: tc.p5l, benefits: tc.p5b, img: IMG("photo-1505228395891-9a51e7e86bf6"), tag: "Limited" },
  ];

  const save = (id: string) => {
    toggleSavedPackage(id);
    if (!savedPackages.includes(id)) setToast(tc.savedToList);
  };

  return (
    <div>
      <section className="bg-navy py-14 text-white">
        <div className="section">
          <span className="inline-block rounded-full bg-teal/30 px-3 py-1 text-sm font-medium">{t.choice.travelerLabel}</span>
          <h1 className="mt-4 font-serif text-3xl font-extrabold sm:text-4xl">{tc.title}</h1>
          <p className="mt-3 max-w-2xl text-white/85">{tc.subtitle}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm">
            {[t.trust.verified, t.trust.transparent, t.trust.trustedBooking].map((x) => (
              <span key={x} className="rounded-full bg-white/10 px-3 py-1 text-white/90">✓ {x}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((p, idx) => {
            const saved = savedPackages.includes(p.id);
            return (
              <div key={p.id} className="card flex flex-col overflow-hidden">
                <div className="relative h-44">
                  <SmartImage src={p.img} alt={p.title} label={p.location} className="h-44 w-full" />
                  <span className="absolute right-3 top-3 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-navy">{p.tag}</span>
                  <span className="absolute left-3 top-3 rounded-full bg-navy/80 px-2.5 py-1 text-xs font-semibold text-white">{p.location}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-navy">{p.title}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {p.benefits.slice(0, 3).map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-ink"><span className="mt-0.5 text-teal">✓</span>{b}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    <button onClick={() => setDetail(idx)} className="btn-outline flex-1">{t.buttons.viewPackage}</button>
                    <Link href={`/booking/${p.hotelId}`} className="btn-primary flex-1">{t.buttons.bookNow}</Link>
                    <button onClick={() => save(p.id)} className={`btn ${saved ? "bg-tgreen text-white" : "btn-gold"} w-full`}>
                      {saved ? `✓ ${tc.saved}` : t.buttons.saveForLater}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {detail !== null && (
        <Modal title={packages[detail].title} onClose={() => setDetail(null)}>
          <p className="text-sm font-medium text-teal">{packages[detail].location}</p>
          <p className="mt-3 text-sm font-semibold text-navy">{tc.benefits}</p>
          <ul className="mt-2 space-y-1.5">
            {packages[detail].benefits.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-ink"><span className="mt-0.5 text-teal">✓</span>{b}</li>
            ))}
          </ul>
          <div className="mt-5 flex gap-2">
            <Link href={`/booking/${packages[detail].hotelId}`} className="btn-primary flex-1">{t.buttons.bookNow}</Link>
            <button onClick={() => setDetail(null)} className="btn-outline">{t.buttons.close}</button>
          </div>
        </Modal>
      )}

      {toast && <Toast message={toast} onDone={() => setToast("")} />}
    </div>
  );
}
