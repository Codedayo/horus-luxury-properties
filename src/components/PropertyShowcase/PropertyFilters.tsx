import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { PropertyType } from '@/types/property';

interface PropertyFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  propertyTypeFilter: string;
  onPropertyTypeChange: (type: string) => void;
  priceRange: string;
  onPriceRangeChange: (range: string) => void;
  showSearch?: boolean;
  showFilters?: boolean;
}

const PropertyFilters: React.FC<PropertyFiltersProps> = ({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  propertyTypeFilter,
  onPropertyTypeChange,
  priceRange,
  onPriceRangeChange,
  showSearch = true,
  showFilters = true
}) => {
  if (!showSearch && !showFilters) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        {showSearch && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        )}

        {/* Sort */}
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger>
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="reviews">Most Reviewed</SelectItem>
          </SelectContent>
        </Select>

        {/* Property Type Filter */}
        {showFilters && (
          <Select value={propertyTypeFilter} onValueChange={onPropertyTypeChange}>
            <SelectTrigger>
              <SelectValue placeholder="Property Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value={PropertyType.VILLA}>Villa</SelectItem>
              <SelectItem value={PropertyType.PENTHOUSE}>Penthouse</SelectItem>
              <SelectItem value={PropertyType.APARTMENT}>Apartment</SelectItem>
              <SelectItem value={PropertyType.HOUSE}>House</SelectItem>
            </SelectContent>
          </Select>
        )}

        {/* Price Range Filter */}
        {showFilters && (
          <Select value={priceRange} onValueChange={onPriceRangeChange}>
            <SelectTrigger>
              <SelectValue placeholder="Price Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Prices</SelectItem>
              <SelectItem value="0-500">Under $500</SelectItem>
              <SelectItem value="500-1000">$500 - $1,000</SelectItem>
              <SelectItem value="1000-2000">$1,000 - $2,000</SelectItem>
              <SelectItem value="2000-">$2,000+</SelectItem>
            </SelectContent>
          </Select>
        )}
      </div>
    </div>
  );
};

export default PropertyFilters;
