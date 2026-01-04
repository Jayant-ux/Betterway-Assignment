import { describe, it, expect } from 'vitest';
import { filterProducts, getUniqueCategories } from './filters';
import type { Product, FilterState } from '@/types';

const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Laptop',
    description: 'High performance laptop',
    price: 999.99,
    discountPercentage: 10,
    rating: 4.5,
    stock: 10,
    brand: 'TechBrand',
    category: 'electronics',
    thumbnail: 'https://example.com/laptop.jpg',
    images: [],
  },
  {
    id: 2,
    title: 'T-Shirt',
    description: 'Cotton t-shirt',
    price: 19.99,
    discountPercentage: 5,
    rating: 3.5,
    stock: 50,
    brand: 'FashionBrand',
    category: 'clothing',
    thumbnail: 'https://example.com/tshirt.jpg',
    images: [],
  },
  {
    id: 3,
    title: 'Smartphone',
    description: 'Latest smartphone',
    price: 799.99,
    discountPercentage: 15,
    rating: 4.8,
    stock: 5,
    brand: 'TechBrand',
    category: 'electronics',
    thumbnail: 'https://example.com/phone.jpg',
    images: [],
  },
];

describe('filterProducts', () => {
  it('returns all products when no filters are applied', () => {
    const filters: FilterState = {
      priceSort: null,
      rating: null,
      category: null,
      searchQuery: '',
    };

    const result = filterProducts(mockProducts, filters);
    expect(result).toHaveLength(3);
  });

  it('filters by search query', () => {
    const filters: FilterState = {
      priceSort: null,
      rating: null,
      category: null,
      searchQuery: 'laptop',
    };

    const result = filterProducts(mockProducts, filters);
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Laptop');
  });

  it('filters by category', () => {
    const filters: FilterState = {
      priceSort: null,
      rating: null,
      category: 'electronics',
      searchQuery: '',
    };

    const result = filterProducts(mockProducts, filters);
    expect(result).toHaveLength(2);
    expect(result.every((p) => p.category === 'electronics')).toBe(true);
  });

  it('filters by rating', () => {
    const filters: FilterState = {
      priceSort: null,
      rating: 4.5,
      category: null,
      searchQuery: '',
    };

    const result = filterProducts(mockProducts, filters);
    expect(result).toHaveLength(2);
    expect(result.every((p) => p.rating >= 4.5)).toBe(true);
  });

  it('sorts by price low to high', () => {
    const filters: FilterState = {
      priceSort: 'low-high',
      rating: null,
      category: null,
      searchQuery: '',
    };

    const result = filterProducts(mockProducts, filters);
    expect(result[0].price).toBe(19.99);
    expect(result[result.length - 1].price).toBe(999.99);
  });

  it('sorts by price high to low', () => {
    const filters: FilterState = {
      priceSort: 'high-low',
      rating: null,
      category: null,
      searchQuery: '',
    };

    const result = filterProducts(mockProducts, filters);
    expect(result[0].price).toBe(999.99);
    expect(result[result.length - 1].price).toBe(19.99);
  });

  it('applies multiple filters simultaneously', () => {
    const filters: FilterState = {
      priceSort: 'low-high',
      rating: 4.0,
      category: 'electronics',
      searchQuery: '',
    };

    const result = filterProducts(mockProducts, filters);
    expect(result).toHaveLength(2);
    expect(result[0].price).toBe(799.99);
  });
});

describe('getUniqueCategories', () => {
  it('returns unique categories from products', () => {
    const categories = getUniqueCategories(mockProducts);
    expect(categories).toHaveLength(2);
    expect(categories).toContain('clothing');
    expect(categories).toContain('electronics');
  });

  it('returns empty array for empty products array', () => {
    const categories = getUniqueCategories([]);
    expect(categories).toHaveLength(0);
  });
});

