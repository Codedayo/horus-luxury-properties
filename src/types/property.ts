// This file is deprecated. Use @/types/index.ts instead.
// Re-exporting types for backward compatibility

export * from './index';

// Simplified Property interface for Zillow-style interface
export interface SimpleProperty {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  type: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  rating: number;
  reviewCount: number;
  amenities: string[];
  isNew: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface PropertyImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  order: number;
}

export interface Amenity {
  id: string;
  name: string;
  category: AmenityCategory;
  icon: string;
  included: boolean;
}

export interface PropertyRule {
  id: string;
  rule: string;
  category: RuleCategory;
}

export interface Host {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  responseTime: string;
  isSuperhost: boolean;
  verified?: boolean;
  responseRate?: number;
  languages?: string[];
  memberSince?: string;
  superhost?: boolean;
}

export interface Booking {
  id: string;
  propertyId: string;
  guestId: string;
  hostId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
  specialRequests?: string;
  cancellationReason?: string;
  refundAmount?: number;
}

export interface Review {
  id: string;
  propertyId: string;
  guestId: string;
  hostId: string;
  bookingId: string;
  rating: number;
  comment: string;
  categories: ReviewCategory[];
  createdAt: string;
  updatedAt: string;
  helpful: number;
  reported: boolean;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  preferences: UserPreferences;
  verificationStatus: VerificationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  preferredLocations: string[];
  budgetRange: {
    min: number;
    max: number;
    currency: string;
  };
  preferredPropertyTypes: PropertyType[];
  amenities: string[];
  accessibility: string[];
  languages: string[];
}

export interface SeasonalPricing {
  startDate: string;
  endDate: string;
  price: number;
  reason: string;
}

export interface SearchFilters {
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  priceRange?: {
    min: number;
    max: number;
  };
  propertyTypes?: PropertyType[];
  amenities?: string[];
  instantBookable?: boolean;
  superhost?: boolean;
  rating?: number;
  bedrooms?: number;
  bathrooms?: number;
}

export interface SearchResult {
  properties: Property[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Enums
export enum PropertyType {
  APARTMENT = 'apartment',
  HOUSE = 'house',
  VILLA = 'villa',
  PENTHOUSE = 'penthouse',
  CABIN = 'cabin',
  CASTLE = 'castle',
  TREEHOUSE = 'treehouse',
  BOAT = 'boat',
  YURT = 'yurt',
  TENT = 'tent',
  LODGE = 'lodge',
  PALACE = 'palace',
  CHALET = 'chalet'
}

export enum PropertyStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  MAINTENANCE = 'maintenance',
  BOOKED = 'booked'
}

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
  REFUNDED = 'refunded'
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}

export enum CancellationPolicy {
  FLEXIBLE = 'flexible',
  MODERATE = 'moderate',
  STRICT = 'strict',
  SUPER_STRICT = 'super_strict'
}

export enum AmenityCategory {
  ESSENTIALS = 'essentials',
  FEATURES = 'features',
  LOCATION = 'location',
  SAFETY = 'safety',
  ACCESSIBILITY = 'accessibility',
  SERVICES = 'services',
  DINING = 'dining',
  WELLNESS = 'wellness',
  TECHNOLOGY = 'technology',
  ACTIVITIES = 'activities',
  ENTERTAINMENT = 'entertainment',
  TRANSPORT = 'transport'
}

export enum RuleCategory {
  HOUSE_RULES = 'house_rules',
  PETS = 'pets',
  SMOKING = 'smoking',
  PARTIES = 'parties',
  QUIET_HOURS = 'quiet_hours',
  NOISE = 'noise',
  GENERAL = 'general',
  SAFETY = 'safety',
  ENVIRONMENT = 'environment',
  CULTURE = 'culture',
  DRESS = 'dress',
  SECURITY = 'security'
}

export enum ReviewCategory {
  CLEANLINESS = 'cleanliness',
  ACCURACY = 'accuracy',
  COMMUNICATION = 'communication',
  LOCATION = 'location',
  CHECK_IN = 'check_in',
  VALUE = 'value'
}

export enum VerificationStatus {
  UNVERIFIED = 'unverified',
  PENDING = 'pending',
  VERIFIED = 'verified'
}

// Booking interface
export interface Booking {
  id: string;
  propertyId: string;
  property?: Property;
  guestId: string;
  hostId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  specialRequests?: string;
  createdAt: string;
  updatedAt: string;
  cancelledAt?: string;
  cancellationReason?: string;
  refundAmount?: number;
}

// Booking stats interface
export interface BookingStats {
  totalBookings: number;
  confirmedBookings: number;
  pendingBookings: number;
  cancelledBookings: number;
  totalSpent: number;
  averageBookingValue: number;
} 