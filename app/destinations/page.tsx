"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { SEED_DESTINATIONS } from "@/lib/seed";

export default function DestinationsPage() {
  const { hotels } = useStore();
  const count = (name: string) => hotels.filter((h) => h.verified && h.location === name).length;

  return (
    <div>
      <section className="bg-sand py-12">
        <div className="section">
          <h1 className="text-3xl font-extrabold text-navy">Explore Bangladesh</h1>
          <p className="mt-2 max-w-2xl text-muted">Discover top destinations, plan your trip and find local services. From beaches and hills to lakes and city breaks.</p>
        </div>
      </section>

      <section className="section py-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SEED_DESTINATIONS.map((d) => (
            <div key={d.id} className="card overflow-hidden">
              <div className="relative h-44">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.image} alt={d.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                <h2 className="absolute bottom-3 left-4 text-xl font-bold text-white">{d.name}</h2>
              </div>
              <div className="p-5">
                <p className="text-sm text-muted">{d.description}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-md bg-tgreen/10 px-2 py-1 font-medium text-tgreen">Best for: {d.bestFor}</span>
                  <span className="rounded-md bg-teal/10 px-2 py-1 font-medium text-teal">{count(d.name)} verified hotels</span>
                </div>
                <div className="mt-4 rounded-lg bg-sand p-3 text-sm">
                  <p className="font-semibold text-navy">Local services</p>
                  <ul className="mt-2 space-y-1 text-muted">
                    <li><strong className="text-ink">Transport:</strong> {d.localServices.transport}</li>
                    <li><strong className="text-ink">Food:</strong> {d.localServices.food}</li>
                    <li><strong className="text-ink">Tour guide:</strong> {d.localServices.guide}</li>
                    <li><strong className="text-ink">Attractions:</strong> {d.localServices.attractions}</li>
                  </ul>
                </div>
                <Link href={`/hotels?`} className="btn-outline mt-4 w-full">View hotels in {d.name}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
