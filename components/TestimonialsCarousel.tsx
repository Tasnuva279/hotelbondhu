"use client";

import React, { useEffect, useState, useCallback } from "react";

export interface Story {
  name: string;
  role: string;
  loc: string;
  before: string;
  quote: string;
  img: string;
}

function Avatar({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  if (failed || !src) {
    return (
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-white"
        style={{ background: "linear-gradient(135deg,#166534,#F5A623)" }}>
        {initials}
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={name} onError={() => setFailed(true)} className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-own/20" />;
}

export function TestimonialsCarousel({ stories, labels }: { stories: Story[]; labels: { before: string; verified: string } }) {
  const [i, setI] = useState(0);
  const n = stories.length;
  const go = useCallback((d: number) => setI((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % n), 4500);
    return () => clearInterval(id);
  }, [n]);

  return (
    <div className="relative mx-auto mt-10 max-w-3xl">
      <div className="overflow-hidden rounded-2xl">
        <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
          {stories.map((s, idx) => (
            <div key={idx} className="min-w-full">
              <div className="rounded-2xl border-2 border-own/15 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <Avatar src={s.img} name={s.name} />
                  <div>
                    <p className="font-extrabold text-navy">{s.name}</p>
                    <p className="text-sm text-muted">{s.role} · {s.loc}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-own2">★★★★★</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-own/10 px-2 py-0.5 text-xs font-semibold text-own">
                        <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.1 3.1 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" /></svg>
                        {labels.verified}
                      </span>
                    </div>
                  </div>
                </div>
                <blockquote className="mt-5 text-lg font-semibold italic text-navy">“{s.quote}”</blockquote>
                <p className="mt-4 rounded-lg bg-ownbg p-3 text-sm text-muted">
                  <span className="font-semibold uppercase text-own/70">{labels.before}: </span>{s.before}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => go(-1)} aria-label="Previous"
        className="absolute -left-3 top-1/2 -translate-y-1/2 rounded-full bg-own p-2 text-white shadow hover:bg-own-hover sm:-left-5">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button onClick={() => go(1)} aria-label="Next"
        className="absolute -right-3 top-1/2 -translate-y-1/2 rounded-full bg-own p-2 text-white shadow hover:bg-own-hover sm:-right-5">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
      </button>

      <div className="mt-5 flex justify-center gap-2">
        {stories.map((_, idx) => (
          <button key={idx} onClick={() => setI(idx)} aria-label={`Story ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${i === idx ? "w-7 bg-own" : "w-2.5 bg-own/30"}`} />
        ))}
      </div>
    </div>
  );
}
