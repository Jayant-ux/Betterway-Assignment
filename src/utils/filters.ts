import type { Product, FilterState } from '@/types';

/**
 * Filters and sorts products based on filter state
 * @param products - Array of products to filter
 * @param filters - Filter state object
 * @returns Filtered and sorted array of products
 */
export const filterProducts = (
  products: Product[],
  filters: FilterState
): Product[] => {
  let filtered = [...products];

  // Apply search filter
  if (filters.searchQuery.trim()) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (product) =>
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }

  // Apply category filter
  if (filters.category) {
    filtered = filtered.filter(
      (product) => product.category === filters.category
    );
  }

  // Apply rating filter
  if (filters.rating !== null) {
    filtered = filtered.filter(
      (product) => Math.floor(product.rating) >= filters.rating!
    );
  }

  // Apply price sorting
  if (filters.priceSort === 'low-high') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filters.priceSort === 'high-low') {
    filtered.sort((a, b) => b.price - a.price);
  }

  return filtered;
};

/**
 * Gets unique categories from products array
 * @param products - Array of products
 * @returns Array of unique category strings
 */
export const getUniqueCategories = (products: Product[]): string[] => {
  const categories = new Set(products.map((product) => product.category));
  return Array.from(categories).sort();
};

