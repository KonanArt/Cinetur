// src/types/index.ts

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
}

export interface Movie {
  id: string;
  title: string;
  synopsis: string;
  duration: number;
  genre: string;
  rating: string;
  posterUrl?: string;
  trailerUrl?: string;
  director?: string;
  cast?: string;
  isActive: boolean;
  sessions?: Session[];
}

export interface Room {
  id: string;
  name: string;
  capacity: number;
  type: '2D' | '3D' | 'IMAX';
}

export interface Seat {
  id: string;
  roomId: string;
  row: string;
  number: number;
  type: 'STANDARD' | 'VIP' | 'WHEELCHAIR';
  isAvailable?: boolean;
}

export interface Session {
  id: string;
  movieId: string;
  roomId: string;
  dateTime: string;
  language: 'DUB' | 'LEG';
  price: number;
  isActive: boolean;
  movie?: Movie;
  room?: Room;
}

export interface Snack {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  category: 'FOOD' | 'DRINK' | 'COMBO';
}

export interface SnackItem {
  snack: Snack;
  quantity: number;
}

export interface SeatReservation {
  id: string;
  seat: Seat;
}

export interface Payment {
  id: string;
  amount: number;
  method: string;
  status: 'PENDING' | 'APPROVED' | 'DECLINED' | 'REFUNDED';
  transactionId?: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  userId: string;
  sessionId: string;
  totalAmount: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  qrCode?: string;
  createdAt: string;
  session: Session & { movie: Movie; room: Room };
  seats: SeatReservation[];
  snacks: { snack: Snack; quantity: number }[];
  payment?: Payment;
}
