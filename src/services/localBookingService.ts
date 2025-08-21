// =============================================================================
// LOCAL BOOKING SERVICE
// =============================================================================

import { Booking, BookingStatus, PaymentStatus, BookingStats, Property } from '@/types';
import { realPropertyService } from './realPropertyService';

// =============================================================================
// TYPES
// =============================================================================

interface BookingInput {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guests: {
    adults: number;
    children: number;
    infants: number;
    pets: number;
    total: number;
  };
  specialRequests?: string;
}

// =============================================================================
// STORAGE KEYS
// =============================================================================

const STORAGE_KEYS = {
  BOOKINGS: 'horus_bookings',
} as const;

// =============================================================================
// UTILITIES
// =============================================================================

const generateId = (): string => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

const calculateNights = (checkIn: string, checkOut: string): number => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
};

const getStorageItem = <T>(key: string): T | null => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return null;
  }
};

const setStorageItem = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
  }
};

// =============================================================================
// MOCK DATA
// =============================================================================

const createMockBookings = async (userId: string): Promise<Booking[]> => {
  const properties = await realPropertyService.getAllProperties();
  const mockBookings: Booking[] = [
    {
      id: 'booking-1',
      propertyId: properties[0]?.id || 'property-1',
      property: properties[0],
      guestId: userId,
      hostId: 'host-1',
      dates: {
        checkIn: '2024-02-15',
        checkOut: '2024-02-20',
        nights: 5
      },
      guests: {
        adults: 2,
        children: 1,
        infants: 0,
        pets: 0,
        total: 3
      },
      pricing: {
        basePrice: 2500,
        cleaningFee: 200,
        serviceFee: 150,
        taxes: 200,
        securityDeposit: 500,
        totalPrice: 3550,
        currency: 'USD'
      },
      status: BookingStatus.CONFIRMED,
      payment: {
        status: PaymentStatus.PAID,
        method: {
          id: 'card-1',
          type: 'card',
          last4: '4242',
          brand: 'visa',
          expiryMonth: 12,
          expiryYear: 2025
        },
        transactionId: 'txn_123456',
        paidAt: '2024-01-15T10:30:00Z'
      },
      specialRequests: 'Early check-in preferred',
      createdAt: '2024-01-10T14:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 'booking-2',
      propertyId: properties[1]?.id || 'property-2',
      property: properties[1],
      guestId: userId,
      hostId: 'host-2',
      dates: {
        checkIn: '2024-03-10',
        checkOut: '2024-03-15',
        nights: 5
      },
      guests: {
        adults: 2,
        children: 0,
        infants: 0,
        pets: 0,
        total: 2
      },
      pricing: {
        basePrice: 1800,
        cleaningFee: 150,
        serviceFee: 120,
        taxes: 150,
        securityDeposit: 400,
        totalPrice: 2620,
        currency: 'USD'
      },
      status: BookingStatus.PENDING,
      payment: {
        status: PaymentStatus.PENDING
      },
      createdAt: '2024-01-20T16:45:00Z',
      updatedAt: '2024-01-20T16:45:00Z'
    },
    {
      id: 'booking-3',
      propertyId: properties[2]?.id || 'property-3',
      property: properties[2],
      guestId: userId,
      hostId: 'host-3',
      dates: {
        checkIn: '2024-01-05',
        checkOut: '2024-01-10',
        nights: 5
      },
      guests: {
        adults: 4,
        children: 2,
        infants: 1,
        pets: 0,
        total: 7
      },
      pricing: {
        basePrice: 3200,
        cleaningFee: 250,
        serviceFee: 200,
        taxes: 250,
        securityDeposit: 600,
        totalPrice: 4500,
        currency: 'USD'
      },
      status: BookingStatus.COMPLETED,
      payment: {
        status: PaymentStatus.PAID,
        method: {
          id: 'card-2',
          type: 'card',
          last4: '5555',
          brand: 'mastercard',
          expiryMonth: 8,
          expiryYear: 2026
        },
        transactionId: 'txn_789012',
        paidAt: '2024-01-01T09:15:00Z'
      },
      createdAt: '2023-12-20T11:20:00Z',
      updatedAt: '2024-01-10T14:00:00Z'
    }
  ];

  return mockBookings;
};

// =============================================================================
// SERVICE CLASS
// =============================================================================

class LocalBookingService {
  /**
   * Get all bookings from storage
   */
  private getBookings(): Booking[] {
    return getStorageItem<Booking[]>(STORAGE_KEYS.BOOKINGS) || [];
  }

  /**
   * Save bookings to storage
   */
  private saveBookings(bookings: Booking[]): void {
    setStorageItem(STORAGE_KEYS.BOOKINGS, bookings);
  }

  /**
   * Initialize mock data for a user
   */
  async initializeUserBookings(userId: string): Promise<void> {
    const existingBookings = this.getBookings();
    const userBookings = existingBookings.filter(b => b.guestId === userId);
    
    if (userBookings.length === 0) {
      const mockBookings = await createMockBookings(userId);
      this.saveBookings([...existingBookings, ...mockBookings]);
    }
  }

