export enum ProductCategory {
  NECKLACE = 'Necklace',
  EARRINGS = 'Earrings',
  RINGS = 'Rings',
  BRACELETS = 'Bracelets',
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  rating: number;
  description: string;
  material: string;
  purity: string;
  weight: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Address {
  street: string;
  city: string;
  pincode: string;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  date: string;
  items: CartItem[];
  total: number;
  paymentMethod: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
  shippingAddress: Address;
}

export enum UserRole {
  GUEST = 'guest',
  CUSTOMER = 'customer',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface SalesDataPoint {
  name: string;
  sales: number;
  revenue: number;
}

export interface CategoryMetric {
  name: string;
  value: number;
}

export interface RegionMetric {
  region: string;
  sales: number;
}

export interface InsightResponse {
  summary: string;
  salesTrend: SalesDataPoint[];
  salesByCategory: CategoryMetric[];
  salesByRegion: RegionMetric[];
  recommendation: string;
}

export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  status: ReviewStatus;
}

export interface MarketRate {
  name: string;      // e.g. "Gold (24K)"
  unit: string;      // e.g. "/10g"
  yesterday: number; // raw number in ₹
  today: number;
  tomorrow: number;
  color: string;     // Tailwind text color class
}