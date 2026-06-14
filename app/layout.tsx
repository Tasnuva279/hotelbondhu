import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { I18nProvider } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiveChat } from "@/components/LiveChat";

export const metadata: Metadata = {
  title: "HotelBondhu — Smart hotel management and trusted booking for Bangladesh",
  description:
    "HotelBondhu connects travelers with verified hotels and helps hotel owners manage rooms, bookings, guests, and revenue digitally across Bangladesh.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <I18nProvider>
          <StoreProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <LiveChat />
            </div>
          </StoreProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
