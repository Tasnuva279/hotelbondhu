"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";

export interface NavItem {
  href: string;
  label: string;
  tkey?: "overview" | "rooms" | "bookings" | "customers" | "analytics" | "settings" | "verificationQueue";
  adminKey?: "overview" | "hotels" | "bookings" | "revenue" | "verification" | "support";
  icon: React.ReactNode;
}

const icons = {
  grid: <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />,
  bed: <><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 14h20" /><path d="M6 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  chart: <><path d="M3 3v18h18" /><path d="M7 14l4-4 3 3 5-6" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 8 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3.6 14H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 8a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 3.6V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 2.82 1.17l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.4 9H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
  building: <><rect x="4" y="2" width="16" height="20" rx="1" /><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" /></>,
  money: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 12h.01M18 12h.01" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></>,
  help: <><circle cx="12" cy="12" r="10" /><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" /></>,
};

export const Icon = ({ d }: { d: keyof typeof icons }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {icons[d]}
  </svg>
);

export const HOTEL_NAV: NavItem[] = [
  { href: "/hotel-dashboard", label: "Overview", tkey: "overview", icon: <Icon d="grid" /> },
  { href: "/hotel-dashboard/rooms", label: "Rooms", tkey: "rooms", icon: <Icon d="bed" /> },
  { href: "/hotel-dashboard/bookings", label: "Bookings", tkey: "bookings", icon: <Icon d="calendar" /> },
  { href: "/hotel-dashboard/customers", label: "Customers", tkey: "customers", icon: <Icon d="users" /> },
  { href: "/hotel-dashboard/analytics", label: "Analytics", tkey: "analytics", icon: <Icon d="chart" /> },
  { href: "/hotel-dashboard/settings", label: "Settings", tkey: "settings", icon: <Icon d="settings" /> },
];

export const ADMIN_NAV: NavItem[] = [
  { href: "/admin", label: "Overview", adminKey: "overview", icon: <Icon d="grid" /> },
  { href: "/admin?tab=hotels", label: "Hotels", adminKey: "hotels", icon: <Icon d="building" /> },
  { href: "/admin?tab=bookings", label: "Bookings", adminKey: "bookings", icon: <Icon d="calendar" /> },
  { href: "/admin?tab=revenue", label: "Revenue", adminKey: "revenue", icon: <Icon d="money" /> },
  { href: "/admin?tab=verification", label: "Verification", adminKey: "verification", icon: <Icon d="shield" /> },
  { href: "/admin?tab=support", label: "Support", adminKey: "support", icon: <Icon d="help" /> },
];

export function DashboardShell({
  title,
  subtitle,
  nav,
  children,
}: {
  title: string;
  subtitle?: string;
  nav: NavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  const navLabel = (n: NavItem) =>
    (n.tkey && t.dash[n.tkey]) || (n.adminKey && t.navAdmin[n.adminKey]) || n.label;

  return (
    <div className="section flex flex-col gap-6 py-6 lg:flex-row">
      {/* Sidebar desktop */}
      <aside className="hidden w-60 shrink-0 lg:block">
        <div className="sticky top-20 rounded-xl bg-navy p-3 text-white">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white/50">{t.navAdmin.word}</p>
          <nav className="flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  pathname === n.href.split("?")[0] ? "bg-teal text-white" : "text-white/70 hover:bg-white/10"
                }`}
              >
                {n.icon}
                {navLabel(n)}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-navy">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
          </div>
          <button onClick={() => setOpen((v) => !v)} className="btn-outline lg:hidden">{t.navAdmin.menu}</button>
        </div>

        {open && (
          <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl bg-navy p-3 sm:grid-cols-3 lg:hidden">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                  pathname === n.href.split("?")[0] ? "bg-teal text-white" : "text-white/70"
                }`}>
                {n.icon}{navLabel(n)}
              </Link>
            ))}
          </div>
        )}

        {children}
      </div>
    </div>
  );
}

export function StatCard({ label, value, hint, accent = "teal" }: { label: string; value: string; hint?: string; accent?: string }) {
  const accentMap: Record<string, string> = {
    teal: "text-teal", gold: "text-gold", green: "text-tgreen", navy: "text-navy", info: "text-info",
  };
  return (
    <div className="card p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-muted">{label}</p>
      <p className={`mt-2 text-2xl font-extrabold ${accentMap[accent] ?? "text-navy"}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
