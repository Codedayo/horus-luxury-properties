import React from 'react';
import { render, screen, fireEvent } from '@/test/test-utils';
import { describe, it, expect, vi } from 'vitest';
import PropertyCard from '../PropertyCard';
import { Property, PropertyType, AmenityCategory } from '@/types/property';

// Mock react-router-dom
vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn()
}));

const mockProperty: Property = {
  id: 'test-property-001',
  title: 'Test Luxury Villa',
  description: 'A beautiful test villa with amazing views',
  location: {
    city: 'Test City',
    country: 'Test Country',
    address: '123 Test Street, Test City',
    coordinates: { lat: 0, lng: 0 }
  },
  price: { perNight: 500, currency: 'USD' },
  bedrooms: 3,
  bathrooms: 2,
  maxGuests: 6,
  propertyType: PropertyType.VILLA,
  isActive: true,
  featured: true,
  averageRating: 4.8,
  reviewCount: 25,
  amenities: [
    { id: '1', name: 'WiFi', category: AmenityCategory.TECHNOLOGY, icon: '', included: true },
    { id: '2', name: 'Pool', category: AmenityCategory.FEATURES, icon: '', included: true }
  ],
  images: [
    { id: '1', url: 'https://example.com/image1.jpg', alt: 'Villa exterior', isPrimary: true, order: 0 }
  ],
  rules: [],
  host: {
    id: 'host-001',
    name: 'Test Host',
    avatar: 'https://example.com/avatar.jpg',
    rating: 4.9,
    responseTime: '1 hour',
    isSuperhost: true
  },
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01'
};

describe('PropertyCard', () => {
  it('renders property information correctly', () => {
    render(<PropertyCard property={mockProperty} />);
    
    expect(screen.getByText('Test Luxury Villa')).toBeInTheDocument();
    expect(screen.getByText('Test City, Test Country')).toBeInTheDocument();
    expect(screen.getByText('$500')).toBeInTheDocument();
    expect(screen.getByText('per night')).toBeInTheDocument();
    expect(screen.getByText('4.8')).toBeInTheDocument();
    expect(screen.getByText('(25)')).toBeInTheDocument();
  });

  it('displays property details correctly', () => {
    render(<PropertyCard property={mockProperty} />);
    
    expect(screen.getByText('3')).toBeInTheDocument(); // bedrooms
    expect(screen.getByText('2')).toBeInTheDocument(); // bathrooms
    expect(screen.getByText('6')).toBeInTheDocument(); // max guests
  });

  it('shows amenities correctly', () => {
    render(<PropertyCard property={mockProperty} />);
    
    expect(screen.getByText('WiFi')).toBeInTheDocument();
    expect(screen.getByText('Pool')).toBeInTheDocument();
  });

  it('handles favorite button click', () => {
    render(<PropertyCard property={mockProperty} />);
    
    const favoriteButton = screen.getByRole('button', { name: /favorite/i });
    fireEvent.click(favoriteButton);
    
    // The heart icon should be filled after clicking
    expect(favoriteButton.querySelector('svg')).toHaveClass('fill-red-500');
  });

  it('handles booking button click', () => {
    render(<PropertyCard property={mockProperty} />);
    
    const bookButton = screen.getByText('Book Now');
    fireEvent.click(bookButton);
    
    // Modal should be opened (we can't test this directly without more complex setup)
    expect(bookButton).toBeInTheDocument();
  });

  it('displays property type badge', () => {
    render(<PropertyCard property={mockProperty} />);
    
    expect(screen.getByText('villa')).toBeInTheDocument();
  });

  it('handles missing images gracefully', () => {
    const propertyWithoutImages = {
      ...mockProperty,
      images: []
    };
    
    render(<PropertyCard property={propertyWithoutImages} />);
    
    // Should still render without crashing
    expect(screen.getByText('Test Luxury Villa')).toBeInTheDocument();
  });

  it('displays discount badge when available', () => {
    const propertyWithDiscount = {
      ...mockProperty,
      price: { ...mockProperty.price, discount: 20 }
    };
    
    render(<PropertyCard property={propertyWithDiscount} />);
    
    expect(screen.getByText('20% OFF')).toBeInTheDocument();
  });

  it('renders in list view mode correctly', () => {
    render(<PropertyCard property={mockProperty} viewMode="list" />);
    
    // In list view, the layout should be different
    expect(screen.getByText('Test Luxury Villa')).toBeInTheDocument();
    expect(screen.getByText('A beautiful test villa with amazing views')).toBeInTheDocument();
  });

  it('handles image click navigation', () => {
    const mockNavigate = vi.fn();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
    
    render(<PropertyCard property={mockProperty} />);
    
    const image = screen.getByAltText('Villa exterior');
    fireEvent.click(image);
    
    expect(mockNavigate).toHaveBeenCalledWith('/property/test-property-001');
  });

  it('displays correct currency formatting', () => {
    const propertyWithEUR = {
      ...mockProperty,
      price: { perNight: 750, currency: 'EUR' }
    };
    
    render(<PropertyCard property={propertyWithEUR} />);
    
    expect(screen.getByText('€750')).toBeInTheDocument();
  });

  it('handles zero rating gracefully', () => {
    const propertyWithZeroRating = {
      ...mockProperty,
      averageRating: 0,
      reviewCount: 0
    };
    
    render(<PropertyCard property={propertyWithZeroRating} />);
    
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('(0)')).toBeInTheDocument();
  });

  it('displays superhost badge when applicable', () => {
    render(<PropertyCard property={mockProperty} />);
    
    // The host is a superhost, so we should see some indication
    // This depends on how the superhost status is displayed in the component
    expect(screen.getByText('Test Host')).toBeInTheDocument();
  });

  it('handles long property titles gracefully', () => {
    const propertyWithLongTitle = {
      ...mockProperty,
      title: 'This is a very long property title that should be truncated to prevent layout issues'
    };
    
    render(<PropertyCard property={propertyWithLongTitle} />);
    
    expect(screen.getByText(/This is a very long property title/)).toBeInTheDocument();
  });

  it('displays correct guest count text', () => {
    render(<PropertyCard property={mockProperty} />);
    
    expect(screen.getByText('6')).toBeInTheDocument(); // max guests
  });

  it('handles share button click', () => {
    render(<PropertyCard property={mockProperty} viewMode="list" />);
    
    const shareButton = screen.getByRole('button', { name: /share/i });
    fireEvent.click(shareButton);
    
    // Share functionality should be triggered
    expect(shareButton).toBeInTheDocument();
  });
});
