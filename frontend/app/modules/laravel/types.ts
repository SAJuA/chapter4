export interface Product {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  image: string;
  stock: number;
  // Add other fields that your Laravel API returns
  created_at?: string;
}