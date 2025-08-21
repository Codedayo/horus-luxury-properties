import { Property, SearchFilters as SearchFiltersType, SearchResult } from '@/types/property';
import { realPropertyService } from './realPropertyService';

class SearchService {
  /**
   * Search properties with real-time data
   */
  async searchProperties(filters: SearchFiltersType): Promise<SearchResult> {
    try {
      // Get real-time properties from database
      const allProperties = await realPropertyService.getAllProperties();
      let filteredProperties = [...allProperties];

      // Apply location filter
      if (filters.location) {
        const searchTerm = filters.location.toLowerCase();
        filteredProperties = filteredProperties.filter(property => 
          property.location.city.toLowerCase().includes(searchTerm) ||
          property.location.country.toLowerCase().includes(searchTerm) ||
          property.location.address.toLowerCase().includes(searchTerm)
        );
      }

      // Apply date filters (for future booking functionality)
      if (filters.checkIn && filters.checkOut) {
        // For now, just filter by availability (all properties are available)
        // In real implementation, this would check booking conflicts
        filteredProperties = filteredProperties.filter(property => property.isActive);
      }

      // Apply guest filter
      if (filters.guests) {
        filteredProperties = filteredProperties.filter(property =>
          property.maxGuests >= filters.guests!
        );
      }

      // Apply price range filter
      if (filters.priceRange) {
        filteredProperties = filteredProperties.filter(property => {
          const price = property.price.perNight;
          return price >= filters.priceRange!.min && price <= filters.priceRange!.max;
        });
      }

      // Apply property type filter
      if (filters.propertyTypes && filters.propertyTypes.length > 0) {
        filteredProperties = filteredProperties.filter(property =>
          filters.propertyTypes!.includes(property.propertyType)
        );
      }

      // Apply amenities filter
      if (filters.amenities && filters.amenities.length > 0) {
        filteredProperties = filteredProperties.filter(property =>
          filters.amenities!.every(amenity => 
            property.amenities.some(a => a.name.toLowerCase().includes(amenity.toLowerCase()))
          )
        );
      }

      // Apply instant bookable filter
      if (filters.instantBookable !== undefined) {
        filteredProperties = filteredProperties.filter(property =>
          property.instantBookable === filters.instantBookable
        );
      }

      // Apply superhost filter
      if (filters.superhost) {
        filteredProperties = filteredProperties.filter(property =>
          property.host.isSuperhost
        );
      }

      // Apply rating filter
      if (filters.rating) {
        filteredProperties = filteredProperties.filter(property =>
          property.averageRating >= filters.rating!
        );
      }

      // Apply bedroom filter
      if (filters.bedrooms) {
        filteredProperties = filteredProperties.filter(property =>
          property.bedrooms >= filters.bedrooms!
        );
      }

      // Apply bathroom filter
      if (filters.bathrooms) {
        filteredProperties = filteredProperties.filter(property =>
          property.bathrooms >= filters.bathrooms!
        );
      }

      // Sort by relevance (rating * review count)
      filteredProperties.sort((a, b) => {
        const scoreA = a.averageRating * Math.log(a.reviewCount + 1);
        const scoreB = b.averageRating * Math.log(b.reviewCount + 1);
        return scoreB - scoreA;
      });

      return {
        properties: filteredProperties,
        total: filteredProperties.length,
        page: 1,
        limit: filteredProperties.length,
        hasMore: false
      };
    } catch (error) {
      console.error('Error searching properties:', error);
      return {
        properties: [],
        total: 0,
        page: 1,
        limit: 0,
        hasMore: false
      };
    }
  }

  /**
   * Get featured properties
   */
  async getFeaturedProperties(limit: number = 6): Promise<Property[]> {
    try {
      return await realPropertyService.getFeaturedProperties();
    } catch (error) {
      console.error('Error getting featured properties:', error);
      return [];
    }
  }

  /**
   * Get properties by location
   */
  async getPropertiesByLocation(location: string): Promise<Property[]> {
    try {
      return await realPropertyService.getPropertiesByLocation(location);
    } catch (error) {
      console.error('Error getting properties by location:', error);
      return [];
    }
  }

  /**
   * Get property suggestions for search
   */
  async getSearchSuggestions(query: string): Promise<string[]> {
    try {
      const allProperties = await realPropertyService.getAllProperties();
      const suggestions = new Set<string>();

      const searchTerm = query.toLowerCase();
      
      allProperties.forEach(property => {
        if (property.location.city.toLowerCase().includes(searchTerm)) {
          suggestions.add(property.location.city);
        }
        if (property.location.country.toLowerCase().includes(searchTerm)) {
          suggestions.add(property.location.country);
        }
      });

      return Array.from(suggestions).slice(0, 5);
    } catch (error) {
      console.error('Error getting search suggestions:', error);
      return [];
    }
  }

  /**
   * Get popular destinations
   */
  async getPopularDestinations(): Promise<Array<{ location: string; count: number; image: string }>> {
    try {
      const allProperties = await realPropertyService.getAllProperties();
      const destinations = new Map<string, { count: number; image: string }>();

      allProperties.forEach(property => {
        const location = `${property.location.city}, ${property.location.country}`;
        const image = property.images.find(img => img.isPrimary)?.url || property.images[0]?.url || '';
        
        if (destinations.has(location)) {
          destinations.get(location)!.count++;
        } else {
          destinations.set(location, { count: 1, image });
        }
      });

      return Array.from(destinations.entries())
        .map(([location, data]) => ({ location, ...data }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 6);
    } catch (error) {
      console.error('Error getting popular destinations:', error);
      return [];
    }
  }

  /**
   * Get property statistics
   */
  async getPropertyStats(): Promise<{
    totalProperties: number;
    averageRating: number;
    totalBookings: number;
    totalGuests: number;
  }> {
    try {
      return await realPropertyService.getPropertyStats();
    } catch (error) {
      console.error('Error getting property stats:', error);
      return {
        totalProperties: 0,
        averageRating: 0,
        totalBookings: 0,
        totalGuests: 0
      };
    }
  }

  /**
   * Get similar properties
   */
  async getSimilarProperties(propertyId: string, limit: number = 4): Promise<Property[]> {
    try {
      const allProperties = await realPropertyService.getAllProperties();
      const targetProperty = allProperties.find(p => p.id === propertyId);
      
      if (!targetProperty) return [];

      // Find properties with similar characteristics
      const similar = allProperties
        .filter(p => p.id !== propertyId)
        .map(property => {
          let score = 0;
          
          // Same location
          if (property.location.country === targetProperty.location.country) score += 3;
          if (property.location.city === targetProperty.location.city) score += 2;
          
          // Same property type
          if (property.propertyType === targetProperty.propertyType) score += 2;
          
          // Similar price range (within 30%)
          const priceDiff = Math.abs(property.price.perNight - targetProperty.price.perNight) / targetProperty.price.perNight;
          if (priceDiff <= 0.3) score += 1;
          
          // Similar amenities
          const commonAmenities = property.amenities.filter(a => 
            targetProperty.amenities.some(ta => ta.name.toLowerCase().includes(a.name.toLowerCase()))
          ).length;
          score += commonAmenities * 0.5;
          
          return { property, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(item => item.property);

      return similar;
    } catch (error) {
      console.error('Error getting similar properties:', error);
      return [];
    }
  }
}

export const searchService = new SearchService(); 