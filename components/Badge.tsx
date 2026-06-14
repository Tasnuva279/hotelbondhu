import React from "react";

const MAP: Record<string, string> = {
  Verified: "bg-tgreen text-white border-transparent shadow-sm",
  Pending: "bg-warn text-white border-transparent shadow-sm",
  Available: "bg-ok/10 text-ok border-ok/20",
  Occupied: "bg-danger/10 text-danger border-danger/20",
  Reserved: "bg-info/10 text-info border-info/20",
  Maintenance: "bg-muted/10 text-muted border-muted/20",
  Confirmed: "bg-ok/10 text-ok border-ok/20",
  Cancelled: "bg-danger/10 text-danger border-danger/20",
  "Checked-in": "bg-info/10 text-info border-info/20",
  "Checked-out": "bg-muted/10 text-muted border-muted/20",
  Paid: "bg-ok/10 text-ok border-ok/20",
  Unpaid: "bg-warn/10 text-warn border-warn/20",
};

export function Badge({ status, label, className = "" }: { status: string; label?: string; className?: string }) {
  const style = MAP[status] ?? "bg-muted/10 text-muted border-muted/20";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style} ${className}`}>
      {status === "Verified" && (
        <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.1 3.1 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" /></svg>
      )}
      {label ?? status}
    </span>
  );
}
