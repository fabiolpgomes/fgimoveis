
export type TransactionType = 'Venda' | 'Aluguel';

export interface Property {
  id: string;
  title: string;
  description: string;
  type: string;
  transaction: TransactionType;
  price: number;
  area: number; // in square meters
  bedrooms: number;
  bathrooms: number;
  garageSpaces: number;
  address: string;
  city: string;
  state: string;
  country: string; // Novo campo
  images: string[];
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  ownerId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  favoriteIds: string[];
}

export interface Filter {
  type: string;
  transaction: 'all' | TransactionType;
  country: string; // Novo filtro
  city: string;
  minPrice: number;
  maxPrice: number;
  minArea: number;
  maxArea: number;
}

// Google Identity Services Types
declare global {
  interface Window {
    google: any;
  }
  const google: any;
}
