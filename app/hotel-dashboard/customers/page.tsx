"use client";

import React, { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { DashboardShell, HOTEL_NAV } from "@/components/DashboardShell";
import { genId } from "@/lib/utils";
import type { Customer } from "@/lib/types";

export default function CustomersPage() {
  const { customers, bookings, activeHotelId, addCustomer, updateCustomer, ready } = useStore();
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [history, setHistory] = useState<Customer | null>(null);

  const list = useMemo(() => customers
    .filter((c) => c.hotelId === activeHotelId)
    .filter((c) => (search ? (c.name + c.email + c.phone).toLowerCase().includes(search.toLowerCase()) : true)),
    [customers, activeHotelId, search]);

  return (
    <DashboardShell title="Customer Database" subtitle="Digital guest records replacing paper registers" nav={HOTEL_NAV}>
      {!ready ? <p className="text-muted">Loading...</p> : (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <input className="input max-w-xs" placeholder="Search guests" value={search} onChange={(e) => setSearch(e.target.value)} />
            <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary ml-auto">+ Add Customer</button>
          </div>

          <div className="card hidden overflow-x-auto md:block">
            <table className="w-full text-sm">
              <thead className="bg-bg text-left text-xs uppercase text-muted">
                <tr><Th>Guest</Th><Th>Phone</Th><Th>Email</Th><Th>Nationality</Th><Th>Last stay</Th><Th>Bookings</Th><Th>Notes</Th><Th>Action</Th></tr>
              </thead>
              <tbody>
                {list.map((c) => (
                  <tr key={c.id} className="border-t border-border">
                    <Td className="font-semibold text-navy">{c.name}</Td>
                    <Td>{c.phone}</Td><Td>{c.email}</Td><Td>{c.nationality}</Td><Td>{c.lastStay}</Td>
                    <Td>{c.totalBookings}</Td><Td className="max-w-[12rem] truncate text-muted">{c.notes}</Td>
                    <Td>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditing(c); setShowForm(true); }} className="text-teal hover:underline">Edit</button>
                        <button onClick={() => setHistory(c)} className="text-muted hover:underline">History</button>
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
            {list.length === 0 && <p className="p-6 text-center text-muted">No customers found.</p>}
          </div>

          <div className="space-y-3 md:hidden">
            {list.map((c) => (
              <div key={c.id} className="card p-4">
                <p className="font-bold text-navy">{c.name}</p>
                <p className="text-sm text-muted">{c.phone} · {c.email}</p>
                <p className="text-xs text-muted">{c.nationality} · {c.totalBookings} bookings · last {c.lastStay}</p>
                <p className="mt-1 text-sm text-ink">{c.notes}</p>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => { setEditing(c); setShowForm(true); }} className="btn-outline px-3 py-1.5 text-xs">Edit</button>
                  <button onClick={() => setHistory(c)} className="btn-ghost px-3 py-1.5 text-xs">History</button>
                </div>
              </div>
            ))}
            {list.length === 0 && <p className="card p-6 text-center text-muted">No customers found.</p>}
          </div>
        </>
      )}

      {showForm && (
        <CustomerForm editing={editing} onClose={() => setShowForm(false)} onSave={(d) => {
          if (editing) updateCustomer(editing.id, d);
          else addCustomer({ id: genId("c"), hotelId: activeHotelId, lastStay: "2026-06-14", totalBookings: 0, ...d } as Customer);
          setShowForm(false);
        }} />
      )}

      {history && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4" onClick={() => setHistory(null)}>
          <div className="card w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-navy">{history.name} — Booking History</h3>
            <div className="mt-4 space-y-2">
              {bookings.filter((b) => b.email === history.email).map((b) => (
                <div key={b.id} className="rounded-lg bg-bg p-3 text-sm">
                  <p className="font-medium text-ink">{b.id} · {b.roomType}</p>
                  <p className="text-xs text-muted">{b.checkIn} → {b.checkOut} · {b.status}</p>
                </div>
              ))}
              {bookings.filter((b) => b.email === history.email).length === 0 && <p className="text-sm text-muted">No bookings on record.</p>}
            </div>
            <button onClick={() => setHistory(null)} className="btn-outline mt-6 w-full">Close</button>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

function CustomerForm({ editing, onClose, onSave }: { editing: Customer | null; onClose: () => void; onSave: (d: Partial<Customer>) => void }) {
  const [f, setF] = useState({
    name: editing?.name ?? "", phone: editing?.phone ?? "", email: editing?.email ?? "",
    nationality: editing?.nationality ?? "Bangladeshi", notes: editing?.notes ?? "",
  });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4" onClick={onClose}>
      <div className="card w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-bold text-navy">{editing ? "Edit Customer" : "Add Customer"}</h3>
        <div className="mt-4 space-y-3">
          <div><label className="label">Name</label><input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Phone</label><input className="input" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></div>
            <div><label className="label">Nationality</label><input className="input" value={f.nationality} onChange={(e) => setF({ ...f, nationality: e.target.value })} /></div>
          </div>
          <div><label className="label">Email</label><input className="input" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
          <div><label className="label">Notes</label><textarea className="input" rows={2} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="btn-outline">Cancel</button>
          <button onClick={() => onSave(f)} disabled={!f.name} className="btn-primary">{editing ? "Save" : "Add"}</button>
        </div>
      </div>
    </div>
  );
}

const Th = ({ children }: { children: React.ReactNode }) => <th className="px-4 py-3 font-semibold">{children}</th>;
const Td = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <td className={`px-4 py-3 ${className}`}>{children}</td>;
