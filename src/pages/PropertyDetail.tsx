import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { realPropertyService } from '@/services/realPropertyService';
import { bookingService } from '@/services/bookingService';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Users, 
  Bed, 
  Bath, 
  Heart,
  Share2,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Wifi,
  Car,
  Droplets,
  Coffee,
  Utensils,
  Dumbbell,
  Shield
} from 'lucide-react';
import { Property } from '@/types/property';
import { BookingRequest } from '@/services/bookingService';
import BookingModal from '@/components/modals/BookingModal';
import { useToast } from '@/hooks/use-toast';

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [availability, setAvailability] = useState(true);
  const { toast } = useToast();

  const loadProperty = useCallback(async () => {
    try {
      setLoading(true);
      const propertyData = await realPropertyService.getPropertyById(id!);
      if (propertyData) {
        setProperty(propertyData);
        // Check availability for next 30 days
        const checkIn = new Date().toISOString().split('T')[0];
        const checkOut = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        const isAvailable = await bookingService.checkAvailability(id!, checkIn, checkOut);
        setAvailability(isAvailable);
      } else {
        toast({
          title: "Error",
          description: "Property not found",
          variant: "destructive",
        });
        navigate('/');
      }
    } catch (error) {
      console.error('Error loading property:', error);
      toast({
        title: "Error",
        description: "Failed to load property details",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [id, navigate, toast]);

  useEffect(() => {
    if (id) {
      loadProperty();
    }
  }, [id, loadProperty]);

  const handleBooking = (bookingRequest: BookingRequest) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to book this property",
        variant: "destructive",
      });
      return;
    }
    setIsBookingModalOpen(true);
  };

  const handleBookingSuccess = () => {
    setIsBookingModalOpen(false);
    toast({
      title: "Success",
      description: "Booking created successfully!",
    });
    // Refresh availability
    loadProperty();
  };

  const getAmenityIcon = (amenityName: string) => {
    const name = amenityName.toLowerCase();
    if (name.includes('wifi')) return <Wifi className="w-4 h-4" />;
    if (name.includes('parking') || name.includes('car')) return <Car className="w-4 h-4" />;
    if (name.includes('pool')) return <Droplets className="w-4 h-4" />;
    if (name.includes('coffee') || name.includes('breakfast')) return <Coffee className="w-4 h-4" />;
    if (name.includes('restaurant') || name.includes('dining')) return <Utensils className="w-4 h-4" />;
    if (name.includes('gym') || name.includes('fitness')) return <Dumbbell className="w-4 h-4" />;
    if (name.includes('spa') || name.includes('wellness')) return <Shield className="w-4 h-4" />;
    return <CheckCircle className="w-4 h-4" />;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading property details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-gray-600">Property not found</p>
            <Button onClick={() => navigate('/')} className="mt-4">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="outline" 
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Properties</span>
          </Button>
          
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
              <div className="flex items-center space-x-4 text-gray-600 mb-4">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{property.location.city}, {property.location.country}</span>
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1 text-yellow-400" />
                  <span>{property.averageRating} ({property.reviewCount} reviews)</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={property.images[selectedImageIndex]?.url || property.images[0]?.url || ''} 
                    alt={property.title}
                    className="w-full h-96 object-cover rounded-t-lg"
                  />
                  {property.images.length > 1 && (
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex space-x-2 overflow-x-auto">
                        {property.images.map((image, index) => (
                          <button
                            key={image.id}
                            onClick={() => setSelectedImageIndex(index)}
                            className={`flex-shrink-0 w-16 h-12 rounded border-2 ${
                              index === selectedImageIndex ? 'border-blue-500' : 'border-white'
                            }`}
                          >
                            <img 
                              src={image.url} 
                              alt={image.alt}
                              className="w-full h-full object-cover rounded"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Property Details */}
            <Card>
              <CardHeader>
                <CardTitle>About this property</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">{property.description}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <Bed className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                    <p className="text-sm text-gray-600">{property.bedrooms} bedrooms</p>
                  </div>
                  <div className="text-center">
                    <Bath className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                    <p className="text-sm text-gray-600">{property.bathrooms} bathrooms</p>
                  </div>
                  <div className="text-center">
                    <Users className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                    <p className="text-sm text-gray-600">Up to {property.maxGuests} guests</p>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 mx-auto mb-2 flex items-center justify-center">
                      <span className="text-lg">🏠</span>
                    </div>
                    <p className="text-sm text-gray-600">{property.propertyType}</p>
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Host Information */}
                <div className="flex items-center space-x-4">
                  <img 
                    src={property.host.avatar} 
                    alt={property.host.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{property.host.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-1 text-yellow-400" />
                        <span>{property.host.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{property.host.responseTime} response time</span>
                      {property.host.isSuperhost && (
                        <>
                          <span>•</span>
                          <Badge variant="secondary">Superhost</Badge>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardHeader>
                <CardTitle>What this place offers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.amenities.map((amenity) => (
                    <div key={amenity.id} className="flex items-center space-x-3">
                      {getAmenityIcon(amenity.name)}
                      <span className="text-gray-700">{amenity.name}</span>
                      {amenity.included && (
                        <Badge variant="outline" className="text-xs">Included</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Location */}
            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{property.location.address}</p>
                <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Map placeholder</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      ${property.price.perNight}
                    </p>
                    <p className="text-gray-600">per night</p>
                  </div>
                  {property.price.discount && (
                    <Badge variant="destructive">
                      {property.price.discount}% off
                    </Badge>
                  )}
                </div>

                {!availability && (
                  <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center">
                      <AlertCircle className="w-4 h-4 text-yellow-600 mr-2" />
                      <span className="text-sm text-yellow-800">
                        Limited availability for selected dates
                      </span>
                    </div>
                  </div>
                )}

                <Button 
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full mb-4"
                  disabled={!availability}
                >
                  {availability ? 'Check Availability' : 'Not Available'}
                </Button>

                <div className="text-center text-sm text-gray-600">
                  You won't be charged yet
                </div>

                <Separator className="my-4" />

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Price per night</span>
                    <span>${property.price.perNight}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service fee</span>
                    <span>${Math.round(property.price.perNight * 0.12)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes</span>
                    <span>${Math.round(property.price.perNight * 0.08)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total per night</span>
                    <span>${Math.round(property.price.perNight * 1.2)}</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                    <span>Free cancellation</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-blue-600" />
                    <span>Instant booking</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="w-4 h-4 mr-2 text-purple-600" />
                    <span>Secure payment</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {isBookingModalOpen && property && (
        <BookingModal
          property={property}
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          onBookingSuccess={handleBookingSuccess}
        />
      )}

      <Footer />
    </div>
  );
};

export default PropertyDetail;
