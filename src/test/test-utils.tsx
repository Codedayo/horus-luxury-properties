import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { vi } from 'vitest';
import { AuthProvider } from '@/contexts/AuthContext';
import { Property, PropertyType, AmenityCategory, RuleCategory } from '@/types/property';

// Mock the real property service for tests
vi.mock('@/services/realPropertyService', () => ({
  realPropertyService: {
    getAllProperties: vi.fn().mockResolvedValue([
      {
        id: '1',
        title: 'Aman Venice - Grand Canal Palace',
        description: 'Experience the epitome of Venetian luxury in this 16th-century palace overlooking the Grand Canal.',
        location: {
          address: 'Palazzo Papadopoli, Calle Tiepolo 1364',
          city: 'Venice',
          country: 'Italy',
          coordinates: { lat: 45.4371, lng: 12.3326 }
        },
        price: {
          perNight: 3500,
          currency: 'EUR',
          originalPrice: 4200,
          discount: 17
        },
        images: [{ id: '1', url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop', alt: 'Aman Venice Palace exterior', isPrimary: true, order: 1 }],
        amenities: [{ id: '1', name: 'Private Boat Dock', category: AmenityCategory.SERVICES, icon: 'boat', included: true }],
        rules: [{ id: '1', rule: 'No smoking', category: RuleCategory.SMOKING }],
        host: { id: 'host1', name: 'Aman Resorts', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 4.9, responseTime: '1 hour', isSuperhost: true },
        propertyType: PropertyType.PALACE,
        bedrooms: 3,
        bathrooms: 4,
        maxGuests: 6,
        averageRating: 4.9,
        reviewCount: 127,
        isActive: true,
        featured: true,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-08-13T11:00:00Z'
      },
      {
        id: '2',
        title: 'Bora Bora Overwater Villa - Four Seasons',
        description: 'Float above crystal-clear turquoise waters in this exclusive overwater villa.',
        location: {
          address: 'Motu Tehotu, Bora Bora',
          city: 'Bora Bora',
          country: 'French Polynesia',
          coordinates: { lat: -16.5004, lng: -151.7415 }
        },
        price: {
          perNight: 2800,
          currency: 'USD',
          originalPrice: 3200,
          discount: 13
        },
        images: [{ id: '1', url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop', alt: 'Overwater villa exterior', isPrimary: true, order: 1 }],
        amenities: [{ id: '1', name: 'Private Infinity Pool', category: AmenityCategory.ESSENTIALS, icon: 'pool', included: true }],
        rules: [{ id: '1', rule: 'No shoes on glass floors', category: RuleCategory.GENERAL }],
        host: { id: 'host2', name: 'Four Seasons Bora Bora', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 4.8, responseTime: '30 minutes', isSuperhost: true },
        propertyType: PropertyType.VILLA,
        bedrooms: 2,
        bathrooms: 3,
        maxGuests: 4,
        averageRating: 4.8,
        reviewCount: 89,
        isActive: true,
        featured: true,
        createdAt: '2024-02-20T10:00:00Z',
        updatedAt: '2024-08-13T11:00:00Z'
      }
    ]),
    getFeaturedProperties: vi.fn().mockResolvedValue([
      {
        id: '1',
        title: 'Aman Venice - Grand Canal Palace',
        description: 'Experience the epitome of Venetian luxury in this 16th-century palace overlooking the Grand Canal.',
        location: {
          address: 'Palazzo Papadopoli, Calle Tiepolo 1364',
          city: 'Venice',
          country: 'Italy',
          coordinates: { lat: 45.4371, lng: 12.3326 }
        },
        price: {
          perNight: 3500,
          currency: 'EUR',
          originalPrice: 4200,
          discount: 17
        },
        images: [{ id: '1', url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop', alt: 'Aman Venice Palace exterior', isPrimary: true, order: 1 }],
        amenities: [{ id: '1', name: 'Private Boat Dock', category: AmenityCategory.SERVICES, icon: 'boat', included: true }],
        rules: [{ id: '1', rule: 'No smoking', category: RuleCategory.SMOKING }],
        host: { id: 'host1', name: 'Aman Resorts', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 4.9, responseTime: '1 hour', isSuperhost: true },
        propertyType: PropertyType.PALACE,
        bedrooms: 3,
        bathrooms: 4,
        maxGuests: 6,
        averageRating: 4.9,
        reviewCount: 127,
        isActive: true,
        featured: true,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-08-13T11:00:00Z'
      },
      {
        id: '2',
        title: 'Bora Bora Overwater Villa - Four Seasons',
        description: 'Float above crystal-clear turquoise waters in this exclusive overwater villa.',
        location: {
          address: 'Motu Tehotu, Bora Bora',
          city: 'Bora Bora',
          country: 'French Polynesia',
          coordinates: { lat: -16.5004, lng: -151.7415 }
        },
        price: {
          perNight: 2800,
          currency: 'USD',
          originalPrice: 3200,
          discount: 13
        },
        images: [{ id: '1', url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop', alt: 'Overwater villa exterior', isPrimary: true, order: 1 }],
        amenities: [{ id: '1', name: 'Private Infinity Pool', category: AmenityCategory.ESSENTIALS, icon: 'pool', included: true }],
        rules: [{ id: '1', rule: 'No shoes on glass floors', category: RuleCategory.GENERAL }],
        host: { id: 'host2', name: 'Four Seasons Bora Bora', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 4.8, responseTime: '30 minutes', isSuperhost: true },
        propertyType: PropertyType.VILLA,
        bedrooms: 2,
        bathrooms: 3,
        maxGuests: 4,
        averageRating: 4.8,
        reviewCount: 89,
        isActive: true,
        featured: true,
        createdAt: '2024-02-20T10:00:00Z',
        updatedAt: '2024-08-13T11:00:00Z'
      }
    ]),
    getPropertyById: vi.fn().mockImplementation((id: string) => {
      const properties = [
        {
          id: '1',
          title: 'Aman Venice - Grand Canal Palace',
          description: 'Experience the epitome of Venetian luxury in this 16th-century palace overlooking the Grand Canal.',
          location: {
            address: 'Palazzo Papadopoli, Calle Tiepolo 1364',
            city: 'Venice',
            country: 'Italy',
            coordinates: { lat: 45.4371, lng: 12.3326 }
          },
          price: {
            perNight: 3500,
            currency: 'EUR',
            originalPrice: 4200,
            discount: 17
          },
          images: [{ id: '1', url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop', alt: 'Aman Venice Palace exterior', isPrimary: true, order: 1 }],
          amenities: [{ id: '1', name: 'Private Boat Dock', category: AmenityCategory.SERVICES, icon: 'boat', included: true }],
          rules: [{ id: '1', rule: 'No smoking', category: RuleCategory.SMOKING }],
          host: { id: 'host1', name: 'Aman Resorts', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 4.9, responseTime: '1 hour', isSuperhost: true },
          propertyType: PropertyType.PALACE,
          bedrooms: 3,
          bathrooms: 4,
          maxGuests: 6,
          averageRating: 4.9,
          reviewCount: 127,
          isActive: true,
          featured: true,
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-08-13T11:00:00Z'
        },
        {
          id: '2',
          title: 'Bora Bora Overwater Villa - Four Seasons',
          description: 'Float above crystal-clear turquoise waters in this exclusive overwater villa.',
          location: {
            address: 'Motu Tehotu, Bora Bora',
            city: 'Bora Bora',
            country: 'French Polynesia',
            coordinates: { lat: -16.5004, lng: -151.7415 }
          },
          price: {
            perNight: 2800,
            currency: 'USD',
            originalPrice: 3200,
            discount: 13
          },
          images: [{ id: '1', url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop', alt: 'Overwater villa exterior', isPrimary: true, order: 1 }],
          amenities: [{ id: '1', name: 'Private Infinity Pool', category: AmenityCategory.ESSENTIALS, icon: 'pool', included: true }],
          rules: [{ id: '1', rule: 'No shoes on glass floors', category: RuleCategory.GENERAL }],
          host: { id: 'host2', name: 'Four Seasons Bora Bora', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 4.8, responseTime: '30 minutes', isSuperhost: true },
          propertyType: PropertyType.VILLA,
          bedrooms: 2,
          bathrooms: 3,
          maxGuests: 4,
          averageRating: 4.8,
          reviewCount: 89,
          isActive: true,
          featured: true,
          createdAt: '2024-02-20T10:00:00Z',
          updatedAt: '2024-08-13T11:00:00Z'
        }
      ];
      return Promise.resolve(properties.find(p => p.id === id) || null);
    }),
    searchProperties: vi.fn().mockResolvedValue([]),
    getPropertiesByLocation: vi.fn().mockResolvedValue([]),
    getPropertyStats: vi.fn().mockResolvedValue({ totalProperties: 100, averageRating: 4.7, totalBookings: 500, totalGuests: 1000 }),
    // Mock real-time subscription methods
    subscribeToPropertyUpdates: vi.fn().mockReturnValue({
      unsubscribe: vi.fn()
    }),
    subscribeToBookingUpdates: vi.fn().mockReturnValue({
      unsubscribe: vi.fn()
    })
  }
}));

// Mock the booking service for tests
vi.mock('@/services/bookingService', () => ({
  bookingService: {
    createBooking: vi.fn().mockResolvedValue({
      id: 'booking_1',
      propertyId: 'property_1',
      guestId: 'guest_1',
      hostId: 'host_1',
      checkIn: '2024-09-01',
      checkOut: '2024-09-05',
      guests: 2,
      totalPrice: 14000,
      status: 'confirmed',
      paymentStatus: 'paid',
      createdAt: '2024-08-13T10:00:00Z',
      updatedAt: '2024-08-13T10:00:00Z'
    }),
    getBookingById: vi.fn().mockResolvedValue({
      id: 'booking_1',
      propertyId: 'property_1',
      guestId: 'guest_1',
      hostId: 'host_1',
      checkIn: '2024-09-01',
      checkOut: '2024-09-05',
      guests: 2,
      totalPrice: 14000,
      status: 'confirmed',
      paymentStatus: 'paid',
      createdAt: '2024-08-13T10:00:00Z',
      updatedAt: '2024-08-13T10:00:00Z'
    }),
    getUserBookings: vi.fn().mockResolvedValue([]),
    cancelBooking: vi.fn().mockResolvedValue({ success: true }),
    checkAvailability: vi.fn().mockResolvedValue(true),
    getBookingStats: vi.fn().mockResolvedValue({
      totalBookings: 25,
      confirmedBookings: 20,
      pendingBookings: 3,
      cancelledBookings: 2,
      totalRevenue: 125000
    }),
    subscribeToBookingUpdates: vi.fn().mockReturnValue({
      unsubscribe: vi.fn()
    })
  }
}));

// Mock global objects
vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => vi.fn(),
    useLocation: () => ({ pathname: '/' }),
  };
});

vi.mock('@/components/ui/use-toast', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}));

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated
    removeListener: vi.fn(), // Deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock IntersectionObserver
class MockIntersectionObserver {
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  // Simulate an intersection event for testing
  simulateIntersect(entries: IntersectionObserverEntry[]) {
    this.callback(entries, this);
  }
  callback: IntersectionObserverCallback;
}
Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: MockIntersectionObserver,
});

// Mock ResizeObserver
Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  value: vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  })),
});

// Mock window.scrollTo
Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: vi.fn(),
});

// Mock fetch API
global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({}),
    ok: true,
    status: 200,
  } as Response)
);

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react';
export { customRender as render }; 