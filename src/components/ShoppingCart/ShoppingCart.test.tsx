import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ShoppingCart } from './ShoppingCart';
import type { CartItem, Product } from '@/types';

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  description: 'Test description',
  price: 99.99,
  discountPercentage: 10,
  rating: 4.5,
  stock: 10,
  brand: 'TestBrand',
  category: 'electronics',
  thumbnail: 'https://example.com/image.jpg',
  images: [],
};

const mockCartItems: CartItem[] = [
  { product: mockProduct, quantity: 2 },
];

describe('ShoppingCart', () => {
  it('renders empty cart message when cart is empty', () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemoveItem = vi.fn();

    render(
      <ShoppingCart
        open={true}
        onClose={onClose}
        cartItems={[]}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={onRemoveItem}
      />
    );

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });

  it('renders cart items when cart has items', () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemoveItem = vi.fn();

    render(
      <ShoppingCart
        open={true}
        onClose={onClose}
        cartItems={mockCartItems}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={onRemoveItem}
      />
    );

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$199.98')).toBeInTheDocument(); // 99.99 * 2
  });

  it('calculates total price correctly', () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemoveItem = vi.fn();

    render(
      <ShoppingCart
        open={true}
        onClose={onClose}
        cartItems={mockCartItems}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={onRemoveItem}
      />
    );

    expect(screen.getByText('$199.98')).toBeInTheDocument();
  });

  it('calls onRemoveItem when delete button is clicked', () => {
    const onClose = vi.fn();
    const onUpdateQuantity = vi.fn();
    const onRemoveItem = vi.fn();

    render(
      <ShoppingCart
        open={true}
        onClose={onClose}
        cartItems={mockCartItems}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={onRemoveItem}
      />
    );

    const removeButton = screen.getByLabelText(/remove.*from cart/i);
    fireEvent.click(removeButton);
    expect(onRemoveItem).toHaveBeenCalledWith(mockProduct.id);
  });
});

