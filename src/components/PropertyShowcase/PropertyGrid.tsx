import React from 'react';
import { Button } from '@/components/ui/button';
import { Grid, List, Search } from 'lucide-react';
import PropertyCard from '../PropertyCard';
import { Property } from '@/types/property';

interface PropertyGridProps {
  properties: Property[];
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  maxProperties?: number;
}

const PropertyGrid: React.FC<PropertyGridProps> = ({
  properties,
  viewMode,
  onViewModeChange,
  maxProperties
}) => {
  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <Search className="h-12 w-12 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
        <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
      </div>
    );
  }

  return (
    <>
      {/* View Mode Toggle */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">View:</span>
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onViewModeChange('grid')}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onViewModeChange('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
        <div className="text-sm text-gray-600">
          {properties.length} property{properties.length !== 1 ? 'ies' : 'y'} found
        </div>
      </div>

      {/* Properties Grid/List */}
      <div className={viewMode === 'grid' 
        ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
        : 'space-y-4'
      }>
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            viewMode={viewMode}
          />
        ))}
      </div>

      {/* Load More Button */}
      {maxProperties && properties.length >= maxProperties && (
        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Load More Properties
          </Button>
        </div>
      )}
    </>
  );
};

export default PropertyGrid;
