import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Star, 
  MapPin, 
  Users, 
  Bed, 
  Bath, 
  Car, 
  Wifi, 
  Droplets, 
  MountainSnow,
  Waves,
  Building,
  Home,
  Calendar,
  Share2,
  Crown,
  Castle,
  Tent,
  TreePine
} from 'lucide-react';
import { Property, PropertyType } from '@/types/property';
import BookingModal from './modals/BookingModal';

interface PropertyCardProps {
  property: Property;
  className?: string;
  viewMode?: 'grid' | 'list';
}

const PropertyCard: React.FC<PropertyCardProps> = ({ 
  property, 
  className = '',
  viewMode = 'grid'
}) => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
  };

  const handleBookNow = () => {
    setIsBookingModalOpen(true);
  };

  const handleImageClick = () => {
    // Navigate to property detail page
    navigate(`/property/${property.id}`);
  };



  const getPropertyTypeIcon = (type: PropertyType) => {
    switch (type) {
      case PropertyType.VILLA:
        return <Home className="w-4 h-4" />;
      case PropertyType.APARTMENT:
        return <Building className="w-4 h-4" />;
      case PropertyType.PENTHOUSE:
        return <Building className="w-4 h-4" />;
      case PropertyType.PALACE:
        return <Crown className="w-4 h-4" />;
      case PropertyType.CHALET:
        return <MountainSnow className="w-4 h-4" />;
      case PropertyType.CASTLE:
        return <Castle className="w-4 h-4" />;
      case PropertyType.LODGE:
        return <TreePine className="w-4 h-4" />;
      case PropertyType.TENT:
        return <Tent className="w-4 h-4" />;
      default:
        return <Home className="w-4 h-4" />;
    }
  };

  const formatPrice = (price: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getAmenityIcon = (amenity: string) => {
    const amenityLower = amenity.toLowerCase();
    if (amenityLower.includes('wifi')) return <Wifi className="w-4 h-4" />;
    if (amenityLower.includes('pool')) return <Droplets className="w-4 h-4" />;
    if (amenityLower.includes('parking')) return <Car className="w-4 h-4" />;
    if (amenityLower.includes('chef')) return <Users className="w-4 h-4" />;
    if (amenityLower.includes('concierge')) return <Building className="w-4 h-4" />;
    if (amenityLower.includes('spa')) return <Droplets className="w-4 h-4" />;
    return null;
  };

  const primaryImage = property.images.find(img => img.isPrimary) || property.images[0];
  const currentImage = property.images[imageIndex] || primaryImage;

  if (viewMode === 'list') {
    return (
      <>
        <Card className={`group hover:shadow-lg transition-all duration-300 ${className}`}>
          <div className="flex flex-col md:flex-row">
            {/* Image Section */}
            <div className="relative w-full md:w-80 aspect-[4/3] md:aspect-square overflow-hidden">
              <img
                src={currentImage.url}
                alt={currentImage.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                onClick={handleImageClick}
              />
              
              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              
              {/* Favorite Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleFavoriteToggle}
                className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-700 h-8 w-8 p-0 rounded-full"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>

              {/* Property Type Badge */}
              <div className="absolute top-3 left-3">
                <Badge variant="secondary" className="bg-white/90 text-gray-700">
                  {getPropertyTypeIcon(property.propertyType)}
                  <span className="ml-1 capitalize">{property.propertyType}</span>
                </Badge>
              </div>

              {/* Discount Badge */}
              {property.price.discount && (
                <div className="absolute bottom-3 left-3">
                  <Badge className="bg-red-500 text-white">
                    {property.price.discount}% OFF
                  </Badge>
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="flex-1 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {property.title}
                  </h3>
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{property.location.city}, {property.location.country}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {property.description}
                  </p>
                </div>
              </div>

              {/* Property Details */}
              <div className="flex items-center space-x-6 mb-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Bed className="w-4 h-4 mr-1" />
                  <span>{property.bedrooms} beds</span>
                </div>
                <div className="flex items-center">
                  <Bath className="w-4 h-4 mr-1" />
                  <span>{property.bathrooms} baths</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  <span>Up to {property.maxGuests} guests</span>
                </div>
              </div>

              {/* Amenities */}
              <div className="flex flex-wrap gap-2 mb-4">
                {property.amenities.slice(0, 4).map((amenity) => (
                  <div key={amenity.id} className="flex items-center text-xs text-gray-600">
                    {getAmenityIcon(amenity.name)}
                    <span className="ml-1">{amenity.name}</span>
                  </div>
                ))}
              </div>

              {/* Rating and Price */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium">{property.averageRating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({property.reviewCount} reviews)</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {formatPrice(property.price.perNight, property.price.currency)}
                  </div>
                  <div className="text-sm text-gray-500">per night</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 mt-4">
                <Button 
                  onClick={handleBookNow}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Book Now
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          property={property}
        /> */}
      </>
    );
  }

  // Grid View (default)
  return (
    <>
      <Card className={`group overflow-hidden hover:shadow-xl transition-all duration-300 ${className}`}>
        {/* Image Section */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={currentImage.url}
            alt={currentImage.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
            onClick={handleImageClick}
          />
          
          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          
          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFavoriteToggle}
            className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-700 h-8 w-8 p-0 rounded-full"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>

          {/* Property Type Badge */}
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-white/90 text-gray-700">
              {getPropertyTypeIcon(property.propertyType)}
              <span className="ml-1 capitalize">{property.propertyType}</span>
            </Badge>
          </div>

          {/* Discount Badge */}
          {property.price.discount && (
            <div className="absolute bottom-3 left-3">
              <Badge className="bg-red-500 text-white">
                {property.price.discount}% OFF
              </Badge>
            </div>
          )}

          {/* Image Counter */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 right-3">
              <Badge variant="secondary" className="bg-black/70 text-white">
                {imageIndex + 1}/{property.images.length}
              </Badge>
            </div>
          )}
        </div>

        {/* Content Section */}
        <CardContent className="p-4">
          {/* Title and Location */}
          <div className="mb-3">
            <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">
              {property.title}
            </h3>
            <div className="flex items-center text-gray-600 text-sm">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="line-clamp-1">{property.location.city}, {property.location.country}</span>
            </div>
          </div>

          {/* Property Details */}
          <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
            <div className="flex items-center">
              <Bed className="w-4 h-4 mr-1" />
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center">
              <Bath className="w-4 h-4 mr-1" />
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              <span>{property.maxGuests}</span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="ml-1 text-sm font-medium">{property.averageRating}</span>
            </div>
            <span className="text-sm text-gray-500 ml-1">({property.reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-lg font-bold text-gray-900">
                {formatPrice(property.price.perNight, property.price.currency)}
              </div>
              <div className="text-sm text-gray-500">per night</div>
            </div>
            <Button 
              onClick={handleBookNow}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Book Now
            </Button>
          </div>

          {/* Amenities Preview */}
          <div className="flex flex-wrap gap-1">
            {property.amenities.slice(0, 3).map((amenity) => (
              <div key={amenity.id} className="flex items-center text-xs text-gray-600">
                {getAmenityIcon(amenity.name)}
                <span className="ml-1">{amenity.name}</span>
              </div>
            ))}
            {property.amenities.length > 3 && (
              <span className="text-xs text-gray-500">+{property.amenities.length - 3} more</span>
            )}
          </div>
        </CardContent>
      </Card>

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        property={property}
      />
    </>
  );
};

export default PropertyCard;
