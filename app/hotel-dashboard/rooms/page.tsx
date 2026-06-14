"use client";

import React, { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { DashboardShell, HOTEL_NAV } from "@/components/DashboardShell";
import { Badge } from "@/components/Badge";
import { bdt, genId } from "@/lib/utils";
import type { Room, RoomStatus } from "@/lib/types";

const STATUSES: RoomStatus[] = ["Available", "Occupied", "Reserved", "Maintenance"];

export default function RoomsPage() {
  const { rooms, hotels, activeHotelId, addRoom, updateRoom, deleteRoom, ready } = useStore();
  const hotel = hotels.find((h) => h.id === activeHotelId);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);

  const list = useMemo(() => rooms
    .filter((r) => r.hotelId === activeHotelId)
    .filter((r) => (filter ? r.status === filter : true))
    .filter((r) => (search ? (r.roomNumber.includes(search) || r.type.toLowerCase().includes(search.toLowerCase())) : true)),
    [rooms, activeHotelId, filter, search]);

  return (
    <DashboardShell title="Room Management" subtitle="Manage your room inventory and availability" nav={HOTEL_NAV}>
      {!ready ? <p className="text-muted">Loading...</p> : (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <input className="input max-w-xs" placeholder="Search room number or type" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select className="input max-w-[10rem]" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">All statuses</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary ml-auto">+ Add Room</button>
          </div>

          {/* Desktop table */}
          <div className="card hidden overflow-x-auto md:block">
            <table className="w-full text-sm">
              <thead className="bg-bg text-left text-xs uppercase text-muted">
                <tr>
                  <Th>Room #</Th><Th>Type</Th><Th>Capacity</Th><Th>Price/night</Th><Th>Status</Th><Th>Last updated</Th><Th>Action</Th>
                </tr>
              </thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.id} className="border-t border-border">
                    <Td className="font-semibold text-navy">{r.roomNumber}</Td>
                    <Td>{r.type}</Td>
                    <Td>{r.capacity}</Td>
                    <Td>{bdt(r.price)}</Td>
                    <Td>
                      <select value={r.status} onChange={(e) => updateRoom(r.id, { status: e.target.value as RoomStatus })}
                        className="rounded-md border border-border bg-white px-2 py-1 text-xs">
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </Td>
                    <Td className="text-muted">{r.lastUpdated}</Td>
                    <Td>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditing(r); setShowForm(true); }} className="text-teal hover:underline">Edit</button>
                        <button onClick={() => deleteRoom(r.id)} className="text-danger hover:underline">Delete</button>
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
            {list.length === 0 && <p className="p-6 text-center text-muted">No rooms found.</p>}
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 md:hidden">
            {list.map((r) => (
              <div key={r.id} className="card p-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy">Room {r.roomNumber}</span>
                  <Badge status={r.status} />
                </div>
                <p className="mt-1 text-sm text-muted">{r.type} · {r.capacity} guests · {bdt(r.price)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <select value={r.status} onChange={(e) => updateRoom(r.id, { status: e.target.value as RoomStatus })} className="input max-w-[9rem] py-1.5 text-xs">
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button onClick={() => { setEditing(r); setShowForm(true); }} className="btn-outline px-3 py-1.5 text-xs">Edit</button>
                  <button onClick={() => deleteRoom(r.id)} className="btn-ghost px-3 py-1.5 text-xs text-danger">Delete</button>
                </div>
              </div>
            ))}
            {list.length === 0 && <p className="card p-6 text-center text-muted">No rooms found.</p>}
          </div>
        </>
      )}

      {showForm && hotel && (
        <RoomForm
          hotelId={activeHotelId}
          roomTypes={hotel.roomTypes.map((rt) => rt.type)}
          editing={editing}
          onClose={() => setShowForm(false)}
          onSave={(data) => {
            if (editing) updateRoom(editing.id, data);
            else addRoom({ id: genId(`${activeHotelId}-r`), hotelId: activeHotelId, lastUpdated: "2026-06-14", ...data } as Room);
            setShowForm(false);
          }}
        />
      )}
    </DashboardShell>
  );
}

function RoomForm({ hotelId, roomTypes, editing, onClose, onSave }: {
  hotelId: string; roomTypes: string[]; editing: Room | null; onClose: () => void; onSave: (d: Partial<Room>) => void;
}) {
  const [f, setF] = useState({
    roomNumber: editing?.roomNumber ?? "", type: editing?.type ?? roomTypes[0],
    capacity: editing?.capacity ?? 2, price: editing?.price ?? 3000, status: editing?.status ?? "Available" as RoomStatus,
  });
  void hotelId;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4" onClick={onClose}>
      <div className="card w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-bold text-navy">{editing ? "Edit Room" : "Add Room"}</h3>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div><label className="label">Room number</label><input className="input" value={f.roomNumber} onChange={(e) => setF({ ...f, roomNumber: e.target.value })} /></div>
          <div><label className="label">Type</label><select className="input" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>{roomTypes.map((t) => <option key={t}>{t}</option>)}</select></div>
          <div><label className="label">Capacity</label><input type="number" min={1} className="input" value={f.capacity} onChange={(e) => setF({ ...f, capacity: Number(e.target.value) })} /></div>
          <div><label className="label">Price/night</label><input type="number" className="input" value={f.price} onChange={(e) => setF({ ...f, price: Number(e.target.value) })} /></div>
          <div className="col-span-2"><label className="label">Status</label><select className="input" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value as RoomStatus })}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="btn-outline">Cancel</button>
          <button onClick={() => onSave(f)} disabled={!f.roomNumber} className="btn-primary">{editing ? "Save Changes" : "Add Room"}</button>
        </div>
      </div>
    </div>
  );
}

const Th = ({ children }: { children: React.ReactNode }) => <th className="px-4 py-3 font-semibold">{children}</th>;
const Td = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <td className={`px-4 py-3 ${className}`}>{children}</td>;
