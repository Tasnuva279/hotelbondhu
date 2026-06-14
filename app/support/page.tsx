"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store";
import { genId } from "@/lib/utils";

const TRAVELER_FAQ = [
  { q: "How do I book a hotel?", a: "Search for a destination, open a hotel, choose your room and dates, then complete the booking form. Your booking is saved instantly to your dashboard." },
  { q: "How do I know a hotel is verified?", a: "Verified hotels carry a green Verified badge. Our team reviews each listing for accurate information and service quality before approval." },
  { q: "Can I cancel a booking?", a: "Yes. Go to your Traveler Dashboard, open the booking, and select Cancel Booking. Cancellation rules depend on the hotel's policy." },
  { q: "Can foreign tourists use the platform?", a: "Absolutely. The platform is in English and accepts international travelers. You can add your nationality during booking." },
];
const HOTEL_FAQ = [
  { q: "How do I register my hotel?", a: "Click Register Hotel, fill in your property details, choose a subscription plan and submit. Your listing goes to our verification queue." },
  { q: "How do I manage rooms?", a: "From the Hotel Dashboard, open Rooms to add, edit, delete and change room statuses. Availability updates your public listing in real time." },
  { q: "How does subscription pricing work?", a: "We offer Basic (BDT 1,500/mo), Standard (BDT 3,000/mo) and Premium (BDT 6,000/mo) plans with increasing features." },
  { q: "How does booking commission work?", a: "We charge 5% to 10% per successful booking. For example, a BDT 5,000 room at 8% commission is BDT 400." },
];

export default function SupportPage() {
  const { addSupport } = useStore();
  const [f, setF] = useState({ name: "", email: "", userType: "Traveler", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = () => {
    const e: Record<string, string> = {};
    if (!f.name.trim()) e.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Valid email is required";
    if (!f.message.trim()) e.message = "Message is required";
    setErrors(e);
    if (Object.keys(e).length) return;
    addSupport({ id: genId("s"), ...f, date: "2026-06-14" });
    setSent(true);
    setF({ name: "", email: "", userType: "Traveler", message: "" });
  };

  return (
    <div className="section py-8">
      <h1 className="text-3xl font-extrabold text-navy">Support</h1>
      <p className="mt-2 text-muted">We&apos;re here to help travelers and hotel owners.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ContactCard icon="phone" title="Phone" value="+880 1234 567890" />
        <ContactCard icon="mail" title="Email" value="support@hotelbondhu.com" />
        <button onClick={() => window.dispatchEvent(new Event("hb-open-chat"))} className="card flex items-start gap-3 p-5 text-left transition hover:shadow-lift">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-own/10 text-own">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
          </div>
          <div>
            <h3 className="font-bold text-navy">Live Chat</h3>
            <p className="mt-1 text-sm text-muted">Available 9am – 9pm · tap to start</p>
          </div>
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <FaqTabs traveler={TRAVELER_FAQ} hotel={HOTEL_FAQ} />

        <div>
          <div className="card p-6">
            <h2 className="text-lg font-bold text-navy">Contact Us</h2>
            {sent && <div className="mt-3 rounded-lg bg-ok/10 p-3 text-sm text-ok">Thanks! Your message has been sent. Our team will reply soon.</div>}
            <div className="mt-4 space-y-4">
              <div><label className="label">Name</label><input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />{errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}</div>
              <div><label className="label">Email</label><input className="input" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />{errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}</div>
              <div><label className="label">User type</label><select className="input" value={f.userType} onChange={(e) => setF({ ...f, userType: e.target.value })}><option>Traveler</option><option>Hotel Owner</option></select></div>
              <div><label className="label">Message</label><textarea className="input" rows={4} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />{errors.message && <p className="mt-1 text-xs text-danger">{errors.message}</p>}</div>
              <button onClick={submit} className="btn-primary w-full">Send Message</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactCard({ icon, title, value }: { icon: string; title: string; value: string }) {
  const paths: Record<string, React.ReactNode> = {
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" /></>,
    chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  };
  return (
    <div className="card p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{paths[icon]}</svg>
      </div>
      <h3 className="mt-3 font-bold text-navy">{title}</h3>
      <p className="mt-1 text-sm text-muted">{value}</p>
    </div>
  );
}

function FaqTabs({ traveler, hotel }: { traveler: { q: string; a: string }[]; hotel: { q: string; a: string }[] }) {
  const [tab, setTab] = useState<"traveler" | "hotel">("traveler");
  const isT = tab === "traveler";
  const list = isT ? traveler : hotel;
  return (
    <div>
      <h2 className="text-lg font-bold text-navy">Frequently asked questions</h2>
      <div className="mt-3 inline-flex rounded-full border border-border bg-white p-1">
        <button onClick={() => setTab("traveler")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${isT ? "bg-tvl text-white" : "text-ink hover:bg-tvl/10"}`}>
          For Travelers
        </button>
        <button onClick={() => setTab("hotel")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${!isT ? "bg-own text-white" : "text-ink hover:bg-own/10"}`}>
          For Hotel Owners
        </button>
      </div>
      <div className="mt-4 space-y-2 hb-fade">
        {list.map((x) => <Accordion key={x.q} q={x.q} a={x.a} segment={tab} />)}
      </div>
    </div>
  );
}

function Accordion({ q, a, segment = "traveler" }: { q: string; a: string; segment?: "traveler" | "hotel" }) {
  const [open, setOpen] = useState(false);
  const ring = segment === "traveler" ? "border-tvl/30" : "border-own/30";
  const icon = segment === "traveler" ? "text-tvl" : "text-own";
  return (
    <div className={`overflow-hidden rounded-xl border bg-white transition ${open ? ring : "border-border"}`}>
      <button onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between gap-3 p-4 text-left">
        <span className="font-semibold text-ink">{q}</span>
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${segment === "traveler" ? "bg-tvl/10" : "bg-own/10"} ${icon}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition ${open ? "rotate-180" : ""}`}><path d="M6 9l6 6 6-6" /></svg>
        </span>
      </button>
      {open && <p className="px-4 pb-4 text-sm text-muted">{a}</p>}
    </div>
  );
}
