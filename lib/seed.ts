import type {
  Hotel,
  Room,
  Booking,
  Customer,
  Review,
  Destination,
  SubscriptionPlan,
  SupportRequest,
} from "./types";

const IMG = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=900&q=70`;

export const DESTINATIONS_LIST = [
  "Cox's Bazar",
  "Sylhet",
  "Bandarban",
  "Rangamati",
  "Khulna",
  "Dhaka",
];

export const HOTEL_TYPES = [
  "Hotel",
  "Resort",
  "Guest House",
  "Boutique Hotel",
  "Business Hotel",
];

const standardRoomTypes = (base: number) => [
  {
    type: "Standard Room",
    capacity: 2,
    price: base,
    available: 4,
    amenities: ["Wi-Fi", "AC", "TV"],
  },
  {
    type: "Deluxe Room",
    capacity: 2,
    price: Math.round(base * 1.4),
    available: 3,
    amenities: ["Wi-Fi", "AC", "TV", "Balcony", "Mini Bar"],
  },
  {
    type: "Family Room",
    capacity: 4,
    price: Math.round(base * 1.8),
    available: 2,
    amenities: ["Wi-Fi", "AC", "TV", "2 Beds", "Sofa"],
  },
  {
    type: "Business Room",
    capacity: 2,
    price: Math.round(base * 1.6),
    available: 2,
    amenities: ["Wi-Fi", "AC", "TV", "Work Desk", "Coffee Maker"],
  },
];

export const SEED_HOTELS: Hotel[] = [
  {
    id: "h1",
    name: "Sea Pearl Beach Resort",
    location: "Cox's Bazar",
    description:
      "A beachfront stay steps away from the world's longest natural sea beach, offering sea-view rooms and warm local hospitality.",
    images: [IMG("photo-1566073771259-6a8506099945"), IMG("photo-1551882547-ff40c63fe5fa"), IMG("photo-1571896349842-33c89424de2d")],
    rating: 4.5,
    reviewCount: 128,
    verified: true,
    amenities: ["Wi-Fi", "AC", "Sea View", "Restaurant", "Parking", "Room Service"],
    startingPrice: 4500,
    availableRooms: 8,
    totalRooms: 24,
    hotelType: "Resort",
    roomTypes: standardRoomTypes(4500),
    ownerName: "Kamal Hossain",
    phone: "+880 1711 100100",
    email: "info@seapearlresort.com",
    benefit: "Verified sea-view rooms with free breakfast",
  },
  {
    id: "h2",
    name: "Hotel Noorjahan Grand",
    location: "Sylhet",
    description:
      "A trusted city hotel close to Sylhet's tea gardens and shrines, ideal for families and weekend travelers.",
    images: [IMG("photo-1564501049412-61c2a3083791"), IMG("photo-1582719478250-c89cae4dc85b")],
    rating: 4.3,
    reviewCount: 96,
    verified: true,
    amenities: ["Wi-Fi", "AC", "Garden", "Restaurant", "Parking"],
    startingPrice: 3200,
    availableRooms: 5,
    totalRooms: 18,
    hotelType: "Hotel",
    roomTypes: standardRoomTypes(3200),
    ownerName: "Rezaul Karim",
    phone: "+880 1712 200200",
    email: "info@noorjahangrand.com",
    benefit: "Airport pickup and tea garden tour support",
  },
  {
    id: "h3",
    name: "Hill View Resort",
    location: "Bandarban",
    description:
      "Perched on a hilltop with panoramic valley views, perfect for adventure travelers exploring the hill tracts.",
    images: [IMG("photo-1520250497591-112f2f40a3f4"), IMG("photo-1542314831-068cd1dbfeeb")],
    rating: 4.6,
    reviewCount: 142,
    verified: true,
    amenities: ["Wi-Fi", "Hill View", "Restaurant", "Bonfire", "Parking", "Trekking"],
    startingPrice: 5000,
    availableRooms: 3,
    totalRooms: 16,
    hotelType: "Resort",
    roomTypes: standardRoomTypes(5000),
    ownerName: "Anik Tripura",
    phone: "+880 1713 300300",
    email: "info@hillviewresort.com",
    benefit: "Local guide support and verified hill-view rooms",
  },
  {
    id: "h4",
    name: "Lake Castle Stay",
    location: "Rangamati",
    description:
      "On the banks of Kaptai Lake with boat access and lake-facing balconies for a peaceful getaway.",
    images: [IMG("photo-1571003123894-1f0594d2b5d9"), IMG("photo-1455587734955-081b22074882")],
    rating: 4.4,
    reviewCount: 81,
    verified: true,
    amenities: ["Wi-Fi", "Lake View", "Boat Tour", "Restaurant", "Parking"],
    startingPrice: 3800,
    availableRooms: 6,
    totalRooms: 20,
    hotelType: "Hotel",
    roomTypes: standardRoomTypes(3800),
    ownerName: "Sujata Chakma",
    phone: "+880 1714 400400",
    email: "info@lakecastlestay.com",
    benefit: "Lake-view balconies with boat tour access",
  },
  {
    id: "h5",
    name: "Khulna Heritage Hotel",
    location: "Khulna",
    description:
      "A comfortable city hotel and a convenient base for trips to the Sundarbans mangrove forest.",
    images: [IMG("photo-1611892440504-42a792e24d32"), IMG("photo-1578683010236-d716f9a3f461")],
    rating: 4.1,
    reviewCount: 64,
    verified: true,
    amenities: ["Wi-Fi", "AC", "Restaurant", "Tour Desk", "Parking"],
    startingPrice: 2800,
    availableRooms: 10,
    totalRooms: 28,
    hotelType: "Hotel",
    roomTypes: standardRoomTypes(2800),
    ownerName: "Mahbub Alam",
    phone: "+880 1715 500500",
    email: "info@khulnaheritage.com",
    benefit: "Gateway base for Sundarbans eco-tours",
  },
  {
    id: "h6",
    name: "Dhaka Business Suites",
    location: "Dhaka",
    description:
      "A modern business hotel in the heart of the capital with conference facilities and easy airport access.",
    images: [IMG("photo-1631049307264-da0ec9d70304"), IMG("photo-1590490360182-c33d57733427")],
    rating: 4.7,
    reviewCount: 203,
    verified: true,
    amenities: ["Wi-Fi", "AC", "Gym", "Conference Room", "Restaurant", "Airport Shuttle"],
    startingPrice: 6000,
    availableRooms: 12,
    totalRooms: 40,
    hotelType: "Business Hotel",
    roomTypes: standardRoomTypes(6000),
    ownerName: "Farhana Yasmin",
    phone: "+880 1716 600600",
    email: "info@dhakabusinesssuites.com",
    benefit: "Fast check-in and conference facilities",
  },
];

export function generateRooms(hotels: Hotel[]): Room[] {
  const rooms: Room[] = [];
  const statuses: Room["status"][] = ["Available", "Occupied", "Reserved", "Maintenance"];
  hotels.forEach((h) => {
    const perFloor = 6;
    for (let i = 0; i < 12; i++) {
      const floor = Math.floor(i / perFloor) + 1;
      const num = `${floor}0${(i % perFloor) + 1}`;
      const rt = h.roomTypes[i % h.roomTypes.length];
      rooms.push({
        id: `${h.id}-r${i + 1}`,
        hotelId: h.id,
        roomNumber: num,
        type: rt.type,
        capacity: rt.capacity,
        price: rt.price,
        status: i < 8 ? "Available" : statuses[i % statuses.length],
        lastUpdated: "2026-06-10",
      });
    }
  });
  return rooms;
}

export const SEED_REVIEWS: Review[] = [
  { id: "rv1", hotelId: "h1", travelerName: "Tanvir Ahmed", rating: 5, comment: "Amazing sea view and very clean rooms. Staff were helpful.", date: "2026-05-20" },
  { id: "rv2", hotelId: "h1", travelerName: "Nadia Islam", rating: 4, comment: "Good location near the beach. Breakfast could be better.", date: "2026-05-12" },
  { id: "rv3", hotelId: "h2", travelerName: "Imran Hossain", rating: 4, comment: "Peaceful place surrounded by tea gardens. Loved it.", date: "2026-05-18" },
  { id: "rv4", hotelId: "h3", travelerName: "Sara Khan", rating: 5, comment: "Best hill view in Bandarban. Bonfire night was great.", date: "2026-05-22" },
  { id: "rv5", hotelId: "h4", travelerName: "Rafi Chowdhury", rating: 4, comment: "Lake view rooms are worth it. Boat tour was fun.", date: "2026-05-09" },
  { id: "rv6", hotelId: "h6", travelerName: "James Carter", rating: 5, comment: "Perfect for business trips. Fast Wi-Fi and great service.", date: "2026-05-25" },
];

export const SEED_BOOKINGS: Booking[] = [
  {
    id: "BK-1001", hotelId: "h1", hotelName: "Sea Pearl Stay Cox's Bazar", location: "Cox's Bazar",
    travelerName: "Tanvir Ahmed", email: "tanvir@example.com", phone: "+880 1811 111111", nationality: "Bangladeshi",
    checkIn: "2026-06-20", checkOut: "2026-06-23", nights: 3, roomType: "Deluxe Room", guests: 2,
    status: "Confirmed", paymentStatus: "Paid", paymentMethod: "Mobile Banking",
    roomPrice: 6300, serviceFee: 504, totalPrice: 19404, createdAt: "2026-06-05",
  },
  {
    id: "BK-1002", hotelId: "h1", hotelName: "Sea Pearl Stay Cox's Bazar", location: "Cox's Bazar",
    travelerName: "Nadia Islam", email: "nadia@example.com", phone: "+880 1822 222222", nationality: "Bangladeshi",
    checkIn: "2026-06-25", checkOut: "2026-06-27", nights: 2, roomType: "Standard Room", guests: 2,
    status: "Pending", paymentStatus: "Unpaid", paymentMethod: "Pay at Hotel",
    roomPrice: 4500, serviceFee: 360, totalPrice: 9360, createdAt: "2026-06-10",
  },
  {
    id: "BK-1003", hotelId: "h6", hotelName: "Dhaka Business Suites", location: "Dhaka",
    travelerName: "James Carter", email: "james@example.com", phone: "+44 7700 900900", nationality: "British",
    checkIn: "2026-06-15", checkOut: "2026-06-18", nights: 3, roomType: "Business Room", guests: 1,
    status: "Checked-in", paymentStatus: "Paid", paymentMethod: "Card Payment",
    roomPrice: 9600, serviceFee: 768, totalPrice: 29568, createdAt: "2026-06-01",
  },
];

export const SEED_CUSTOMERS: Customer[] = [
  { id: "c1", hotelId: "h1", name: "Tanvir Ahmed", phone: "+880 1811 111111", email: "tanvir@example.com", nationality: "Bangladeshi", lastStay: "2026-05-20", totalBookings: 3, notes: "Prefers sea-view rooms." },
  { id: "c2", hotelId: "h1", name: "Nadia Islam", phone: "+880 1822 222222", email: "nadia@example.com", nationality: "Bangladeshi", lastStay: "2026-05-12", totalBookings: 1, notes: "Early check-in requested." },
  { id: "c3", hotelId: "h6", name: "James Carter", phone: "+44 7700 900900", email: "james@example.com", nationality: "British", lastStay: "2026-06-15", totalBookings: 2, notes: "Business traveler, needs invoice." },
];

export const SEED_DESTINATIONS: Destination[] = [
  { id: "d1", name: "Cox's Bazar", description: "Home to the world's longest natural sea beach with golden sand and sunsets.", image: IMG("photo-1507525428034-b723cf961d3e"), bestFor: "Beach holidays & families", hotelCount: 1, localServices: { transport: "Beach buggies, rental cars", food: "Fresh seafood, local Bengali cuisine", guide: "Beach & marine drive tours", attractions: "Himchari, Inani Beach, Marine Drive" } },
  { id: "d2", name: "Sylhet", description: "Lush tea gardens, rolling hills and serene natural beauty in the northeast.", image: IMG("photo-1582719478250-c89cae4dc85b"), bestFor: "Nature & weekend trips", hotelCount: 1, localServices: { transport: "CNG, rental jeeps", food: "Seven-layer tea, local cuisine", guide: "Tea garden & Ratargul tours", attractions: "Jaflong, Ratargul Swamp Forest, Lalakhal" } },
  { id: "d3", name: "Bandarban", description: "Bangladesh's hill capital with mountains, waterfalls and tribal culture.", image: IMG("photo-1464822759023-fed622ff2c3b"), bestFor: "Adventure & trekking", hotelCount: 1, localServices: { transport: "Chander Gari (jeep)", food: "Hill cuisine, bamboo chicken", guide: "Trekking & tribal village guides", attractions: "Nilgiri, Nilachal, Golden Temple" } },
  { id: "d4", name: "Rangamati", description: "The lake district with Kaptai Lake, hanging bridges and tribal heritage.", image: IMG("photo-1505228395891-9a51e7e86bf6"), bestFor: "Lakes & relaxation", hotelCount: 1, localServices: { transport: "Boats, auto-rickshaw", food: "Lake fish, tribal dishes", guide: "Lake & hanging bridge tours", attractions: "Kaptai Lake, Hanging Bridge, Shuvolong" } },
  { id: "d5", name: "Khulna", description: "Gateway to the Sundarbans, the world's largest mangrove forest.", image: IMG("photo-1518709268805-4e9042af2176"), bestFor: "Wildlife & eco-tours", hotelCount: 1, localServices: { transport: "Launch, rental cars", food: "River fish, local sweets", guide: "Sundarbans boat safari", attractions: "Sundarbans, Sixty Dome Mosque" } },
  { id: "d6", name: "Dhaka", description: "The vibrant capital city blending history, culture and modern business.", image: IMG("photo-1558431382-27e303142255"), bestFor: "Business & city breaks", hotelCount: 1, localServices: { transport: "Ride-share, metro rail", food: "Old Dhaka biryani, street food", guide: "Heritage & city tours", attractions: "Lalbagh Fort, Ahsan Manzil, Star Mosque" } },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  { name: "Basic", price: 1500, features: ["Reservation management", "Room inventory", "Customer database"] },
  { name: "Standard", price: 3000, highlight: true, features: ["Everything in Basic", "Analytics dashboard", "Verified listing"] },
  { name: "Premium", price: 6000, features: ["Everything in Standard", "Featured listing", "Advanced reports", "Priority support"] },
];

export const SEED_SUPPORT: SupportRequest[] = [
  { id: "s1", name: "Rezaul Karim", email: "rezaul@hotel.com", userType: "Hotel Owner", message: "How do I upgrade to the Premium plan?", date: "2026-06-09" },
  { id: "s2", name: "Sara Khan", email: "sara@example.com", userType: "Traveler", message: "Can I modify my booking dates?", date: "2026-06-11" },
];

export const PENDING_HOTELS: Hotel[] = [
  {
    id: "h7", name: "Patenga Beach Resort", location: "Cox's Bazar",
    description: "New beachfront resort awaiting verification.", images: [IMG("photo-1571896349842-33c89424de2d")],
    rating: 0, reviewCount: 0, verified: false, pending: true,
    amenities: ["Wi-Fi", "AC", "Sea View"], startingPrice: 4000, availableRooms: 15, totalRooms: 15,
    hotelType: "Resort", roomTypes: standardRoomTypes(4000), ownerName: "Jahid Hasan", phone: "+880 1717 700700", email: "jahid@patenga.com",
  },
  {
    id: "h8", name: "Tea County Sylhet", location: "Sylhet",
    description: "Boutique guest house near tea estates, pending review.", images: [IMG("photo-1564501049412-61c2a3083791")],
    rating: 0, reviewCount: 0, verified: false, pending: true,
    amenities: ["Wi-Fi", "Garden"], startingPrice: 2500, availableRooms: 8, totalRooms: 8,
    hotelType: "Guest House", roomTypes: standardRoomTypes(2500), ownerName: "Mitu Rahman", phone: "+880 1718 800800", email: "mitu@teacounty.com",
  },
];
