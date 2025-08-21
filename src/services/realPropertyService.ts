import { supabase } from '@/integrations/supabase/client';
import { Property, PropertyType, AmenityCategory, RuleCategory } from '@/types/property';

class RealPropertyService {
  /**
   * Get all properties with real-time updates
   */
  async getAllProperties(): Promise<Property[]> {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select(`
          *,
          property_images (*),
          property_amenities (*)
        `)
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching properties:', error);
        throw error;
      }

      return this.transformProperties(data || []);
    } catch (error) {
      console.error('Error in getAllProperties:', error);
      throw error;
    }
  }

  /**
   * Get featured properties with real-time updates
   */
  async getFeaturedProperties(): Promise<Property[]> {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select(`
          *,
          property_images (*),
          property_amenities (*)
        `)
        .eq('is_active', true)
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(6);

      if (error) {
        console.error('Error fetching featured properties:', error);
        throw error;
      }

      return this.transformProperties(data || []);
    } catch (error) {
      console.error('Error in getFeaturedProperties:', error);
      throw error;
    }
  }

  /**
   * Get property by ID with real-time updates
   */
  async getPropertyById(id: string): Promise<Property | null> {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select(`
          *,
          property_images (*),
          property_amenities (*)
        `)
        .eq('id', id)
        .eq('is_active', true)
        .single();

      if (error) {
        console.error('Error fetching property:', error);
        return null;
      }

      const properties = this.transformProperties([data]);
      return properties[0] || null;
    } catch (error) {
      console.error('Error in getPropertyById:', error);
      return null;
    }
  }

  /**
   * Search properties with real-time filters
   */
  async searchProperties(filters: {
    location?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
    priceRange?: { min: number; max: number };
    propertyTypes?: string[];
    amenities?: string[];
  }): Promise<Property[]> {
    try {
      let query = supabase
        .from('properties')
        .select(`
          *,
          property_images (*),
          property_amenities (*)
        `)
        .eq('is_active', true);

      // Apply filters
      if (filters.location) {
        query = query.or(`location_city.ilike.%${filters.location}%,location_country.ilike.%${filters.location}%`);
      }

      if (filters.guests) {
        query = query.gte('max_guests', filters.guests);
      }

      if (filters.priceRange) {
        query = query
          .gte('price_per_night', filters.priceRange.min)
          .lte('price_per_night', filters.priceRange.max);
      }

      if (filters.propertyTypes && filters.propertyTypes.length > 0) {
        query = query.in('property_type', filters.propertyTypes);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) {
        console.error('Error searching properties:', error);
        throw error;
      }

      return this.transformProperties(data || []);
    } catch (error) {
      console.error('Error in searchProperties:', error);
      throw error;
    }
  }

  /**
   * Get properties by location with real-time updates
   */
  async getPropertiesByLocation(city: string, country?: string): Promise<Property[]> {
    try {
      let query = supabase
        .from('properties')
        .select(`
          *,
          property_images (*),
          property_amenities (*)
        `)
        .eq('is_active', true);

      if (country) {
        query = query.eq('location_country', country);
      }
      
      query = query.ilike('location_city', `%${city}%`);

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching properties by location:', error);
        throw error;
      }

      return this.transformProperties(data || []);
    } catch (error) {
      console.error('Error in getPropertiesByLocation:', error);
      throw error;
    }
  }

  /**
   * Get property statistics with real-time updates
   */
  async getPropertyStats(): Promise<{
    totalProperties: number;
    averageRating: number;
    totalBookings: number;
    totalGuests: number;
  }> {
    try {
      // Get total properties
      const { count: totalProperties } = await supabase
        .from('properties')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true);

      // Get average rating
      const { data: ratingData } = await supabase
        .from('properties')
        .select('average_rating')
        .eq('is_active', true)
        .not('average_rating', 'is', null);

      const averageRating = ratingData && ratingData.length > 0
        ? ratingData.reduce((sum, prop) => sum + (prop.average_rating || 0), 0) / ratingData.length
        : 0;

      // Get booking stats
      const { count: totalBookings } = await supabase
        .from('bookings')
        .select('*', { count: 'exact', head: true });

      // Get total guests (sum of all bookings)
      const { data: bookingData } = await supabase
        .from('bookings')
        .select('guests');

      const totalGuests = bookingData?.reduce((sum, booking) => sum + booking.guests, 0) || 0;

      return {
        totalProperties: totalProperties || 0,
        averageRating: Math.round(averageRating * 10) / 10,
        totalBookings: totalBookings || 0,
        totalGuests
      };
    } catch (error) {
      console.error('Error in getPropertyStats:', error);
      return {
        totalProperties: 0,
        averageRating: 0,
        totalBookings: 0,
        totalGuests: 0
      };
    }
  }

  /**
   * Subscribe to real-time property updates
   */
  subscribeToPropertyUpdates(callback: (payload: { eventType: string; new: Record<string, unknown>; old: Record<string, unknown> }) => void) {
    return supabase
      .channel('property_updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'properties'
        },
        callback
      )
      .subscribe();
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
   * Transform database data to Property interface
   */
  private transformProperties(dbProperties: Record<string, unknown>[]): Property[] {
    return dbProperties.map(dbProp => ({
      id: dbProp.id,
      title: dbProp.title,
      description: dbProp.description,
      location: {
        address: dbProp.location_address,
        city: dbProp.location_city,
        country: dbProp.location_country,
        coordinates: {
          lat: dbProp.location_lat,
          lng: dbProp.location_lng
        }
      },
      price: {
        perNight: dbProp.price_per_night,
        currency: dbProp.price_currency,
        originalPrice: dbProp.price_original,
        discount: dbProp.price_discount
      },
      images: (dbProp.property_images || []).map((img: Record<string, unknown>) => ({
        id: img.id,
        url: img.url,
        alt: img.alt,
        isPrimary: img.is_primary,
        order: img.order
      })),
      amenities: (dbProp.property_amenities || []).map((amenity: Record<string, unknown>) => ({
        id: amenity.id,
        name: amenity.name,
        category: amenity.category as AmenityCategory,
        icon: amenity.icon,
        included: amenity.included
      })),
      rules: [], // Will be implemented when rules table is added
      host: {
        id: dbProp.host_id,
        name: dbProp.host_name,
        avatar: dbProp.host_avatar,
        rating: dbProp.host_rating,
        responseTime: dbProp.host_response_time,
        isSuperhost: dbProp.host_is_superhost
      },
      propertyType: dbProp.property_type as PropertyType,
      bedrooms: dbProp.bedrooms,
      bathrooms: dbProp.bathrooms,
      maxGuests: dbProp.max_guests,
      averageRating: dbProp.average_rating || 0,
      reviewCount: dbProp.review_count || 0,
      isActive: dbProp.is_active,
      featured: dbProp.is_featured,
      createdAt: dbProp.created_at,
      updatedAt: dbProp.updated_at
    }));
  }
}

export const realPropertyService = new RealPropertyService();
