export interface Room {
  id: number;
  type: string;
  price: number;
  capacity: number;
  availability: boolean;
  description?: string;
}

export interface Hotel {
  id: number;
  name: string;
  location: string;
  rating: number;
  pricePerNight: number;
  description: string;
  amenities: string[];
  imageUrls: string[];
  rooms: Room[];
}

export interface User {
  id: string; // Supabase auth user ID
  name: string;
  email: string;
  isAdmin?: boolean;
}

export interface Booking {
  id: string;
  hotel: Hotel;
  room: Room;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  user: User;
  totalPrice: number;
  guestName: string;
  nationalId: string;
  phoneNumber: string;
  country: string;
}

export interface TeamMember {
  id: number;
  name: string;
  universityId: string;
  imageUrl: string;
}