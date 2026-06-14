export type Role = "traveler" | "hotel" | "admin";

export type RoomStatus = "Available" | "Occupied" | "Reserved" | "Maintenance";
export type BookingStatus =
  | "Pending"
  | "Confirmed"
  | "Checked-in"
  | "Checked-out"
  | "Cancelled";
export type PaymentStatus = "Paid" | "Unpaid";

export interface RoomType {
  type: string;
  capacity: number;
  price: number;
  available: number;
  amenities: string[];
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  description: string;
  images: string[];
  rating: number;
  reviewCount: number;
  verified: boolean;
  pending?: boolean;
  amenities: string[];
  startingPrice: number;
  availableRooms: number;
  totalRooms: number;
  hotelType: string;
  roomTypes: RoomType[];
  ownerName?: string;
  phone?: string;
  email?: string;
  benefit?: string;
}

export interface Room {
  id: string;
  hotelId: string;
  roomNumber: string;
  type: string;
  capacity: number;
  price: number;
  status: RoomStatus;
  lastUpdated: string;
}

export interface Booking {
  id: string;
  hotelId: string;
  hotelName: string;
  location: string;
  travelerName: string;
  email: string;
  phone: string;
  nationality: string;
  specialRequest?: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  roomType: string;
  guests: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  roomPrice: number;
  serviceFee: number;
  totalPrice: number;
  createdAt: string;
}

export interface Customer {
  id: string;
  hotelId: string;
  name: string;
  phone: string;
  email: string;
  nationality: string;
  lastStay: string;
  totalBookings: number;
  notes: string;
}

export interface Review {
  id: string;
  hotelId: string;
  travelerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  bestFor: string;
  hotelCount: number;
  localServices: { transport: string; food: string; guide: string; attractions: string };
}

export interface SubscriptionPlan {
  name: string;
  price: number;
  features: string[];
  highlight?: boolean;
}

export interface SupportRequest {
  id: string;
  name: string;
  email: string;
  userType: string;
  message: string;
  date: string;
}
