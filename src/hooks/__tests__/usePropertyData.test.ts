import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { usePropertyData } from '../usePropertyData';
import { realPropertyService } from '@/services/realPropertyService';
import { Property, PropertyType } from '@/types/property';

// Mock the real property service
vi.mock('@/services/realPropertyService', () => ({
  realPropertyService: {
    getAllProperties: vi.fn(),
    getPropertyStats: vi.fn(),
    subscribeToPropertyUpdates: vi.fn(() => ({
      unsubscribe: vi.fn()
    })),
    subscribeToBookingUpdates: vi.fn(() => ({
      unsubscribe: vi.fn()
    }))
  }
}));

// Mock the toast hook
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: vi.fn()
  })
}));

const mockProperties: Property[] = [
  {
    id: 'test-1',
    title: 'Test Property 1',
    description: 'Test description 1',
    location: {
      city: 'Test City',
      country: 'Test Country',
      address: '123 Test St',
      coordinates: { lat: 0, lng: 0 }
    },
    price: { perNight: 100, currency: 'USD' },
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    propertyType: PropertyType.VILLA,
    isActive: true,
    featured: true,
    averageRating: 4.5,
    reviewCount: 10,
    amenities: [],
    images: [],
    rules: [],
    host: {
      id: 'host-1',
      name: 'Test Host',
      avatar: '',
      rating: 4.5,
      responseTime: '1 hour',
      isSuperhost: false
    },
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  },
  {
    id: 'test-2',
    title: 'Test Property 2',
    description: 'Test description 2',
    location: {
      city: 'Test City 2',
      country: 'Test Country 2',
      address: '456 Test St',
      coordinates: { lat: 1, lng: 1 }
    },
    price: { perNight: 200, currency: 'USD' },
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    propertyType: PropertyType.PENTHOUSE,
    isActive: true,
    featured: false,
    averageRating: 4.8,
    reviewCount: 15,
    amenities: [],
    images: [],
    rules: [],
    host: {
      id: 'host-2',
      name: 'Test Host 2',
      avatar: '',
      rating: 4.8,
      responseTime: '2 hours',
      isSuperhost: true
    },
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  }
];

describe('usePropertyData', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should load properties successfully', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);
    vi.mocked(realPropertyService.getPropertyStats).mockResolvedValue({
      totalProperties: 2,
      averageRating: 4.65,
      totalBookings: 50,
      totalGuests: 200
    });

    const { result } = renderHook(() => usePropertyData({
      showGlobalStats: true
    }));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.properties).toHaveLength(2);
    expect(result.current.sortedProperties).toHaveLength(2);
    expect(result.current.globalStats.totalProperties).toBe(2);
    expect(result.current.error).toBeNull();
  });

  it('should handle service errors gracefully', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockRejectedValue(new Error('Service error'));

    const { result } = renderHook(() => usePropertyData({}));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Should fallback to mock data
    expect(result.current.properties).toHaveLength(3); // Mock data has 3 properties
    expect(result.current.error).toBeNull();
  });

  it('should filter properties by search query', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);

    const { result } = renderHook(() => usePropertyData({}));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Set search query
    result.current.setSearchQuery('Property 1');

    expect(result.current.sortedProperties).toHaveLength(1);
    expect(result.current.sortedProperties[0].title).toBe('Test Property 1');
  });

  it('should filter properties by property type', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);

    const { result } = renderHook(() => usePropertyData({}));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Set property type filter
    result.current.setPropertyTypeFilter(PropertyType.VILLA);

    expect(result.current.sortedProperties).toHaveLength(1);
    expect(result.current.sortedProperties[0].propertyType).toBe(PropertyType.VILLA);
  });

  it('should filter properties by price range', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);

    const { result } = renderHook(() => usePropertyData({}));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Set price range filter
    result.current.setPriceRange('0-150');

    expect(result.current.sortedProperties).toHaveLength(1);
    expect(result.current.sortedProperties[0].price.perNight).toBe(100);
  });

  it('should sort properties by price low to high', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);

    const { result } = renderHook(() => usePropertyData({}));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Set sort by price low
    result.current.setSortBy('price-low');

    expect(result.current.sortedProperties[0].price.perNight).toBe(100);
    expect(result.current.sortedProperties[1].price.perNight).toBe(200);
  });

  it('should sort properties by price high to low', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);

    const { result } = renderHook(() => usePropertyData({}));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Set sort by price high
    result.current.setSortBy('price-high');

    expect(result.current.sortedProperties[0].price.perNight).toBe(200);
    expect(result.current.sortedProperties[1].price.perNight).toBe(100);
  });

  it('should sort properties by rating', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);

    const { result } = renderHook(() => usePropertyData({}));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Set sort by rating
    result.current.setSortBy('rating');

    expect(result.current.sortedProperties[0].averageRating).toBe(4.8);
    expect(result.current.sortedProperties[1].averageRating).toBe(4.5);
  });

  it('should limit properties when maxProperties is set', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);

    const { result } = renderHook(() => usePropertyData({
      maxProperties: 1
    }));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.sortedProperties).toHaveLength(1);
  });

  it('should use search results when provided', async () => {
    const { result } = renderHook(() => usePropertyData({
      searchResults: mockProperties
    }));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.properties).toHaveLength(2);
    expect(result.current.sortedProperties).toHaveLength(2);
  });

  it('should handle empty search results', async () => {
    const { result } = renderHook(() => usePropertyData({
      searchResults: []
    }));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.properties).toHaveLength(0);
    expect(result.current.sortedProperties).toHaveLength(0);
  });

  it('should reload properties when reloadProperties is called', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);

    const { result } = renderHook(() => usePropertyData({}));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Mock a new set of properties
    const newProperties = [...mockProperties, {
      ...mockProperties[0],
      id: 'test-3',
      title: 'Test Property 3'
    }];
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(newProperties);

    // Call reload
    result.current.reloadProperties();

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.properties).toHaveLength(3);
  });

  it('should set up real-time subscriptions', async () => {
    vi.mocked(realPropertyService.getAllProperties).mockResolvedValue(mockProperties);

    renderHook(() => usePropertyData({}));

    await waitFor(() => {
      expect(realPropertyService.subscribeToPropertyUpdates).toHaveBeenCalled();
      expect(realPropertyService.subscribeToBookingUpdates).toHaveBeenCalled();
    });
  });
});
