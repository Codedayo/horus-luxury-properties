import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Database types for TypeScript
export interface Database {
  public: {
    Tables: {
      properties: {
        Row: {
          id: string;
          title: string;
          description: string;
          location_address: string;
          location_city: string;
          location_country: string;
          location_lat: number;
          location_lng: number;
          price_per_night: number;
          price_currency: string;
          price_original: number | null;
          price_discount: number | null;
          bedrooms: number;
          bathrooms: number;
          max_guests: number;
          property_type: string;
          average_rating: number;
          review_count: number;
          is_active: boolean;
          is_featured: boolean;
          host_id: string;
          host_name: string;
          host_avatar: string;
          host_rating: number;
          host_response_time: string;
          host_is_superhost: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          location_address: string;
          location_city: string;
          location_country: string;
          location_lat: number;
          location_lng: number;
          price_per_night: number;
          price_currency: string;
          price_original?: number | null;
          price_discount?: number | null;
          bedrooms: number;
          bathrooms: number;
          max_guests: number;
          property_type: string;
          average_rating?: number;
          review_count?: number;
          is_active?: boolean;
          is_featured?: boolean;
          host_id: string;
          host_name: string;
          host_avatar: string;
          host_rating: number;
          host_response_time: string;
          host_is_superhost: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          location_address?: string;
          location_city?: string;
          location_country?: string;
          location_lat?: number;
          location_lng?: number;
          price_per_night?: number;
          price_currency?: string;
          price_original?: number | null;
          price_discount?: number | null;
          bedrooms?: number;
          bathrooms?: number;
          max_guests?: number;
          property_type?: string;
          average_rating?: number;
          review_count?: number;
          is_active?: boolean;
          is_featured?: boolean;
          host_id?: string;
          host_name?: string;
          host_avatar?: string;
          host_rating?: number;
          host_response_time?: string;
          host_is_superhost?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      property_images: {
        Row: {
          id: string;
          property_id: string;
          url: string;
          alt: string;
          is_primary: boolean;
          order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          property_id: string;
          url: string;
          alt: string;
          is_primary?: boolean;
          order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          property_id?: string;
          url?: string;
          alt?: string;
          is_primary?: boolean;
          order?: number;
          created_at?: string;
        };
      };
      property_amenities: {
        Row: {
          id: string;
          property_id: string;
          name: string;
          category: string;
          icon: string;
          included: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          property_id: string;
          name: string;
          category: string;
          icon: string;
          included?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          property_id?: string;
          name?: string;
          category?: string;
          icon?: string;
          included?: boolean;
          created_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          property_id: string;
          guest_id: string;
          host_id: string;
          check_in: string;
          check_out: string;
          guests: number;
          total_price: number;
          status: string;
          payment_status: string;
          special_requests: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          property_id: string;
          guest_id: string;
          host_id: string;
          check_in: string;
          check_out: string;
          guests: number;
          total_price: number;
          status?: string;
          payment_status?: string;
          special_requests?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          property_id?: string;
          guest_id?: string;
          host_id?: string;
          check_in?: string;
          check_out?: string;
          guests?: number;
          total_price?: number;
          status?: string;
          payment_status?: string;
          special_requests?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          avatar_url: string | null;
          phone: string | null;
          date_of_birth: string | null;
          verification_status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          full_name: string;
          avatar_url?: string | null;
          phone?: string | null;
          date_of_birth?: string | null;
          verification_status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          avatar_url?: string | null;
          phone?: string | null;
          date_of_birth?: string | null;
          verification_status?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
