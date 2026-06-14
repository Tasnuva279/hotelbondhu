"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-16 bg-navy text-white">
      <div className="section grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-white/70">{t.footer.desc}</p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-gold">{t.footer.quickLinks}</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/hotels" className="hover:text-white">{t.footer.searchHotels}</Link></li>
            <li><Link href="/register-hotel" className="hover:text-white">{t.footer.registerHotel}</Link></li>
            <li><Link href="/business-model" className="hover:text-white">{t.footer.pricing}</Link></li>
            <li><Link href="/traveler-choice" className="hover:text-white">{t.nav.travelerChoice}</Link></li>
            <li><Link href="/support" className="hover:text-white">{t.footer.support}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-gold">{t.footer.forHotels}</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/hotel-dashboard/rooms" className="hover:text-white">{t.footer.roomMgmt}</Link></li>
            <li><Link href="/hotel-dashboard/bookings" className="hover:text-white">{t.footer.bookingDash}</Link></li>
            <li><Link href="/hotel-dashboard/customers" className="hover:text-white">{t.footer.customerDb}</Link></li>
            <li><Link href="/hotel-dashboard/analytics" className="hover:text-white">{t.footer.analytics}</Link></li>
            <li><Link href="/hotel-owner-choice" className="hover:text-white">{t.nav.ownerChoice}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-gold">{t.footer.contact}</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>Dhaka, Bangladesh</li>
            <li><a href="mailto:support@hotelbondhu.com" className="hover:text-white">support@hotelbondhu.com</a></li>
            <li>+880 1234 567890</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section flex flex-col items-center justify-between gap-2 py-4 text-xs text-white/50 sm:flex-row">
          <span>© 2026 HotelBondhu. {t.footer.rights}</span>
          <span>{t.footer.demoNote}</span>
        </div>
      </div>
    </footer>
  );
}
