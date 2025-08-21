// =============================================================================
// CORE TYPES
// =============================================================================

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

// =============================================================================
// AUTHENTICATION TYPES
// =============================================================================

export interface User extends BaseEntity {
  email: string;
  fullName: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  preferences: UserPreferences;
  verificationStatus: VerificationStatus;
  isEmailVerified: boolean;
  lastLoginAt?: string;
}

export interface UserPreferences {
  preferredLocations: string[];
  budgetRange: PriceRange;
  preferredPropertyTypes: PropertyType[];
  amenities: string[];
  accessibility: string[];
  languages: string[];
  notifications: NotificationSettings;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  marketing: boolean;
}

export interface PriceRange {
  min: number;
  max: number;
  currency: string;
}

// =============================================================================
// PROPERTY TYPES
// =============================================================================

export interface Property extends BaseEntity {
  title: string;
  description: string;
  location: Location;
  price: PropertyPrice;
  images: PropertyImage[];
  amenities: Amenity[];
  rules: PropertyRule[];
  host: Host;
  ratings: PropertyRatings;
  capacity: PropertyCapacity;
  propertyType: PropertyType;
  status: PropertyStatus;
  features: PropertyFeatures;
  policies: PropertyPolicies;
  tags: string[];
  seasonalPricing?: SeasonalPricing[];
}

export interface Location {
  address: string;
  city: string;
  state?: string;
  country: string;
  postalCode?: string;
  coordinates: Coordinates;
  timezone: string;
  neighborhood?: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface PropertyPrice {
  perNight: number;
  currency: string;
  originalPrice?: number;
  discount?: number;
  cleaningFee?: number;
  serviceFee?: number;
  taxes?: number;
  securityDeposit?: number;
}

export interface PropertyImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  order: number;
  width?: number;
  height?: number;
}

export interface Amenity {
  id: string;
  name: string;
  category: AmenityCategory;
  icon: string;
  included: boolean;
  description?: string;
}

export interface PropertyRule {
  id: string;
  rule: string;
  category: RuleCategory;
  isRequired: boolean;
}

export interface Host extends BaseEntity {
  name: string;
  avatar: string;
  rating: number;
  responseTime: string;
  isSuperhost: boolean;
  verified: boolean;
  responseRate: number;
  languages: string[];
  memberSince: string;
  description?: string;
  totalProperties: number;
  totalReviews: number;
}

export interface PropertyRatings {
  averageRating: number;
  reviewCount: number;
  cleanliness: number;
  accuracy: number;
  communication: number;
  location: number;
  checkIn: number;
  value: number;
}

export interface PropertyCapacity {
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  beds: number;
  squareFootage?: number;
}

export interface PropertyFeatures {
  featured: boolean;
  instantBookable: boolean;
  isNew: boolean;
  isLuxury: boolean;
  hasPool: boolean;
  hasGym: boolean;
  hasSpa: boolean;
  hasKitchen: boolean;
  hasWifi: boolean;
  hasParking: boolean;
  isPetFriendly: boolean;
  isWheelchairAccessible: boolean;
}

export interface PropertyPolicies {
  cancellationPolicy: CancellationPolicy;
  checkInTime: string;
  checkOutTime: string;
  minimumStay: number;
  maximumStay: number;
  smokingAllowed: boolean;
  petsAllowed: boolean;
  partiesAllowed: boolean;
  quietHours: string;
}

export interface SeasonalPricing {
  startDate: string;
  endDate: string;
  price: number;
  reason: string;
}

// =============================================================================
// BOOKING TYPES
// =============================================================================

export interface Booking extends BaseEntity {
  propertyId: string;
  property?: Property;
  guestId: string;
  hostId: string;
  dates: BookingDates;
  guests: BookingGuests;
  pricing: BookingPricing;
  status: BookingStatus;
  payment: BookingPayment;
  specialRequests?: string;
  cancellationReason?: string;
  refundAmount?: number;
  cancelledAt?: string;
}

export interface BookingDates {
  checkIn: string;
  checkOut: string;
  nights: number;
}

export interface BookingGuests {
  adults: number;
  children: number;
  infants: number;
  pets: number;
  total: number;
}

export interface BookingPricing {
  basePrice: number;
  cleaningFee: number;
  serviceFee: number;
  taxes: number;
  securityDeposit: number;
  totalPrice: number;
  currency: string;
}

export interface BookingPayment {
  status: PaymentStatus;
  method?: PaymentMethod;
  transactionId?: string;
  paidAt?: string;
  refundedAt?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'apple_pay' | 'google_pay';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
}

// =============================================================================
// REVIEW TYPES
// =============================================================================

