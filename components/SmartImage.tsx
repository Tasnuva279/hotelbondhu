"use client";

import React, { useState } from "react";
import { LogoMark } from "./Logo";

/**
 * Image with a graceful gradient fallback. If the image fails to load,
 * shows a teal/green gradient placeholder with the location/label and the
 * HotelBondhu logo mark — so a broken URL never destroys the layout.
 */
export function SmartImage({
  src,
  alt,
  label,
  className = "",
  imgClassName = "",
}: {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showFallback = failed || !src;

  return (
    <div className={`relative overflow-hidden bg-bg ${className}`}>
      {showFallback ? (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 text-white"
          style={{ background: "linear-gradient(135deg, #0F766E 0%, #15803D 60%, #0d5f59 100%)" }}
        >
          <LogoMark size={44} />
          <span className="px-2 text-center text-sm font-semibold">{label || alt}</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
