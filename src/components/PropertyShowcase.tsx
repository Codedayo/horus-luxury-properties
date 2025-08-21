import React, { useState } from 'react';
import { Property } from '@/types/property';
import { Button } from '@/components/ui/button';
import { usePropertyData } from '@/hooks/usePropertyData';
import PropertyFilters from './PropertyShowcase/PropertyFilters';
import PropertyStats from './PropertyShowcase/PropertyStats';
import PropertyGrid from './PropertyShowcase/PropertyGrid';

interface PropertyShowcaseProps {
  title?: string;
  subtitle?: string;
  searchResults?: Property[];
  showGlobalStats?: boolean;
  showFilters?: boolean;
  showSearch?: boolean;
  maxProperties?: number;
  viewMode?: 'grid' | 'list';
  onViewModeChange?: (mode: 'grid' | 'list') => void;
}

const PropertyShowcase: React.FC<PropertyShowcaseProps> = ({
  title = "Featured Properties",
  subtitle = "Discover our handpicked luxury accommodations",
  searchResults,
  showGlobalStats = false,
  showFilters = true,
  showSearch = true,
  maxProperties,
  viewMode = 'grid',
  onViewModeChange
}) => {
  const [currentViewMode, setCurrentViewMode] = useState<'grid' | 'list'>(viewMode);

  // Use the custom hook for property data management
  const {
    loading,
    error,
    globalStats,
    sortedProperties,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    propertyTypeFilter,
    setPropertyTypeFilter,
    priceRange,
    setPriceRange,
    reloadProperties
  } = usePropertyData({
    searchResults,
    showGlobalStats,
    maxProperties
  });

  const handleViewModeChange = (mode: 'grid' | 'list') => {
    setCurrentViewMode(mode);
    if (onViewModeChange) {
      onViewModeChange(mode);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading properties...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={reloadProperties} variant="outline">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
      </div>

      {/* Global Stats */}
      {showGlobalStats && <PropertyStats stats={globalStats} />}

      {/* Search and Filters */}
      {(showSearch || showFilters) && (
        <PropertyFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          propertyTypeFilter={propertyTypeFilter}
          onPropertyTypeChange={setPropertyTypeFilter}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          showSearch={showSearch}
          showFilters={showFilters}
        />
      )}

      {/* Properties Grid/List */}
      <PropertyGrid
        properties={sortedProperties}
        viewMode={currentViewMode}
        onViewModeChange={handleViewModeChange}
        maxProperties={maxProperties}
      />
    </div>
  );
};

export default PropertyShowcase;
