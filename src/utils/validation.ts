import { z } from 'zod';

// Property search validation schema
export const PropertySearchSchema = z.object({
  location: z.string().optional(),
  checkIn: z.string().datetime().optional(),
  checkOut: z.string().datetime().optional(),
  guests: z.number().min(1).max(20).optional(),
  priceRange: z.object({
    min: z.number().min(0),
    max: z.number().min(0)
  }).optional(),
  propertyTypes: z.array(z.string()).optional(),
  amenities: z.array(z.string()).optional(),
  instantBookable: z.boolean().optional(),
  superhost: z.boolean().optional(),
  rating: z.number().min(0).max(5).optional(),
  bedrooms: z.number().min(1).optional(),
  bathrooms: z.number().min(1).optional()
});

// Property filter validation schema
export const PropertyFilterSchema = z.object({
  searchQuery: z.string().max(100).optional(),
  sortBy: z.enum(['featured', 'price-low', 'price-high', 'rating', 'reviews']),
  propertyTypeFilter: z.string(),
  priceRange: z.string(),
  maxProperties: z.number().min(1).max(100).optional()
});

// Booking validation schema
export const BookingSchema = z.object({
  propertyId: z.string().uuid(),
  checkIn: z.string().datetime(),
  checkOut: z.string().datetime(),
  guests: z.number().min(1).max(20),
  specialRequests: z.string().max(500).optional()
}).refine((data) => {
  const checkIn = new Date(data.checkIn);
  const checkOut = new Date(data.checkOut);
  return checkOut > checkIn;
}, {
  message: "Check-out date must be after check-in date",
  path: ["checkOut"]
});

// User profile validation schema
export const UserProfileSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().regex(/^\+?[\d\s\-()]+$/).optional(),
  dateOfBirth: z.string().datetime().optional(),
  avatar: z.string().url().optional()
});

// Property review validation schema
export const ReviewSchema = z.object({
  propertyId: z.string().uuid(),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10).max(1000),
  categories: z.array(z.enum(['cleanliness', 'accuracy', 'communication', 'location', 'check_in', 'value']))
});

// Contact form validation schema
export const ContactFormSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(5).max(200),
  message: z.string().min(10).max(1000)
});

// Newsletter subscription schema
export const NewsletterSchema = z.object({
  email: z.string().email(),
  preferences: z.array(z.string()).optional()
});

// Password reset schema
export const PasswordResetSchema = z.object({
  email: z.string().email(),
  token: z.string().min(1),
  newPassword: z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: "Password must contain at least one uppercase letter, one lowercase letter, and one number"
  })
});

// Property creation/update schema
export const PropertySchema = z.object({
  title: z.string().min(5).max(200),
  description: z.string().min(20).max(2000),
  location: z.object({
    address: z.string().min(5).max(500),
    city: z.string().min(2).max(100),
    country: z.string().min(2).max(100),
    coordinates: z.object({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180)
    })
  }),
  price: z.object({
    perNight: z.number().min(1),
    currency: z.string().length(3),
    originalPrice: z.number().min(1).optional(),
    discount: z.number().min(0).max(100).optional()
  }),
  bedrooms: z.number().min(1),
  bathrooms: z.number().min(1),
  maxGuests: z.number().min(1),
  propertyType: z.enum(['apartment', 'house', 'villa', 'penthouse', 'cabin', 'castle', 'treehouse', 'boat', 'yurt', 'tent', 'lodge', 'palace', 'chalet']),
  amenities: z.array(z.object({
    name: z.string().min(1),
    category: z.string(),
    included: z.boolean()
  })).optional(),
  images: z.array(z.object({
    url: z.string().url(),
    alt: z.string().min(1),
    isPrimary: z.boolean()
  })).min(1)
});

// Validation utility functions
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\+?[\d\s\-()]+$/;
  return phoneRegex.test(phone);
};

export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};

// Export types
export type PropertySearchInput = z.infer<typeof PropertySearchSchema>;
export type PropertyFilterInput = z.infer<typeof PropertyFilterSchema>;
export type BookingInput = z.infer<typeof BookingSchema>;
export type UserProfileInput = z.infer<typeof UserProfileSchema>;
export type ReviewInput = z.infer<typeof ReviewSchema>;
export type ContactFormInput = z.infer<typeof ContactFormSchema>;
export type NewsletterInput = z.infer<typeof NewsletterSchema>;
export type PasswordResetInput = z.infer<typeof PasswordResetSchema>;
export type PropertyInput = z.infer<typeof PropertySchema>;
