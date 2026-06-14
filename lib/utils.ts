export const bdt = (n: number) => `BDT ${Math.round(n).toLocaleString("en-US")}`;

export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const a = new Date(checkIn).getTime();
  const b = new Date(checkOut).getTime();
  const diff = Math.round((b - a) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export const SERVICE_FEE_RATE = 0.08; // 8% booking commission

export function genId(prefix: string) {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export type LeadAction = "selected-plan" | "contact-sales" | "register-hotel";

export function saveSelectedPlan(plan: string) {
  try { localStorage.setItem("hhbd_selected_plan", plan); } catch {}
}

export function saveLeadIntent(action: LeadAction, plan?: string) {
  try {
    localStorage.setItem(
      "hhbd_lead_intent",
      JSON.stringify({ userType: "hotel-owner", action, plan: plan ?? null, timestamp: new Date().toISOString() })
    );
  } catch {}
}

export function persistInputs(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
