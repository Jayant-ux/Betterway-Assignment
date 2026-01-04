export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  priceSort: 'low-high' | 'high-low' | null;
  rating: number | null;
  category: string | null;
  searchQuery: string;
}

export type PriceSortOption = 'low-high' | 'high-low' | null;

