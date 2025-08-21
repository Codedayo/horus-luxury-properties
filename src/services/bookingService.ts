import { supabase } from '@/integrations/supabase/client';
import { Booking, BookingStatus, PaymentStatus, BookingStats } from '@/types/property';
import { BookingInput } from '@/utils/validation';

class BookingService {
  /**
   * Create a new booking
   */
  async createBooking(bookingData: BookingInput): Promise<Booking> {
    try {
      // Check if property is available for the selected dates
      const isAvailable = await this.checkAvailability(
        bookingData.propertyId,
        bookingData.checkIn,
        bookingData.checkOut
      );

      if (!isAvailable) {
        throw new Error('Property is not available for the selected dates');
      }

      // Calculate total price
      const property = await this.getPropertyById(bookingData.propertyId);
      if (!property) {
        throw new Error('Property not found');
      }

      const nights = this.calculateNights(bookingData.checkIn, bookingData.checkOut);
      const totalPrice = property.price.perNight * nights;

      // Create booking
      const { data, error } = await supabase
        .from('bookings')
        .insert({
          property_id: bookingData.propertyId,
          guest_id: (await supabase.auth.getUser()).data.user?.id,
          host_id: property.host.id,
          check_in: bookingData.checkIn,
          check_out: bookingData.checkOut,
          guests: bookingData.guests,
          total_price: totalPrice,
          status: BookingStatus.PENDING,
          payment_status: PaymentStatus.PENDING,
          special_requests: bookingData.specialRequests
        })
        .select()
        .single();

      if (error) {
        console.error('Error creating booking:', error);
        throw error;
      }

      return this.transformBooking(data);
    } catch (error) {
      console.error('Error in createBooking:', error);
      throw error;
    }
  }

