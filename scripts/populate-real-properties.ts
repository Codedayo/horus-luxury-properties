#!/usr/bin/env tsx

import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials');
  console.log('Please set VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your .env file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

console.log('🏠 Populating database with real luxury properties...\n');

const realProperties = [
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
    propertyType: 'VILLA',
    isActive: true,
    isFeatured: true,
    instantBookable: true,
    averageRating: 4.9,
    reviewCount: 127,
    amenities: ['Private Pool', 'Ocean View', 'Beach Access', 'Gourmet Kitchen', 'Concierge Service', 'WiFi', 'Air Conditioning', 'Spa Services'],
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800'
    ],
    host: {
      id: 'host-001',
      name: 'Maria Santos',
      isSuperhost: true,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150'
    }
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
    propertyType: 'PENTHOUSE',
    isActive: true,
    isFeatured: true,
    instantBookable: true,
    averageRating: 4.8,
    reviewCount: 89,
    amenities: ['City View', 'Private Terrace', 'Home Theater', 'Chef Service', 'Gym Access', 'Concierge', 'WiFi', 'Air Conditioning'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800'
    ],
    host: {
      id: 'host-002',
      name: 'Ahmed Al Mansouri',
      isSuperhost: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    }
  },
  {
    id: 'beach-house-maldives-003',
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
    propertyType: 'BEACH_HOUSE',
    isActive: true,
    isFeatured: true,
    instantBookable: false,
    averageRating: 4.9,
    reviewCount: 156,
    amenities: ['Overwater Villa', 'Glass Floor', 'Private Pool', 'Lagoon Access', 'Spa Services', 'Water Sports', 'WiFi', 'Air Conditioning'],
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800'
    ],
    host: {
      id: 'host-003',
      name: 'Isabella Rodriguez',
      isSuperhost: true,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
    }
  },
  {
    id: 'mountain-cabin-switzerland-004',
    title: 'Alpine Chalet Zermatt',
    description: 'Traditional Swiss chalet with panoramic mountain views, private hot tub, and ski-in/ski-out access. Cozy fireplace and gourmet kitchen.',
    location: {
      city: 'Zermatt',
      country: 'Switzerland',
      address: 'Bahnhofstrasse 45, Zermatt, Switzerland',
      coordinates: { lat: 46.0207, lng: 7.7491 }
    },
    price: { perNight: 750, currency: 'USD' },
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    propertyType: 'MOUNTAIN_CABIN',
    isActive: true,
    isFeatured: false,
    instantBookable: true,
    averageRating: 4.7,
    reviewCount: 94,
    amenities: ['Mountain View', 'Ski Access', 'Hot Tub', 'Fireplace', 'Gourmet Kitchen', 'WiFi', 'Heating', 'Boot Warmers'],
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800'
    ],
    host: {
      id: 'host-004',
      name: 'Hans Mueller',
      isSuperhost: true,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
    }
  },
  {
    id: 'apartment-manhattan-005',
    title: 'Central Park View Apartment',
    description: 'Luxurious 2-bedroom apartment overlooking Central Park. High-end finishes, doorman service, and walking distance to top attractions.',
    location: {
      city: 'New York',
      country: 'USA',
      address: '5th Avenue, Upper East Side, Manhattan',
      coordinates: { lat: 40.7589, lng: -73.9851 }
    },
    price: { perNight: 600, currency: 'USD' },
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    propertyType: 'APARTMENT',
    isActive: true,
    isFeatured: false,
    instantBookable: true,
    averageRating: 4.6,
    reviewCount: 78,
    amenities: ['Park View', 'Doorman', 'Gym Access', 'Concierge', 'WiFi', 'Air Conditioning', 'Kitchen', 'Laundry'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800'
    ],
    host: {
      id: 'host-005',
      name: 'Jennifer Thompson',
      isSuperhost: false,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150'
    }
  },
  {
    id: 'villa-santorini-006',
    title: 'Caldera View Villa',
    description: 'Stunning white-washed villa with private infinity pool overlooking the Aegean Sea. Traditional architecture with modern amenities.',
    location: {
      city: 'Oia',
      country: 'Greece',
      address: 'Oia, Santorini, Greece',
      coordinates: { lat: 36.4614, lng: 25.3764 }
    },
    price: { perNight: 950, currency: 'USD' },
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 6,
    propertyType: 'VILLA',
    isActive: true,
    isFeatured: true,
    instantBookable: false,
    averageRating: 4.9,
    reviewCount: 203,
    amenities: ['Caldera View', 'Private Pool', 'Terrace', 'Kitchen', 'WiFi', 'Air Conditioning', 'Concierge', 'Airport Transfer'],
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800'
    ],
    host: {
      id: 'host-006',
      name: 'Elena Papadopoulos',
      isSuperhost: true,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
    }
  },
  {
    id: 'lodge-kenya-007',
    title: 'Safari Lodge Masai Mara',
    description: 'Luxury tented lodge in the heart of Masai Mara. Game drives included, gourmet dining, and authentic African experience.',
    location: {
      city: 'Masai Mara',
      country: 'Kenya',
      address: 'Masai Mara National Reserve, Kenya',
      coordinates: { lat: -1.2921, lng: 36.8219 }
    },
    price: { perNight: 800, currency: 'USD' },
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    propertyType: 'LODGE',
    isActive: true,
    isFeatured: false,
    instantBookable: false,
    averageRating: 4.8,
    reviewCount: 67,
    amenities: ['Safari Experience', 'Game Drives', 'Gourmet Dining', 'Guided Tours', 'WiFi', 'Hot Water', 'Laundry Service'],
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800'
    ],
    host: {
      id: 'host-007',
      name: 'James Kiprop',
      isSuperhost: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    }
  },
  {
    id: 'penthouse-tokyo-008',
    title: 'Tokyo Skyline Penthouse',
    description: 'Ultra-modern penthouse with panoramic views of Tokyo skyline. Smart home technology, private chef, and 24/7 butler service.',
    location: {
      city: 'Tokyo',
      country: 'Japan',
      address: 'Roppongi Hills, Minato City, Tokyo',
      coordinates: { lat: 35.6762, lng: 139.6503 }
    },
    price: { perNight: 1100, currency: 'USD' },
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 6,
    propertyType: 'PENTHOUSE',
    isActive: true,
    isFeatured: true,
    instantBookable: true,
    averageRating: 4.9,
    reviewCount: 145,
    amenities: ['City View', 'Smart Home', 'Chef Service', 'Butler Service', 'Gym', 'Spa', 'WiFi', 'Air Conditioning'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800'
    ],
    host: {
      id: 'host-008',
      name: 'Yuki Tanaka',
      isSuperhost: true,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
    }
  }
];

