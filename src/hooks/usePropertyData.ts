import { useState, useEffect, useCallback, useMemo } from 'react';
import { Property, PropertyType, AmenityCategory } from '@/types';
import { realPropertyService } from '@/services/realPropertyService';
import { useToast } from '@/hooks/use-toast';

interface UsePropertyDataProps {
  searchResults?: Property[];
  showGlobalStats?: boolean;
  maxProperties?: number;
}

interface UsePropertyDataReturn {
  properties: Property[];
  loading: boolean;
  error: string | null;
  globalStats: {
    totalProperties: number;
    averageRating: number;
    totalBookings: number;
    totalGuests: number;
  };
  sortedProperties: Property[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  propertyTypeFilter: string;
  setPropertyTypeFilter: (filter: string) => void;
  priceRange: string;
  setPriceRange: (range: string) => void;
  reloadProperties: () => void;
}

export const usePropertyData = ({
  searchResults,
  showGlobalStats = false,
  maxProperties
}: UsePropertyDataProps): UsePropertyDataReturn => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [propertyTypeFilter, setPropertyTypeFilter] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [globalStats, setGlobalStats] = useState({
    totalProperties: 0,
    averageRating: 0,
    totalBookings: 0,
    totalGuests: 0
  });

  const { toast } = useToast();

