import React from "react";

/**
 * HotelBondhu logo mark.
 * Concept: a soft hotel roofline / doorway arch (hospitality + shelter),
 * a warm sun/location circle (discovery), and a gentle river curve at the
 * base (Bangladesh's rivers). Calm, local, trustworthy and premium.
 */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-xl"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg, #0F766E 0%, #15803D 100%)",
      }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 32 32" fill="none">
        {/* warm sun / location circle */}
        <circle cx="16" cy="9.5" r="3.4" fill="#F5A623" />
        {/* roofline / doorway arch (shelter + hospitality) */}
        <path
          d="M6 18.5 L16 9 L26 18.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 22.5 v-3.2 a5.5 5.5 0 0 1 11 0 v3.2"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* river curve (Bangladesh touch) */}
        <path
          d="M5 25.5 c4 1.8 7 -1.8 11 0 c4 1.8 7 -1.8 11 0"
          stroke="#F5A623"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  );
}

export function Logo({ light = false, size = 40 }: { light?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="flex flex-col leading-none">
        <span className={`text-[1.05rem] font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>
          Hotel<span className="text-gold">Bondhu</span>
        </span>
        <span className={`mt-0.5 text-[0.62rem] font-semibold tracking-wide ${light ? "text-white/70" : "text-teal"}`}>
          হোটেলবন্ধু
        </span>
      </span>
    </span>
  );
}
