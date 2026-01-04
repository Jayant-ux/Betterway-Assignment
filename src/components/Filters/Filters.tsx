import React from 'react';
import {
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Rating,
  Typography,
  Paper,
} from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import type { FilterState } from '@/types';

interface FiltersProps {
  filters: FilterState;
  categories: string[];
  onFilterChange: (filters: FilterState) => void;
}

export const Filters: React.FC<FiltersProps> = ({
  filters,
  categories,
  onFilterChange,
}) => {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({
      ...filters,
      searchQuery: event.target.value,
    });
  };

  const handlePriceSortChange = (value: 'low-high' | 'high-low' | null) => {
    onFilterChange({
      ...filters,
      priceSort: value,
    });
  };

  const handleRatingChange = (rating: number | null) => {
    onFilterChange({
      ...filters,
      rating: rating === filters.rating ? null : rating,
    });
  };

  const handleCategoryChange = (category: string) => {
    onFilterChange({
      ...filters,
      category: category === filters.category ? null : category,
    });
  };

  const handleClearFilters = () => {
    onFilterChange({
      priceSort: null,
      rating: null,
      category: null,
      searchQuery: '',
    });
  };

  const hasActiveFilters =
    filters.priceSort !== null ||
    filters.rating !== null ||
    filters.category !== null ||
    filters.searchQuery.trim() !== '';

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Search Products"
          variant="outlined"
          fullWidth
          value={filters.searchQuery}
          onChange={handleSearchChange}
          placeholder="Search by name, brand, or category..."
        />

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>Price Sort</InputLabel>
            <Select
              value={filters.priceSort || ''}
              label="Price Sort"
              onChange={(e) =>
                handlePriceSortChange(
                  (e.target.value as 'low-high' | 'high-low' | null) || null
                )
              }
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="low-high">Low - High</MenuItem>
              <MenuItem value="high-low">High - Low</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={filters.category || ''}
              label="Category"
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <MenuItem value="">All Categories</MenuItem>
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2">Rating:</Typography>
            <Rating
              value={filters.rating || 0}
              onChange={(_, newValue) => handleRatingChange(newValue)}
              size="medium"
            />
            {filters.rating && (
              <Typography variant="body2" color="text.secondary">
                {filters.rating}+
              </Typography>
            )}
          </Box>

          {hasActiveFilters && (
            <Button
              variant="outlined"
              startIcon={<ClearIcon />}
              onClick={handleClearFilters}
              sx={{ ml: 'auto' }}
            >
              Clear All Filters
            </Button>
          )}
        </Box>
      </Box>
    </Paper>
  );
};