  // Mock properties data for development
  const mockProperties = useMemo((): Property[] => [
    {
      id: 'luxury-villa-bali-001',
      title: 'Oceanfront Villa Seminyak',
      description: 'Stunning 4-bedroom villa with infinity pool overlooking the Indian Ocean. Private beach access, gourmet kitchen, and 24/7 concierge service.',
      location: {
        city: 'Seminyak',
        country: 'Indonesia',
        address: 'Jl. Petitenget No. 123, Seminyak, Bali',
        coordinates: { lat: -8.6833, lng: 115.1667 }
      },
      price: { perNight: 850, currency: 'USD' },
      bedrooms: 4,
      bathrooms: 4,
      maxGuests: 8,
      propertyType: PropertyType.VILLA,
      isActive: true,
      featured: true,
      averageRating: 4.9,
      reviewCount: 127,
      amenities: [
        { id: '1', name: 'Private Pool', category: AmenityCategory.FEATURES, icon: '', included: true },
        { id: '2', name: 'Ocean View', category: AmenityCategory.LOCATION, icon: '', included: true },
        { id: '3', name: 'Beach Access', category: AmenityCategory.LOCATION, icon: '', included: true },
        { id: '4', name: 'Gourmet Kitchen', category: AmenityCategory.DINING, icon: '', included: true },
        { id: '5', name: 'Concierge Service', category: AmenityCategory.SERVICES, icon: '', included: true },
        { id: '6', name: 'WiFi', category: AmenityCategory.TECHNOLOGY, icon: '', included: true },
        { id: '7', name: 'Air Conditioning', category: AmenityCategory.ESSENTIALS, icon: '', included: true },
        { id: '8', name: 'Spa Services', category: AmenityCategory.WELLNESS, icon: '', included: true }
      ],
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', alt: 'Villa exterior', isPrimary: true, order: 0 },
        { id: '2', url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', alt: 'Pool view', isPrimary: false, order: 1 },
        { id: '3', url: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800', alt: 'Living area', isPrimary: false, order: 2 }
      ],
      rules: [],
      host: {
        id: 'host-001',
        name: 'Maria Santos',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
        rating: 4.9,
        responseTime: '1 hour',
        isSuperhost: true
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: 'penthouse-dubai-002',
      title: 'Burj Khalifa View Penthouse',
      description: 'Luxurious 3-bedroom penthouse with panoramic views of Dubai skyline and Burj Khalifa. Private terrace, home theater, and personal chef available.',
      location: {
        city: 'Dubai',
        country: 'UAE',
        address: 'Sheikh Mohammed Bin Rashid Blvd, Downtown Dubai',
        coordinates: { lat: 25.2048, lng: 55.2708 }
      },
      price: { perNight: 1200, currency: 'USD' },
      bedrooms: 3,
      bathrooms: 3,
      maxGuests: 6,
      propertyType: PropertyType.PENTHOUSE,
      isActive: true,
      featured: true,
      averageRating: 4.8,
      reviewCount: 89,
      amenities: [
        { id: '1', name: 'City View', category: AmenityCategory.LOCATION, icon: '', included: true },
        { id: '2', name: 'Private Terrace', category: AmenityCategory.FEATURES, icon: '', included: true },
        { id: '3', name: 'Home Theater', category: AmenityCategory.ENTERTAINMENT, icon: '', included: true },
        { id: '4', name: 'Chef Service', category: AmenityCategory.SERVICES, icon: '', included: true },
        { id: '5', name: 'Gym Access', category: AmenityCategory.WELLNESS, icon: '', included: true },
        { id: '6', name: 'Concierge', category: AmenityCategory.SERVICES, icon: '', included: true },
        { id: '7', name: 'WiFi', category: AmenityCategory.TECHNOLOGY, icon: '', included: true },
        { id: '8', name: 'Air Conditioning', category: AmenityCategory.ESSENTIALS, icon: '', included: true }
      ],
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800', alt: 'Penthouse view', isPrimary: true, order: 0 },
        { id: '2', url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800', alt: 'Living room', isPrimary: false, order: 1 },
        { id: '3', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', alt: 'Terrace', isPrimary: false, order: 2 }
      ],
      rules: [],
      host: {
        id: 'host-002',
        name: 'Ahmed Al Mansouri',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        rating: 4.8,
        responseTime: '2 hours',
        isSuperhost: true
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: 'villa-maldives-003',
      title: 'Overwater Villa Maldives',
      description: 'Exclusive overwater villa with glass floor panels, private infinity pool, and direct lagoon access. Perfect for honeymoons and romantic getaways.',
      location: {
        city: 'Male',
        country: 'Maldives',
        address: 'North Male Atoll, Maldives',
        coordinates: { lat: 4.1755, lng: 73.5093 }
      },
      price: { perNight: 1500, currency: 'USD' },
      bedrooms: 2,
      bathrooms: 2,
      maxGuests: 4,
      propertyType: PropertyType.VILLA,
      isActive: true,
      featured: true,
      averageRating: 4.9,
      reviewCount: 156,
      amenities: [
        { id: '1', name: 'Overwater Villa', category: AmenityCategory.FEATURES, icon: '', included: true },
        { id: '2', name: 'Glass Floor', category: AmenityCategory.FEATURES, icon: '', included: true },
        { id: '3', name: 'Private Pool', category: AmenityCategory.FEATURES, icon: '', included: true },
        { id: '4', name: 'Lagoon Access', category: AmenityCategory.LOCATION, icon: '', included: true },
        { id: '5', name: 'Spa Services', category: AmenityCategory.WELLNESS, icon: '', included: true },
        { id: '6', name: 'Water Sports', category: AmenityCategory.ACTIVITIES, icon: '', included: true },
        { id: '7', name: 'WiFi', category: AmenityCategory.TECHNOLOGY, icon: '', included: true },
        { id: '8', name: 'Air Conditioning', category: AmenityCategory.ESSENTIALS, icon: '', included: true }
      ],
      images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', alt: 'Overwater villa', isPrimary: true, order: 0 },
        { id: '2', url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', alt: 'Lagoon view', isPrimary: false, order: 1 },
        { id: '3', url: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800', alt: 'Interior', isPrimary: false, order: 2 }
      ],
      rules: [],
      host: {
        id: 'host-003',
        name: 'Isabella Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        rating: 4.9,
        responseTime: '30 minutes',
        isSuperhost: true
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    }
  ], []);

  // Load properties with real-time updates
  const loadProperties = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      let propertiesData: Property[];
      
      if (searchResults) {
        propertiesData = searchResults;
      } else {
        try {
          // Try to load from real service first
          propertiesData = await realPropertyService.getAllProperties();
          if (propertiesData.length === 0) {
            // Fallback to mock data if no real properties found
            propertiesData = mockProperties;
          }
        } catch (serviceError) {
          console.log('Using mock properties due to service error:', serviceError);
          propertiesData = mockProperties;
        }
      }
      
      setProperties(propertiesData);
      
      // Load global stats if needed
      if (showGlobalStats) {
        try {
          const stats = await realPropertyService.getPropertyStats();
          setGlobalStats(stats);
        } catch (statsError) {
          console.log('Using default stats due to service error:', statsError);
          setGlobalStats({
            totalProperties: propertiesData.length,
            averageRating: 4.8,
            totalBookings: 1250,
            totalGuests: 5000
          });
        }
      }
    } catch (err) {
      console.error('Error loading properties:', err);
      setError('Failed to load properties. Please try again.');
      toast({
        title: "Error",
        description: "Failed to load properties. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [searchResults, showGlobalStats, toast, mockProperties]);

  // Sort and filter properties
  const sortedProperties = useMemo(() => {
    let filtered = [...properties];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(query) ||
        property.location.city.toLowerCase().includes(query) ||
        property.location.country.toLowerCase().includes(query) ||
        property.description.toLowerCase().includes(query)
      );
    }

    // Apply property type filter
    if (propertyTypeFilter !== 'all') {
      filtered = filtered.filter(property => property.propertyType === propertyTypeFilter);
    }

    // Apply price range filter
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      filtered = filtered.filter(property => {
        const price = property.price.perNight;
        if (max) {
          return price >= min && price <= max;
        } else {
          return price >= min;
        }
      });
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price.perNight - b.price.perNight);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price.perNight - a.price.perNight);
        break;
      case 'rating':
        filtered.sort((a, b) => b.averageRating - a.averageRating);
        break;
      case 'reviews':
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    // Apply max properties limit
    if (maxProperties) {
      filtered = filtered.slice(0, maxProperties);
    }

    return filtered;
  }, [properties, searchQuery, sortBy, propertyTypeFilter, priceRange, maxProperties]);

  // Set up real-time subscriptions
  useEffect(() => {
    loadProperties();

    // Subscribe to real-time property updates
    const propertySubscription = realPropertyService.subscribeToPropertyUpdates((payload) => {
      console.log('Property update received:', payload);
      
      // Update properties based on the change
      if (payload.eventType === 'INSERT') {
        setProperties(prev => [payload.new as Property, ...prev]);
      } else if (payload.eventType === 'UPDATE') {
        setProperties(prev => prev.map(p => p.id === payload.new.id ? payload.new as Property : p));
      } else if (payload.eventType === 'DELETE') {
        setProperties(prev => prev.filter(p => p.id !== payload.old.id));
      }
    });

    // Subscribe to real-time booking updates for availability
    const bookingSubscription = realPropertyService.subscribeToBookingUpdates((payload) => {
      console.log('Booking update received:', payload);
      // Refresh properties to update availability
      loadProperties();
    });

    return () => {
      propertySubscription.unsubscribe();
      bookingSubscription.unsubscribe();
    };
  }, [loadProperties]);

  return {
    properties,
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
    reloadProperties: loadProperties
  };
};
