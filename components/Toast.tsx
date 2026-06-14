"use client";

import React, { useEffect } from "react";

export function Toast({ message, onDone, type = "success" }: { message: string; onDone: () => void; type?: "success" | "info" }) {
  useEffect(() => {
    const id = setTimeout(onDone, 2600);
    return () => clearTimeout(id);
  }, [onDone]);
  const color = type === "success" ? "bg-tgreen" : "bg-teal";
  return (
    <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 hb-fade">
      <div className={`flex items-center gap-2 rounded-xl ${color} px-4 py-3 text-sm font-semibold text-white shadow-lift`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>
        {message}
      </div>
    </div>
  );
}

export function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4" onClick={onClose}>
      <div className="card w-full max-w-md p-6 hb-fade" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-bold text-navy">{title}</h3>
        <div className="mt-3">{children}</div>
      </div>
    </div>
  );
}
