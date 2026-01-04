import type { Product, ProductsResponse } from '@/types';

const API_BASE_URL = 'https://dummyjson.com/products';

/**
 * Fetches products from the DummyJSON API
 * @param limit - Maximum number of products to fetch (default: 30)
 * @param category - Optional category to filter products
 * @param skip - Number of products to skip (for pagination)
 * @returns Promise with products response
 */
export const fetchProducts = async (
  limit = 30,
  category?: string,
  skip = 0
): Promise<ProductsResponse> => {
  try {
    let url = `${API_BASE_URL}?limit=${limit}&skip=${skip}`;
    
    // If category is specified, fetch products from that category
    if (category) {
      url = `${API_BASE_URL}/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.statusText}`);
    }
    
    const data: ProductsResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

/**
 * Fetches all categories from the API
 * @returns Promise with array of category strings
 */
export const fetchCategories = async (): Promise<string[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/categories`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.statusText}`);
    }
    
    const data = await response.json();
    // Handle different response formats
    if (Array.isArray(data)) {
      return data;
    } else if (data && Array.isArray(data.categories)) {
      return data.categories;
    } else {
      // Fallback: extract categories from products
      const productsData = await fetchProducts(100);
      const categoriesSet = new Set(productsData.products.map(p => p.category));
      return Array.from(categoriesSet).sort();
    }
  } catch (error) {
    console.error('Error fetching categories:', error);
    // Fallback: extract categories from products
    try {
      const productsData = await fetchProducts(100);
      const categoriesSet = new Set(productsData.products.map(p => p.category));
      return Array.from(categoriesSet).sort();
    } catch (fallbackError) {
      console.error('Error in fallback category fetch:', fallbackError);
      throw error;
    }
  }
};

