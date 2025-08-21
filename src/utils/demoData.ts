import { Property } from '@/types/property';

// Demo user profile data
export const demoUserProfile = {
  id: 'demo-user-id',
  email: 'demo@horusluxury.com',
  fullName: 'Demo User',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  phone: '+1 (555) 123-4567',
  location: 'New York, NY',
  memberSince: '2024',
  preferences: {
    propertyTypes: ['villa', 'apartment', 'house'],
    maxPrice: 5000,
    locations: ['Maldives', 'Santorini', 'Swiss Alps', 'Caribbean'],
    amenities: ['pool', 'wifi', 'kitchen', 'beach_access']
  },
  stats: {
    totalBookings: 8,
    totalSpent: 28450,
    averageRating: 4.8,
    favoriteDestinations: ['Maldives', 'Santorini', 'Swiss Alps']
  }
};

// Demo bookings data
export const demoBookings = [
  {
    id: 'booking-1',
    propertyId: '1',
    propertyTitle: 'Aman Venice - Grand Canal Palace',
    checkIn: '2024-06-15',
    checkOut: '2024-06-20',
    guests: 2,
    totalPrice: 8500,
    status: 'confirmed',
    createdAt: '2024-05-01',
    propertyImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop'
  },
  {
    id: 'booking-2',
    propertyId: '3',
    propertyTitle: 'Four Seasons Bora Bora - Overwater Villa',
    checkIn: '2024-07-10',
    checkOut: '2024-07-17',
    guests: 2,
    totalPrice: 12000,
    status: 'confirmed',
    createdAt: '2024-05-15',
    propertyImage: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop'
  },
  {
    id: 'booking-3',
    propertyId: '5',
    propertyTitle: 'Aman Tokyo - Sky Suite',
    checkIn: '2024-08-05',
    checkOut: '2024-08-10',
    guests: 1,
    totalPrice: 7950,
    status: 'pending',
    createdAt: '2024-06-01',
    propertyImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop'
  }
];

// Demo favorite properties
export const demoFavorites: Property[] = [
  {
    id: '2',
    title: 'Aman Sveti Stefan - Montenegro',
    description: 'Historic island resort with stunning Adriatic views',
    price: 1200,
    location: 'Montenegro',
    rating: 4.9,
    reviewCount: 127,
    images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop'],
    amenities: ['pool', 'spa', 'restaurant', 'beach_access'],
    propertyType: 'resort',
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    featured: true
  },
  {
    id: '4',
    title: 'Aman Kyoto - Traditional Ryokan',
    description: 'Authentic Japanese luxury in historic gardens',
    price: 1800,
    location: 'Kyoto, Japan',
    rating: 4.8,
    reviewCount: 89,
    images: ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop'],
    amenities: ['garden', 'onsen', 'tea_ceremony', 'wifi'],
    propertyType: 'ryokan',
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    featured: true
  },
  {
    id: '6',
    title: 'Aman Le Melezin - French Alps',
    description: 'Ski-in/ski-out luxury in Courchevel',
    price: 2200,
    location: 'Courchevel, France',
    rating: 4.7,
    reviewCount: 156,
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop'],
    amenities: ['ski_in_out', 'spa', 'restaurant', 'fireplace'],
    propertyType: 'chalet',
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3,
    featured: true
  }
];

// Demo notifications
export const demoNotifications = [
  {
    id: 'notif-1',
    type: 'booking_confirmed',
    title: 'Booking Confirmed',
    message: 'Your booking for Aman Tokyo has been confirmed for August 5-10, 2024.',
    timestamp: '2024-06-01T10:30:00Z',
    read: false
  },
  {
    id: 'notif-2',
    type: 'price_drop',
    title: 'Price Drop Alert',
    message: 'Prices dropped for properties in Maldives! Save up to 20% on your next booking.',
    timestamp: '2024-05-28T14:15:00Z',
    read: true
  },
  {
    id: 'notif-3',
    type: 'new_property',
    title: 'New Property Available',
    message: 'Check out our newest luxury villa in Santorini with private infinity pool.',
    timestamp: '2024-05-25T09:45:00Z',
    read: true
  }
];

// Demo search history
export const demoSearchHistory = [
  {
    query: 'Maldives luxury villas',
    timestamp: '2024-06-01T15:30:00Z',
    results: 12
  },
  {
    query: 'Santorini with pool',
    timestamp: '2024-05-28T11:20:00Z',
    results: 8
  },
  {
    query: 'Swiss Alps chalet',
    timestamp: '2024-05-25T16:45:00Z',
    results: 15
  },
  {
    query: 'Caribbean beachfront',
    timestamp: '2024-05-20T13:10:00Z',
    results: 20
  }
];
