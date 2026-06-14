# HotelBondhu | হোটেলবন্ধু

**Smart hotel management and trusted booking for Bangladesh.**

A bilingual (English / বাংলা) hotel digitization and booking platform MVP. It is a hybrid product: a **SaaS management tool for hotel owners**, a **verified booking marketplace for travelers**, and a **platform admin** view. Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, React hooks, and **localStorage** for persistence. No backend, payments, or real authentication.

---

## 1. How to run

```bash
npm install
npm run dev          # http://localhost:3000
# if port 3000 is busy: npm run dev -- -p 3100
npm run build && npm start   # production
```

Use the **EN | বাংলা** switcher in the navbar to change language. Use **Login** (demo credentials below) or the mobile demo-role chips to enter dashboards.

---

## 2. Routes

Existing: `/`, `/hotels`, `/hotels/[id]`, `/booking/[id]`, `/traveler-dashboard`, `/hotel-dashboard` (+ `/rooms`, `/bookings`, `/customers`, `/analytics`, `/settings`), `/admin`, `/register-hotel`, `/destinations`, `/support`.

**New in this version:** `/login`, `/traveler-choice`, `/hotel-owner-choice`, `/business-model`.

---

## 3. How language switching works

- A single internal dictionary in `lib/i18n.tsx` (`en` and `bn` objects, identical shape, typed as `typeof en`) — no Google Translate.
- `I18nProvider` (wrapped in `app/layout.tsx`) exposes `useI18n()` → `{ t, lang, setLang }`. Components read text via `t.section.key` (e.g. `t.hero.title`, `t.nav.home`).
- The chosen language is saved to `localStorage` (`hb_lang`) and restored on refresh. Keys always resolve, so no broken `t.x.y` strings show.

## 4. Demo login credentials

| Role | Email | Password | Redirects to |
|---|---|---|---|
| Traveler | traveler@hotelbondhu.com | traveler123 | /traveler-dashboard |
| Hotel Owner | owner@hotelbondhu.com | owner123 | /hotel-dashboard |
| Admin | admin@hotelbondhu.com | admin123 | /admin |

Wrong credentials show a localized error. After login the navbar shows the dashboard link + Logout. "Already have an account? Login" appears on register-hotel and booking pages.

## 5. localStorage keys

`hb_lang` (language) · `hhbd_user` (logged-in user) · `hhbd_role` · `hhbd_hotels` · `hhbd_rooms` · `hhbd_bookings` · `hhbd_customers` · `hhbd_reviews` · `hhbd_support` · `hhbd_saved_packages` (Traveler's Choice "Save for Later") · `hhbd_selected_plan` (chosen subscription) · `hhbd_init_v2` (seed flag). **Settings → Reset Demo Data** clears all.

## 6. Mocked actions

- Login (client-side credential check, no backend) and all auth state.
- Payments (card / mobile banking / pay-at-hotel are placeholders).
- Plan selection → saved to localStorage + confirmation toast.
- "Sign Up as a Member" → Coming Soon modal. "View Offer/Package" → detail modal. "Save for Later" → localStorage + toast.
- Image/license uploads (UI placeholders). Charts are Tailwind bars.
- Images use Bangladesh-themed Unsplash photos with a **gradient + logo fallback** (`components/SmartImage.tsx`) so broken URLs never break the layout.

## 7. Production needs

Real backend + DB, authentication & RBAC, payment gateway (bKash/Nagad/card), real image/document storage + verification workflow, email/SMS, server-side availability locking, full Bangla coverage of deep table columns, and analytics instrumentation.
