"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Badge } from "@/components/Badge";
import { Stars } from "@/components/Stars";
import { SmartImage } from "@/components/SmartImage";
import { bdt, nightsBetween, SERVICE_FEE_RATE } from "@/lib/utils";
import { SEED_DESTINATIONS } from "@/lib/seed";

export default function HotelDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { hotels, reviews, ready } = useStore();
  const hotel = hotels.find((h) => h.id === id);

  const [activeImg, setActiveImg] = useState(0);
  const [roomType, setRoomType] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  if (!ready) return <div className="section py-20 text-center text-muted">Loading...</div>;
  if (!hotel) return <div className="section py-20 text-center text-muted">Hotel not found. <Link href="/hotels" className="text-teal">Back to search</Link></div>;

  const hotelReviews = reviews.filter((r) => r.hotelId === hotel.id);
  const selectedRoom = hotel.roomTypes.find((r) => r.type === roomType) ?? hotel.roomTypes[0];
  const nights = nightsBetween(checkIn, checkOut) || 1;
  const roomPrice = selectedRoom.price * nights;
  const total = roomPrice + Math.round(roomPrice * SERVICE_FEE_RATE);
  const destination = SEED_DESTINATIONS.find((d) => d.name === hotel.location);

  const continueBooking = () => {
    const params = new URLSearchParams({ roomType: selectedRoom.type, checkIn, checkOut, guests: String(guests) });
    router.push(`/booking/${hotel.id}?${params.toString()}`);
  };

  return (
    <div className="section py-8">
      <nav className="mb-4 text-sm text-muted"><Link href="/hotels" className="hover:text-teal">Hotels</Link> / <span className="text-ink">{hotel.name}</span></nav>

      {/* Gallery */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-4">
        <div className="overflow-hidden rounded-xl lg:col-span-3">
          <SmartImage src={hotel.images[activeImg]} alt={hotel.name} label={hotel.location} className="h-72 w-full sm:h-96" />
        </div>
        <div className="flex gap-3 lg:flex-col">
          {hotel.images.map((img, i) => (
            <button key={i} onClick={() => setActiveImg(i)} className={`overflow-hidden rounded-lg border-2 ${activeImg === i ? "border-teal" : "border-transparent"}`}>
              <SmartImage src={img} alt={hotel.name} label={hotel.location} className="h-20 w-28 lg:w-full" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-extrabold text-navy">{hotel.name}</h1>
            {hotel.verified && <Badge status="Verified" />}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted">
            <span className="flex items-center gap-1"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>{hotel.location}</span>
            <span className="flex items-center gap-1.5"><Stars rating={hotel.rating} /> <strong className="text-ink">{hotel.rating.toFixed(1)}</strong> ({hotel.reviewCount} reviews)</span>
            <span className="rounded-md bg-bg px-2 py-0.5">{hotel.hotelType}</span>
          </div>

          <h2 className="mt-6 text-lg font-bold text-navy">About this hotel</h2>
          <p className="mt-2 text-ink">{hotel.description}</p>

          <h2 className="mt-6 text-lg font-bold text-navy">Service quality</h2>
          <p className="mt-2 text-sm text-muted">Verified by HotelBondhu for accurate listings, responsive service and clean, well-maintained rooms. Cleanliness {hotel.rating.toFixed(1)}/5 · Staff {(Math.min(5, hotel.rating + 0.1)).toFixed(1)}/5 · Location {(Math.min(5, hotel.rating + 0.2)).toFixed(1)}/5.</p>

          <h2 className="mt-6 text-lg font-bold text-navy">Amenities</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {hotel.amenities.map((a) => (
              <span key={a} className="rounded-lg border border-border bg-white px-3 py-1.5 text-sm text-ink">{a}</span>
            ))}
          </div>

          <h2 className="mt-8 text-lg font-bold text-navy">Available room types</h2>
          <div className="mt-3 space-y-3">
            {hotel.roomTypes.map((rt) => (
              <div key={rt.type} className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold text-navy">{rt.type}</h3>
                  <p className="text-sm text-muted">Up to {rt.capacity} guests · {rt.available} rooms available</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {rt.amenities.map((a) => <span key={a} className="rounded bg-bg px-2 py-0.5 text-xs text-muted">{a}</span>)}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <p className="text-lg font-extrabold text-navy">{bdt(rt.price)}<span className="text-xs font-normal text-muted">/night</span></p>
                  <button onClick={() => setRoomType(rt.type)} className={rt.type === selectedRoom.type ? "btn-primary" : "btn-outline"}>
                    {rt.type === selectedRoom.type ? "Selected" : "Select Room"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Reviews */}
          <h2 className="mt-8 text-lg font-bold text-navy">Guest Reviews</h2>
          <div className="mt-3 space-y-3">
            {hotelReviews.length === 0 && <p className="text-sm text-muted">No reviews yet.</p>}
            {hotelReviews.map((r) => (
              <div key={r.id} className="card p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-navy">{r.travelerName}</span>
                  <span className="text-xs text-muted">{r.date}</span>
                </div>
                <Stars rating={r.rating} />
                <p className="mt-2 text-sm text-ink">{r.comment}</p>
              </div>
            ))}
          </div>

          {destination && (
            <>
              <h2 className="mt-8 text-lg font-bold text-navy">Nearby in {destination.name}</h2>
              <div className="mt-3 card p-4 text-sm text-ink">
                <p>{destination.description}</p>
                <p className="mt-2 text-muted"><strong>Attractions:</strong> {destination.localServices.attractions}</p>
                <Link href="/destinations" className="mt-2 inline-block text-teal">Explore destination →</Link>
              </div>
            </>
          )}
        </div>

        {/* Booking panel */}
        <div>
          <div className="card sticky top-20 p-5">
            <p className="text-sm text-muted">Starting from</p>
            <p className="text-2xl font-extrabold text-navy">{bdt(hotel.startingPrice)}<span className="text-sm font-normal text-muted">/night</span></p>
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div><label className="label">Check-in</label><input type="date" className="input" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} /></div>
                <div><label className="label">Check-out</label><input type="date" className="input" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} /></div>
              </div>
              <div><label className="label">Guests</label><input type="number" min={1} className="input" value={guests} onChange={(e) => setGuests(Number(e.target.value))} /></div>
              <div>
                <label className="label">Room type</label>
                <select className="input" value={selectedRoom.type} onChange={(e) => setRoomType(e.target.value)}>
                  {hotel.roomTypes.map((rt) => <option key={rt.type} value={rt.type}>{rt.type} — {bdt(rt.price)}</option>)}
                </select>
              </div>
              <div className="rounded-lg bg-bg p-3 text-sm">
                <div className="flex justify-between"><span className="text-muted">{bdt(selectedRoom.price)} × {nights} night(s)</span><span className="font-medium">{bdt(roomPrice)}</span></div>
                <div className="flex justify-between"><span className="text-muted">Service fee (8%)</span><span className="font-medium">{bdt(Math.round(roomPrice * SERVICE_FEE_RATE))}</span></div>
                <div className="mt-2 flex justify-between border-t border-border pt-2"><span className="font-bold text-navy">Total</span><span className="font-extrabold text-navy">{bdt(total)}</span></div>
              </div>
              <button onClick={continueBooking} className="btn-primary w-full py-3">Continue Booking</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
