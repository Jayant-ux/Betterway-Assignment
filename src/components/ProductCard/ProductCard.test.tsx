import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from './ProductCard';
import type { Product } from '@/types';

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  description: 'This is a test product',
  price: 99.99,
  discountPercentage: 10,
  rating: 4.5,
  stock: 10,
  brand: 'TestBrand',
  category: 'electronics',
  thumbnail: 'https://example.com/image.jpg',
  images: ['https://example.com/image.jpg'],
};

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    const onAddToCart = vi.fn();
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getByText('In Stock')).toBeInTheDocument();
  });

  it('calls onAddToCart when Add to Cart button is clicked', () => {
    const onAddToCart = vi.fn();
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />);

    const addButton = screen.getByRole('button', { name: /add to cart/i });
    fireEvent.click(addButton);

    expect(onAddToCart).toHaveBeenCalledWith(mockProduct);
  });

  it('disables Add to Cart button when product is out of stock', () => {
    const outOfStockProduct = { ...mockProduct, stock: 0 };
    const onAddToCart = vi.fn();
    render(<ProductCard product={outOfStockProduct} onAddToCart={onAddToCart} />);

    const addButton = screen.getByRole('button', { name: /add to cart/i });
    expect(addButton).toBeDisabled();
    expect(screen.getByText('Out of stock')).toBeInTheDocument();
  });
});

