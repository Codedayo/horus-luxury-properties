import { loadStripe, Stripe } from '@stripe/stripe-js';
import { supabase } from '@/integrations/supabase/client';
import { Booking } from '@/types/property';

interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  client_secret: string;
}

interface PaymentMethod {
  id: string;
  type: string;
  card?: {
    brand: string;
    last4: string;
    exp_month: number;
    exp_year: number;
  };
}

interface PaymentHistoryItem {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
  description?: string;
}

class PaymentService {
  private stripe: Stripe | null = null;

  constructor() {
    this.initializeStripe();
  }

  private async initializeStripe() {
    const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
    if (stripePublishableKey) {
      this.stripe = await loadStripe(stripePublishableKey);
    }
  }

  /**
   * Create a payment intent for a booking
   */
  async createPaymentIntent(booking: Booking): Promise<PaymentIntent> {
    try {
      const { data, error } = await supabase.functions.invoke('create-payment-intent', {
        body: {
          amount: Math.round(booking.totalPrice * 100), // Convert to cents
          currency: 'usd',
          bookingId: booking.id,
          metadata: {
            bookingId: booking.id,
            propertyId: booking.propertyId,
            guestId: booking.guestId
          }
        }
      });

      if (error) {
        console.error('Error creating payment intent:', error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error in createPaymentIntent:', error);
      throw error;
    }
  }

  /**
   * Confirm payment with Stripe
   */
  async confirmPayment(
    paymentIntentId: string,
    paymentMethodId: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      if (!this.stripe) {
        throw new Error('Stripe not initialized');
      }

      const { error } = await this.stripe.confirmCardPayment(paymentIntentId, {
        payment_method: paymentMethodId
      });

      if (error) {
        console.error('Payment confirmation error:', error);
        return { success: false, error: error.message };
      }

      // Update booking payment status
      await this.updateBookingPaymentStatus(paymentIntentId, 'paid');

      return { success: true };
    } catch (error) {
      console.error('Error in confirmPayment:', error);
      return { success: false, error: 'Payment failed' };
    }
  }

  /**
   * Process refund
   */
  async processRefund(
    paymentIntentId: string,
    amount?: number
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const { data, error } = await supabase.functions.invoke('process-refund', {
        body: {
          paymentIntentId,
          amount: amount ? Math.round(amount * 100) : undefined
        }
      });

      if (error) {
        console.error('Error processing refund:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.error('Error in processRefund:', error);
      return { success: false, error: 'Refund failed' };
    }
  }

  /**
   * Get payment methods for user
   */
  async getPaymentMethods(): Promise<PaymentMethod[]> {
    try {
      const { data, error } = await supabase.functions.invoke('get-payment-methods');

      if (error) {
        console.error('Error fetching payment methods:', error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error in getPaymentMethods:', error);
      throw error;
    }
  }

  /**
   * Add payment method
   */
  async addPaymentMethod(paymentMethodId: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase.functions.invoke('add-payment-method', {
        body: { paymentMethodId }
      });

      if (error) {
        console.error('Error adding payment method:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.error('Error in addPaymentMethod:', error);
      return { success: false, error: 'Failed to add payment method' };
    }
  }

  /**
   * Remove payment method
   */
  async removePaymentMethod(paymentMethodId: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase.functions.invoke('remove-payment-method', {
        body: { paymentMethodId }
      });

      if (error) {
        console.error('Error removing payment method:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.error('Error in removePaymentMethod:', error);
      return { success: false, error: 'Failed to remove payment method' };
    }
  }

  /**
   * Get payment history
   */
  async getPaymentHistory(): Promise<PaymentHistoryItem[]> {
    try {
      const { data, error } = await supabase.functions.invoke('get-payment-history');

      if (error) {
        console.error('Error fetching payment history:', error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error in getPaymentHistory:', error);
      throw error;
    }
  }

  /**
   * Create setup intent for saving payment methods
   */
  async createSetupIntent(): Promise<{ clientSecret: string }> {
    try {
      const { data, error } = await supabase.functions.invoke('create-setup-intent');

      if (error) {
        console.error('Error creating setup intent:', error);
        throw error;
      }

      return { clientSecret: data.client_secret };
    } catch (error) {
      console.error('Error in createSetupIntent:', error);
      throw error;
    }
  }

  /**
   * Confirm setup intent
   */
  async confirmSetupIntent(
    setupIntentId: string,
    paymentMethodId: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      if (!this.stripe) {
        throw new Error('Stripe not initialized');
      }

      const { error } = await this.stripe.confirmCardSetup(setupIntentId, {
        payment_method: paymentMethodId
      });

      if (error) {
        console.error('Setup confirmation error:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.error('Error in confirmSetupIntent:', error);
      return { success: false, error: 'Setup failed' };
    }
  }

  /**
   * Update booking payment status
   */
  private async updateBookingPaymentStatus(
    paymentIntentId: string,
    status: string
  ): Promise<void> {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ payment_status: status })
        .eq('payment_intent_id', paymentIntentId);

      if (error) {
        console.error('Error updating booking payment status:', error);
        throw error;
      }
    } catch (error) {
      console.error('Error in updateBookingPaymentStatus:', error);
      throw error;
    }
  }

  /**
   * Get Stripe instance
   */
  getStripe(): Stripe | null {
    return this.stripe;
  }

  /**
   * Check if Stripe is available
   */
  isStripeAvailable(): boolean {
    return this.stripe !== null;
  }
}

export const paymentService = new PaymentService(); 