export interface Review extends BaseEntity {
  propertyId: string;
  bookingId: string;
  guestId: string;
  hostId: string;
  rating: number;
  comment: string;
  categories: ReviewCategory[];
  helpful: number;
  reported: boolean;
  isVerified: boolean;
  response?: ReviewResponse;
}

export interface ReviewResponse {
  id: string;
  comment: string;
  createdAt: string;
}

// =============================================================================
// SEARCH & FILTER TYPES
// =============================================================================

export interface SearchFilters {
  location?: string;
  dates?: DateRange;
  guests?: BookingGuests;
  priceRange?: PriceRange;
  propertyTypes?: PropertyType[];
  amenities?: string[];
  features?: PropertyFeatures;
  policies?: Partial<PropertyPolicies>;
  rating?: number;
  superhost?: boolean;
  instantBookable?: boolean;
}

export interface DateRange {
  start: string;
  end: string;
}

export interface SearchResult {
  properties: Property[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  filters: SearchFilters;
  sortBy: SortOption;
}

export type SortOption = 
  | 'relevance'
  | 'price_low'
  | 'price_high'
  | 'rating'
  | 'reviews'
  | 'distance'
  | 'newest';

// =============================================================================
// ENUMS
// =============================================================================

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
  CHALET = 'chalet',
  LOFT = 'loft',
  STUDIO = 'studio',
  TOWNHOUSE = 'townhouse',
  FARMHOUSE = 'farmhouse',
  BEACH_HOUSE = 'beach_house',
  MOUNTAIN_CABIN = 'mountain_cabin',
  LUXURY_SUITE = 'luxury_suite'
}

export enum PropertyStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  MAINTENANCE = 'maintenance',
  BOOKED = 'booked',
  DELETED = 'deleted'
}

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
  REFUNDED = 'refunded',
  EXPIRED = 'expired'
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded',
  PARTIALLY_REFUNDED = 'partially_refunded'
}

export enum CancellationPolicy {
  FLEXIBLE = 'flexible',
  MODERATE = 'moderate',
  STRICT = 'strict',
  SUPER_STRICT = 'super_strict',
  NON_REFUNDABLE = 'non_refundable'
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
  TRANSPORT = 'transport',
  OUTDOOR = 'outdoor',
  FAMILY = 'family',
  BUSINESS = 'business'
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
  SECURITY = 'security',
  PARKING = 'parking',
  CHECK_IN = 'check_in'
}

export enum ReviewCategory {
  CLEANLINESS = 'cleanliness',
  ACCURACY = 'accuracy',
  COMMUNICATION = 'communication',
  LOCATION = 'location',
  CHECK_IN = 'check_in',
  VALUE = 'value',
  OVERALL = 'overall'
}

export enum VerificationStatus {
  UNVERIFIED = 'unverified',
  PENDING = 'pending',
  VERIFIED = 'verified',
  REJECTED = 'rejected'
}

// =============================================================================
// API RESPONSE TYPES
// =============================================================================

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// =============================================================================
// UTILITY TYPES
// =============================================================================

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Required<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// =============================================================================
// FORM TYPES
// =============================================================================

export interface SignUpForm {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  phone?: string;
  acceptTerms: boolean;
  acceptMarketing: boolean;
}

export interface SignInForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface BookingForm {
  dates: DateRange;
  guests: BookingGuests;
  specialRequests?: string;
  agreeToTerms: boolean;
}

export interface PropertyForm {
  title: string;
  description: string;
  location: Location;
  price: PropertyPrice;
  propertyType: PropertyType;
  capacity: PropertyCapacity;
  features: PropertyFeatures;
  policies: PropertyPolicies;
  amenities: string[];
  rules: string[];
  images: File[];
}

// =============================================================================
// NOTIFICATION TYPES
// =============================================================================

export interface Notification extends BaseEntity {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  actionUrl?: string;
  metadata?: Record<string, unknown>;
}

export enum NotificationType {
  BOOKING_CONFIRMED = 'booking_confirmed',
  BOOKING_CANCELLED = 'booking_cancelled',
  PAYMENT_RECEIVED = 'payment_received',
  PAYMENT_FAILED = 'payment_failed',
  REVIEW_RECEIVED = 'review_received',
  MESSAGE_RECEIVED = 'message_received',
  SYSTEM_UPDATE = 'system_update',
  PROMOTIONAL = 'promotional'
}

// =============================================================================
// ANALYTICS TYPES
// =============================================================================

export interface AnalyticsEvent {
  event: string;
  properties: Record<string, unknown>;
  userId?: string;
  timestamp: string;
  sessionId: string;
}

export interface UserAnalytics {
  userId: string;
  pageViews: number;
  searches: number;
  bookings: number;
  totalSpent: number;
  lastActivity: string;
  favoriteProperties: string[];
  searchHistory: string[];
}