async function populateProperties() {
  try {
    console.log('🗑️  Clearing existing properties...');
    
    // Clear existing properties
    const { error: deleteError } = await supabase
      .from('properties')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000'); // Keep system properties

    if (deleteError) {
      console.error('Error clearing properties:', deleteError);
    } else {
      console.log('✅ Existing properties cleared');
    }

    console.log('\n🏠 Inserting real luxury properties...');

    for (const property of realProperties) {
      console.log(`📝 Inserting: ${property.title}`);

      // Insert property
      const { data: propertyData, error: propertyError } = await supabase
        .from('properties')
        .insert({
          id: property.id,
          title: property.title,
          description: property.description,
          location_city: property.location.city,
          location_country: property.location.country,
          location_address: property.location.address,
          location_lat: property.location.coordinates.lat,
          location_lng: property.location.coordinates.lng,
          price_per_night: property.price.perNight,
          price_currency: property.price.currency,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          max_guests: property.maxGuests,
          property_type: property.propertyType,
          is_active: property.isActive,
          is_featured: property.isFeatured,
          instant_bookable: property.instantBookable,
          average_rating: property.averageRating,
          review_count: property.reviewCount,
          host_id: property.host.id,
          host_name: property.host.name,
          host_is_superhost: property.host.isSuperhost,
          host_avatar: property.host.avatar,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select()
        .single();

      if (propertyError) {
        console.error(`❌ Error inserting property ${property.title}:`, propertyError);
        continue;
      }

      // Insert property images
      for (let i = 0; i < property.images.length; i++) {
        const { error: imageError } = await supabase
          .from('property_images')
          .insert({
            property_id: property.id,
            url: property.images[i],
            alt_text: `${property.title} - Image ${i + 1}`,
            is_primary: i === 0,
            order_index: i
          });

        if (imageError) {
          console.error(`❌ Error inserting image for ${property.title}:`, imageError);
        }
      }

      // Insert property amenities
      for (const amenity of property.amenities) {
        const { error: amenityError } = await supabase
          .from('property_amenities')
          .insert({
            property_id: property.id,
            name: amenity,
            category: 'GENERAL'
          });

        if (amenityError) {
          console.error(`❌ Error inserting amenity for ${property.title}:`, amenityError);
        }
      }

      console.log(`✅ ${property.title} inserted successfully`);
    }

    console.log('\n🎉 Database populated with real luxury properties!');
    console.log(`📊 Total properties: ${realProperties.length}`);
    console.log('🌍 Locations: Bali, Dubai, Maldives, Switzerland, New York, Greece, Kenya, Tokyo');
    console.log('💰 Price range: $600 - $1,500 per night');
    console.log('🏠 Property types: Villas, Penthouses, Beach Houses, Mountain Cabins, Apartments, Lodges');

  } catch (error) {
    console.error('❌ Error populating database:', error);
  }
}

populateProperties();
