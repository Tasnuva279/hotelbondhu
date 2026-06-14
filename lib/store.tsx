"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type {
  Role, Hotel, Room, Booking, Customer, Review, SupportRequest,
} from "./types";
import {
  SEED_HOTELS, SEED_REVIEWS, SEED_BOOKINGS, SEED_CUSTOMERS,
  SEED_SUPPORT, PENDING_HOTELS, generateRooms,
} from "./seed";

const KEYS = {
  role: "hhbd_role",
  hotels: "hhbd_hotels",
  rooms: "hhbd_rooms",
  bookings: "hhbd_bookings",
  customers: "hhbd_customers",
  reviews: "hhbd_reviews",
  support: "hhbd_support",
  user: "hhbd_user",
  savedPackages: "hhbd_saved_packages",
  selectedPlan: "hhbd_selected_plan",
  init: "hhbd_init_v2",
};

export interface AuthUser {
  name: string;
  email: string;
  role: Role;
}

export const DEMO_USERS: { email: string; password: string; user: AuthUser }[] = [
  { email: "traveler@hotelbondhu.com", password: "traveler123", user: { name: "Tasnuva (Traveler)", email: "traveler@hotelbondhu.com", role: "traveler" } },
  { email: "owner@hotelbondhu.com", password: "owner123", user: { name: "Kamal (Hotel Owner)", email: "owner@hotelbondhu.com", role: "hotel" } },
  { email: "admin@hotelbondhu.com", password: "admin123", user: { name: "Platform Admin", email: "admin@hotelbondhu.com", role: "admin" } },
];

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

interface StoreState {
  ready: boolean;
  role: Role;
  setRole: (r: Role) => void;
  hotels: Hotel[];
  rooms: Room[];
  bookings: Booking[];
  customers: Customer[];
  reviews: Review[];
  support: SupportRequest[];
  // actions
  addBooking: (b: Booking) => void;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  addHotel: (h: Hotel) => void;
  updateHotel: (id: string, patch: Partial<Hotel>) => void;
  addRoom: (r: Room) => void;
  updateRoom: (id: string, patch: Partial<Room>) => void;
  deleteRoom: (id: string) => void;
  addCustomer: (c: Customer) => void;
  updateCustomer: (id: string, patch: Partial<Customer>) => void;
  addSupport: (s: SupportRequest) => void;
  resetDemo: () => void;
  // active hotel context (for hotel owner dashboard demo)
  activeHotelId: string;
  setActiveHotelId: (id: string) => void;
  // auth
  user: AuthUser | null;
  login: (email: string, password: string) => AuthUser | null;
  logout: () => void;
  // saved travel packages
  savedPackages: string[];
  toggleSavedPackage: (id: string) => void;
}