  /**
   * Get booking by ID
   */
  async getBookingById(id: string): Promise<Booking | null> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          properties (*)
        `)
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching booking:', error);
        return null;
      }

      return this.transformBooking(data);
    } catch (error) {
      console.error('Error in getBookingById:', error);
      return null;
    }
  }

  /**
   * Get user's bookings
   */
  async getUserBookings(userId: string): Promise<Booking[]> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          properties (*)
        `)
        .eq('guest_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching user bookings:', error);
        throw error;
      }

      return (data || []).map(this.transformBooking);
    } catch (error) {
      console.error('Error in getUserBookings:', error);
      throw error;
    }
  }

  /**
   * Get host's bookings
   */
  async getHostBookings(hostId: string): Promise<Booking[]> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          properties (*)
        `)
        .eq('host_id', hostId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching host bookings:', error);
        throw error;
      }

      return (data || []).map(this.transformBooking);
    } catch (error) {
      console.error('Error in getHostBookings:', error);
      throw error;
    }
  }

  /**
   * Update booking status
   */
  async updateBookingStatus(
    bookingId: string,
    status: BookingStatus,
    userId: string
  ): Promise<Booking> {
    try {
      // Verify user has permission to update this booking
      const booking = await this.getBookingById(bookingId);
      if (!booking) {
        throw new Error('Booking not found');
      }

      if (booking.guestId !== userId && booking.hostId !== userId) {
        throw new Error('Unauthorized to update this booking');
      }

      const { data, error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', bookingId)
        .select()
        .single();

      if (error) {
        console.error('Error updating booking status:', error);
        throw error;
      }

      return this.transformBooking(data);
    } catch (error) {
      console.error('Error in updateBookingStatus:', error);
      throw error;
    }
  }

  /**
   * Cancel booking
   */
  async cancelBooking(
    bookingId: string,
    userId: string,
    reason?: string
  ): Promise<Booking> {
    try {
      const booking = await this.getBookingById(bookingId);
      if (!booking) {
        throw new Error('Booking not found');
      }

      if (booking.guestId !== userId && booking.hostId !== userId) {
        throw new Error('Unauthorized to cancel this booking');
      }

      // Calculate refund amount based on cancellation policy
      const refundAmount = this.calculateRefundAmount(booking);

      const { data, error } = await supabase
        .from('bookings')
        .update({
          status: BookingStatus.CANCELLED,
          cancellation_reason: reason,
          refund_amount: refundAmount
        })
        .eq('id', bookingId)
        .select()
        .single();

      if (error) {
        console.error('Error cancelling booking:', error);
        throw error;
      }

      return this.transformBooking(data);
    } catch (error) {
      console.error('Error in cancelBooking:', error);
      throw error;
    }
  }

  /**
   * Check property availability
   */
  async checkAvailability(
    propertyId: string,
    checkIn: string,
    checkOut: string
  ): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('check_in, check_out, status')
        .eq('property_id', propertyId)
        .in('status', [BookingStatus.PENDING, BookingStatus.CONFIRMED])
        .or(`check_in.lte.${checkOut},check_out.gte.${checkIn}`);

      if (error) {
        console.error('Error checking availability:', error);
        throw error;
      }

      // If there are any overlapping bookings, property is not available
      return (data || []).length === 0;
    } catch (error) {
      console.error('Error in checkAvailability:', error);
      throw error;
    }
  }

  /**
   * Get property availability calendar
   */
  async getPropertyAvailability(
    propertyId: string,
    startDate: string,
    endDate: string
  ): Promise<{ date: string; available: boolean }[]> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('check_in, check_out, status')
        .eq('property_id', propertyId)
        .in('status', [BookingStatus.PENDING, BookingStatus.CONFIRMED])
        .gte('check_in', startDate)
        .lte('check_out', endDate);

      if (error) {
        console.error('Error fetching availability:', error);
        throw error;
      }

      // Generate calendar dates
      const dates = this.generateDateRange(startDate, endDate);
      const bookings = data || [];

      return dates.map(date => ({
        date,
        available: !bookings.some(booking => 
          date >= booking.check_in && date < booking.check_out
        )
      }));
    } catch (error) {
      console.error('Error in getPropertyAvailability:', error);
      throw error;
    }
  }

  /**
   * Subscribe to real-time booking updates
   */
  subscribeToBookingUpdates(callback: (payload: { eventType: string; new: Record<string, unknown>; old: Record<string, unknown> }) => void) {
    return supabase
      .channel('booking_updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bookings'
        },
        callback
      )
      .subscribe();
  }

  /**
   * Get booking statistics
   */
  async getBookingStats(): Promise<BookingStats> {
    try {
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('*');

      if (error) {
        console.error('Error fetching booking stats:', error);
        throw error;
      }

      const totalBookings = bookings?.length || 0;
      const confirmedBookings = bookings?.filter(b => b.status === 'confirmed').length || 0;
      const pendingBookings = bookings?.filter(b => b.status === 'pending').length || 0;
      const cancelledBookings = bookings?.filter(b => b.status === 'cancelled').length || 0;
      const totalSpent = bookings
        ?.filter(b => b.status === 'confirmed')
        .reduce((sum, booking) => sum + (booking.total_price || 0), 0) || 0;
      const averageBookingValue = totalBookings > 0 ? totalSpent / totalBookings : 0;

      return {
        totalBookings,
        confirmedBookings,
        pendingBookings,
        cancelledBookings,
        totalSpent,
        averageBookingValue
      };
    } catch (error) {
      console.error('Error in getBookingStats:', error);
      throw error;
    }
  }



  // Helper methods
  private async getPropertyById(id: string) {
    // This would typically call the property service
    // For now, we'll return a mock property
    return {
      id,
      price: { perNight: 100, currency: 'USD' },
      host: { id: 'host-1' }
    };
  }

  private calculateNights(checkIn: string, checkOut: string): number {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  }

  private calculateRefundAmount(booking: Booking): number {
    // Simple refund calculation - in a real app, this would be more complex
    // based on cancellation policies, time until check-in, etc.
    const checkIn = new Date(booking.checkIn);
    const now = new Date();
    const daysUntilCheckIn = Math.ceil((checkIn.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (daysUntilCheckIn >= 7) {
      return booking.totalPrice * 0.8; // 80% refund
    } else if (daysUntilCheckIn >= 3) {
      return booking.totalPrice * 0.5; // 50% refund
    } else {
      return 0; // No refund
    }
  }

  private generateDateRange(startDate: string, endDate: string): string[] {
    const dates = [];
    const start = new Date(startDate);
    const end = new Date(endDate);

    for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
      dates.push(d.toISOString().split('T')[0]);
    }

    return dates;
  }

  private transformBooking(dbBooking: Record<string, unknown>): Booking {
    return {
      id: dbBooking.id as string,
      propertyId: dbBooking.property_id as string,
      property: dbBooking.properties as Property | undefined,
      guestId: dbBooking.guest_id as string,
      hostId: dbBooking.host_id as string,
      checkIn: dbBooking.check_in as string,
      checkOut: dbBooking.check_out as string,
      guests: dbBooking.guests as number,
      totalPrice: dbBooking.total_price as number,
      status: dbBooking.status as BookingStatus,
      paymentStatus: dbBooking.payment_status as PaymentStatus,
      createdAt: dbBooking.created_at as string,
      updatedAt: dbBooking.updated_at as string,
      specialRequests: dbBooking.special_requests as string | undefined,
      cancellationReason: dbBooking.cancellation_reason as string | undefined,
      refundAmount: dbBooking.refund_amount as number | undefined
    };
  }
}

export const bookingService = new BookingService();
