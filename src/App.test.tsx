import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import App from './App';
import * as api from './services/api';

// Mock the API
vi.mock('./services/api', () => ({
  fetchProducts: vi.fn(),
  fetchCategories: vi.fn(),
}));

const mockProducts = [
  {
    id: 1,
    title: 'Test Product 1',
    description: 'Description 1',
    price: 99.99,
    discountPercentage: 10,
    rating: 4.5,
    stock: 10,
    brand: 'Brand1',
    category: 'electronics',
    thumbnail: 'https://example.com/image1.jpg',
    images: [],
  },
  {
    id: 2,
    title: 'Test Product 2',
    description: 'Description 2',
    price: 49.99,
    discountPercentage: 5,
    rating: 3.5,
    stock: 0,
    brand: 'Brand2',
    category: 'clothing',
    thumbnail: 'https://example.com/image2.jpg',
    images: [],
  },
];

describe('App Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the app and displays products after loading', async () => {
    vi.mocked(api.fetchProducts).mockResolvedValue({
      products: mockProducts,
      total: 2,
      skip: 0,
      limit: 20,
    });
    vi.mocked(api.fetchCategories).mockResolvedValue(['electronics', 'clothing']);

    render(<App />);

    // Check for loading state
    expect(screen.getByRole('progressbar')).toBeInTheDocument();

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText('Test Product 1')).toBeInTheDocument();
    });

    expect(screen.getByText('Test Product 2')).toBeInTheDocument();
  });

  it('displays error message when API fails', async () => {
    vi.mocked(api.fetchProducts).mockRejectedValue(new Error('API Error'));
    vi.mocked(api.fetchCategories).mockRejectedValue(new Error('API Error'));

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/failed to load products/i)).toBeInTheDocument();
    });
  });
});