  /**
   * Create a new booking
   */
  async createBooking(bookingData: BookingInput): Promise<Booking> {
    try {
      // Check if property is available
      const isAvailable = await this.checkAvailability(
        bookingData.propertyId,
        bookingData.checkIn,
        bookingData.checkOut
      );

      if (!isAvailable) {
        throw new Error('Property is not available for the selected dates');
      }

      // Get property details
      const property = await realPropertyService.getPropertyById(bookingData.propertyId);
      if (!property) {
        throw new Error('Property not found');
      }

      // Calculate pricing
      const nights = calculateNights(bookingData.checkIn, bookingData.checkOut);
      const basePrice = property.price.perNight * nights;
      const cleaningFee = property.price.cleaningFee || 150;
      const serviceFee = Math.round(basePrice * 0.08);
      const taxes = Math.round(basePrice * 0.12);
      const securityDeposit = property.price.securityDeposit || 500;
      const totalPrice = basePrice + cleaningFee + serviceFee + taxes;

      // Create booking
      const booking: Booking = {
        id: generateId(),
        propertyId: bookingData.propertyId,
        property,
        guestId: 'current-user', // Will be replaced with actual user ID
        hostId: property.host.id,
        dates: {
          checkIn: bookingData.checkIn,
          checkOut: bookingData.checkOut,
          nights
        },
        guests: bookingData.guests,
        pricing: {
          basePrice,
          cleaningFee,
          serviceFee,
          taxes,
          securityDeposit,
          totalPrice,
          currency: property.price.currency
        },
        status: BookingStatus.PENDING,
        payment: {
          status: PaymentStatus.PENDING
        },
        specialRequests: bookingData.specialRequests,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Save to storage
      const bookings = this.getBookings();
      bookings.push(booking);
      this.saveBookings(bookings);

      return booking;
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  }

  /**
   * Get booking by ID
   */
  async getBookingById(id: string): Promise<Booking | null> {
    const bookings = this.getBookings();
    return bookings.find(b => b.id === id) || null;
  }

  /**
   * Get user's bookings
   */
  async getUserBookings(userId: string): Promise<Booking[]> {
    await this.initializeUserBookings(userId);
    const bookings = this.getBookings();
    return bookings
      .filter(b => b.guestId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  /**
   * Update booking status
   */
  async updateBookingStatus(bookingId: string, status: BookingStatus): Promise<Booking | null> {
    const bookings = this.getBookings();
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    
    if (bookingIndex === -1) {
      return null;
    }

    bookings[bookingIndex].status = status;
    bookings[bookingIndex].updatedAt = new Date().toISOString();
    
    this.saveBookings(bookings);
    return bookings[bookingIndex];
  }

  /**
   * Cancel booking
   */
  async cancelBooking(bookingId: string, userId: string, reason?: string): Promise<boolean> {
    try {
      const booking = await this.getBookingById(bookingId);
      if (!booking || booking.guestId !== userId) {
        return false;
      }

      const updatedBooking = await this.updateBookingStatus(bookingId, BookingStatus.CANCELLED);
      if (updatedBooking) {
        updatedBooking.cancellationReason = reason;
        updatedBooking.cancelledAt = new Date().toISOString();
        
        const bookings = this.getBookings();
        const bookingIndex = bookings.findIndex(b => b.id === bookingId);
        if (bookingIndex !== -1) {
          bookings[bookingIndex] = updatedBooking;
          this.saveBookings(bookings);
        }
      }

      return !!updatedBooking;
    } catch (error) {
      console.error('Error cancelling booking:', error);
      return false;
    }
  }

  /**
   * Check property availability
   */
  async checkAvailability(propertyId: string, checkIn: string, checkOut: string): Promise<boolean> {
    const bookings = this.getBookings();
    const conflictingBookings = bookings.filter(b => 
      b.propertyId === propertyId &&
      b.status !== BookingStatus.CANCELLED &&
      new Date(b.dates.checkIn) < new Date(checkOut) &&
      new Date(b.dates.checkOut) > new Date(checkIn)
    );

    return conflictingBookings.length === 0;
  }

  /**
   * Get booking statistics
   */
  async getBookingStats(): Promise<BookingStats> {
    const bookings = this.getBookings();
    const userBookings = bookings.filter(b => b.guestId === 'current-user');

    const totalBookings = userBookings.length;
    const confirmedBookings = userBookings.filter(b => b.status === BookingStatus.CONFIRMED).length;
    const pendingBookings = userBookings.filter(b => b.status === BookingStatus.PENDING).length;
    const cancelledBookings = userBookings.filter(b => b.status === BookingStatus.CANCELLED).length;
    const totalSpent = userBookings
      .filter(b => b.status === BookingStatus.CONFIRMED || b.status === BookingStatus.COMPLETED)
      .reduce((sum, b) => sum + b.pricing.totalPrice, 0);
    const averageBookingValue = totalBookings > 0 ? totalSpent / totalBookings : 0;

    return {
      totalBookings,
      confirmedBookings,
      pendingBookings,
      cancelledBookings,
      totalSpent,
      averageBookingValue
    };
  }

  /**
   * Get upcoming bookings
   */
  async getUpcomingBookings(userId: string): Promise<Booking[]> {
    const bookings = await this.getUserBookings(userId);
    const now = new Date();
    
    return bookings.filter(b => 
      new Date(b.dates.checkIn) > now && 
      (b.status === BookingStatus.CONFIRMED || b.status === BookingStatus.PENDING)
    );
  }

  /**
   * Get past bookings
   */
  async getPastBookings(userId: string): Promise<Booking[]> {
    const bookings = await this.getUserBookings(userId);
    const now = new Date();
    
    return bookings.filter(b => 
      new Date(b.dates.checkOut) < now && 
      b.status === BookingStatus.COMPLETED
    );
  }
}

// =============================================================================
// EXPORTS
// =============================================================================

export const localBookingService = new LocalBookingService();
