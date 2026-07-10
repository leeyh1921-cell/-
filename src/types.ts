export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'eotang' | 'makguksu' | 'side' | 'seasonal';
  imageUrl: string;
  tags?: string[];
  isPopular?: boolean;
  isBest?: boolean;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableType: 'general' | 'window' | 'room' | 'group';
  notes?: string;
  createdAt: string;
  status: 'confirmed' | 'cancelled';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  platform: 'naver' | 'google';
  url?: string;
}