const StoreContext = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [role, setRoleState] = useState<Role>("traveler");
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [support, setSupport] = useState<SupportRequest[]>([]);
  const [activeHotelId, setActiveHotelIdState] = useState<string>("h1");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [savedPackages, setSavedPackages] = useState<string[]>([]);

  useEffect(() => {
    if (!read(KEYS.init, false)) {
      const allHotels = [...SEED_HOTELS, ...PENDING_HOTELS];
      write(KEYS.hotels, allHotels);
      write(KEYS.rooms, generateRooms(SEED_HOTELS));
      write(KEYS.bookings, SEED_BOOKINGS);
      write(KEYS.customers, SEED_CUSTOMERS);
      write(KEYS.reviews, SEED_REVIEWS);
      write(KEYS.support, SEED_SUPPORT);
      write(KEYS.init, true);
    }
    setUser(read<AuthUser | null>(KEYS.user, null));
    setSavedPackages(read<string[]>(KEYS.savedPackages, []));
    setRoleState(read<Role>(KEYS.role, "traveler"));
    setHotels(read(KEYS.hotels, []));
    setRooms(read(KEYS.rooms, []));
    setBookings(read(KEYS.bookings, []));
    setCustomers(read(KEYS.customers, []));
    setReviews(read(KEYS.reviews, []));
    setSupport(read(KEYS.support, []));
    setActiveHotelIdState(read(KEYS.hotels, SEED_HOTELS)[0]?.id ?? "h1");
    setReady(true);
  }, []);

  const setRole = useCallback((r: Role) => { setRoleState(r); write(KEYS.role, r); }, []);
  const setActiveHotelId = useCallback((id: string) => setActiveHotelIdState(id), []);

  const persistHotels = (next: Hotel[]) => { setHotels(next); write(KEYS.hotels, next); };
  const persistRooms = (next: Room[]) => { setRooms(next); write(KEYS.rooms, next); };
  const persistBookings = (next: Booking[]) => { setBookings(next); write(KEYS.bookings, next); };
  const persistCustomers = (next: Customer[]) => { setCustomers(next); write(KEYS.customers, next); };
  const persistSupport = (next: SupportRequest[]) => { setSupport(next); write(KEYS.support, next); };

  const addBooking = useCallback((b: Booking) => {
    setBookings((prev) => { const next = [b, ...prev]; write(KEYS.bookings, next); return next; });
    // reduce hotel availability + room type availability
    setHotels((prev) => {
      const next = prev.map((h) => {
        if (h.id !== b.hotelId) return h;
        const roomTypes = h.roomTypes.map((rt) =>
          rt.type === b.roomType ? { ...rt, available: Math.max(0, rt.available - 1) } : rt
        );
        return { ...h, availableRooms: Math.max(0, h.availableRooms - 1), roomTypes };
      });
      write(KEYS.hotels, next);
      return next;
    });
  }, []);

  const updateBooking = useCallback((id: string, patch: Partial<Booking>) => {
    setBookings((prev) => { const next = prev.map((b) => (b.id === id ? { ...b, ...patch } : b)); write(KEYS.bookings, next); return next; });
  }, []);

  const addHotel = useCallback((h: Hotel) => {
    setHotels((prev) => { const next = [...prev, h]; write(KEYS.hotels, next); return next; });
  }, []);
  const updateHotel = useCallback((id: string, patch: Partial<Hotel>) => {
    setHotels((prev) => { const next = prev.map((h) => (h.id === id ? { ...h, ...patch } : h)); write(KEYS.hotels, next); return next; });
  }, []);

  const recomputeAvailability = (hotelId: string, allRooms: Room[]) => {
    const count = allRooms.filter((r) => r.hotelId === hotelId && r.status === "Available").length;
    setHotels((prev) => { const next = prev.map((h) => (h.id === hotelId ? { ...h, availableRooms: count } : h)); write(KEYS.hotels, next); return next; });
  };

  const addRoom = useCallback((r: Room) => {
    setRooms((prev) => { const next = [...prev, r]; write(KEYS.rooms, next); recomputeAvailability(r.hotelId, next); return next; });
  }, []);
  const updateRoom = useCallback((id: string, patch: Partial<Room>) => {
    setRooms((prev) => {
      const next = prev.map((r) => (r.id === id ? { ...r, ...patch, lastUpdated: "2026-06-14" } : r));
      write(KEYS.rooms, next);
      const hotelId = next.find((r) => r.id === id)?.hotelId;
      if (hotelId) recomputeAvailability(hotelId, next);
      return next;
    });
  }, []);
  const deleteRoom = useCallback((id: string) => {
    setRooms((prev) => {
      const hotelId = prev.find((r) => r.id === id)?.hotelId;
      const next = prev.filter((r) => r.id !== id);
      write(KEYS.rooms, next);
      if (hotelId) recomputeAvailability(hotelId, next);
      return next;
    });
  }, []);

  const addCustomer = useCallback((c: Customer) => {
    setCustomers((prev) => { const next = [c, ...prev]; write(KEYS.customers, next); return next; });
  }, []);
  const updateCustomer = useCallback((id: string, patch: Partial<Customer>) => {
    setCustomers((prev) => { const next = prev.map((c) => (c.id === id ? { ...c, ...patch } : c)); write(KEYS.customers, next); return next; });
  }, []);

  const addSupport = useCallback((s: SupportRequest) => {
    setSupport((prev) => { const next = [s, ...prev]; write(KEYS.support, next); return next; });
  }, []);

  const resetDemo = useCallback(() => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  }, []);

  const login = useCallback((email: string, password: string) => {
    const match = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!match) return null;
    setUser(match.user);
    write(KEYS.user, match.user);
    setRoleState(match.user.role);
    write(KEYS.role, match.user.role);
    return match.user;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    if (typeof window !== "undefined") localStorage.removeItem(KEYS.user);
  }, []);

  const toggleSavedPackage = useCallback((id: string) => {
    setSavedPackages((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      write(KEYS.savedPackages, next);
      return next;
    });
  }, []);

  const value: StoreState = {
    ready, role, setRole, hotels, rooms, bookings, customers, reviews, support,
    addBooking, updateBooking, addHotel, updateHotel, addRoom, updateRoom, deleteRoom,
    addCustomer, updateCustomer, addSupport, resetDemo,
    activeHotelId, setActiveHotelId,
    user, login, logout, savedPackages, toggleSavedPackage,
  };
  // silence unused warnings for helpers retained for clarity
  void persistHotels; void persistRooms; void persistBookings; void persistCustomers; void persistSupport;

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
