import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  CircularProgress,
  Alert,
  Box,
  Button,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import RefreshIcon from '@mui/icons-material/Refresh';
import { ProductGrid } from './components/ProductGrid';
import { Filters } from './components/Filters';
import { ShoppingCart } from './components/ShoppingCart';
import { fetchProducts, fetchCategories } from './services/api';
import { filterProducts, getUniqueCategories } from './utils/filters';
import type { Product, CartItem, FilterState } from './types';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    priceSort: null,
    rating: null,
    category: null,
    searchQuery: '',
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [skip, setSkip] = useState(0);

  // Function to load products
  const loadProducts = useCallback(async (offset = 0) => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch products (30 products, with offset for variety)
      const productsData = await fetchProducts(30, undefined, offset);
      setAllProducts(productsData.products);
      setProducts(productsData.products);
      setSkip(offset);
      
      // Try to fetch categories (API service has fallback built-in)
      try {
        const categoriesData = await fetchCategories();
        setCategories(categoriesData);
      } catch (categoryError) {
        console.warn('Failed to fetch categories:', categoryError);
        // Use categories from products as fallback
        const categoriesSet = new Set(productsData.products.map(p => p.category));
        setCategories(Array.from(categoriesSet).sort());
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load products. Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products and categories on mount
  useEffect(() => {
    loadProducts(0);
  }, [loadProducts]);

  // Function to refresh/change products
  const handleRefreshProducts = () => {
    // Load products from a different offset to get different products
    const newOffset = skip === 0 ? 30 : (skip + 30) % 100; // Cycle through different sets
    loadProducts(newOffset);
  };

  // Apply filters whenever filters or allProducts change
  useEffect(() => {
    const filtered = filterProducts(allProducts, filters);
    setProducts(filtered);
  }, [filters, allProducts]);

  const handleAddToCart = useCallback((product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { product, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback(
    (productId: number, quantity: number) => {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    },
    []
  );

  const handleRemoveItem = useCallback((productId: number) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId)
    );
  }, []);

  const cartItemCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Betterway - Product Store
          </Typography>
          <IconButton
            color="inherit"
            onClick={() => setCartOpen(true)}
            aria-label="shopping cart"
          >
            <Badge badgeContent={cartItemCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={handleRefreshProducts}
              disabled={loading}
              sx={{ minWidth: 180 }}
            >
              {loading ? 'Loading...' : 'Change Products'}
            </Button>
          </Box>
          <Filters
            filters={filters}
            categories={categories.length > 0 ? categories : getUniqueCategories(allProducts)}
            onFilterChange={setFilters}
          />
        </Box>

        {loading ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '400px',
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <ProductGrid products={products} onAddToCart={handleAddToCart} />
        )}
      </Container>

      <ShoppingCart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </Box>
  );
}

export default App;

