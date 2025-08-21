import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { X, Calendar, Users, MapPin, Loader2, Home, Shield, TrendingUp } from 'lucide-react';

// Booking Modal
interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: {
    title: string;
    location: string;
    price: string;
    image: string;
  };
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, property }) => {
  const [loading, setLoading] = useState(false);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    specialRequests: ''
  });
  
  const { toast } = useToast();

  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Focus the first input when modal opens
      const firstInput = document.getElementById('checkin');
      if (firstInput) {
        firstInput.focus();
      }
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleCloseKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClose();
    }
  };

  if (!isOpen) return null;

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Booking Submitted!",
      description: `Your booking for ${property.title} has been submitted successfully.`,
    });
    
    onClose();
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 id="booking-modal-title" className="text-2xl font-bold text-foreground">Book Your Stay</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            onKeyDown={handleCloseKeyDown}
            aria-label="Close booking modal"
            tabIndex={0}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6">
          {/* Property Info */}
          <div className="flex items-center space-x-4 mb-6 p-4 bg-muted rounded-lg">
            <img src={property.image} alt={property.title} className="w-16 h-16 object-cover rounded-lg" />
            <div>
              <h3 className="font-semibold text-foreground">{property.title}</h3>
              <p className="text-muted-foreground text-sm">{property.location}</p>
              <p className="text-primary font-bold">{property.price}/night</p>
            </div>
          </div>

          <form onSubmit={handleBooking} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="checkin">Check-in Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                  <Input
                    id="checkin"
                    type="date"
                    value={bookingData.checkIn}
                    onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                    required
                    className="pl-10"
                    aria-label="Select check-in date"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="checkout">Check-out Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                  <Input
                    id="checkout"
                    type="date"
                    value={bookingData.checkOut}
                    onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                    required
                    className="pl-10"
                    aria-label="Select check-out date"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="guests">Number of Guests</Label>
              <div className="relative">
                <Users className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                <Select value={bookingData.guests.toString()} onValueChange={(value) => setBookingData({ ...bookingData, guests: parseInt(value) })}>
                  <SelectTrigger className="pl-10" aria-label="Select number of guests">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'Guest' : 'Guests'}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="requests">Special Requests</Label>
              <Textarea
                id="requests"
                placeholder="Any special requests or requirements?"
                value={bookingData.specialRequests}
                onChange={(e) => setBookingData({ ...bookingData, specialRequests: e.target.value })}
                rows={3}
                aria-label="Enter any special requests or requirements"
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading} aria-label="Confirm your booking">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                  Processing Booking...
                </>
              ) : (
                'Confirm Booking'
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

// List Property Modal
interface ListPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ListPropertyModal: React.FC<ListPropertyModalProps> = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [propertyData, setPropertyData] = useState({
    title: '',
    type: '',
    location: '',
    price: '',
    bedrooms: '',
    bathrooms: '',
    description: ''
  });
  
  const { toast } = useToast();

  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Focus the first input when modal opens
      const firstInput = document.getElementById('title');
      if (firstInput) {
        firstInput.focus();
      }
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleCloseKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClose();
    }
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Property Listed!",
      description: "Your property has been submitted for review. We'll contact you within 24 hours.",
    });
    
    onClose();
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="list-property-modal-title">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 id="list-property-modal-title" className="text-2xl font-bold text-foreground">List Your Property</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            onKeyDown={handleCloseKeyDown}
            aria-label="Close list property modal"
            tabIndex={0}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Property Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Luxury Beachfront Villa"
                  value={propertyData.title}
                  onChange={(e) => setPropertyData({ ...propertyData, title: e.target.value })}
                  required
                  aria-label="Enter property title"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type">Property Type</Label>
                <Select value={propertyData.type} onValueChange={(value) => setPropertyData({ ...propertyData, type: value })}>
                  <SelectTrigger aria-label="Select property type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="penthouse">Penthouse</SelectItem>
                    <SelectItem value="cabin">Cabin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                <Input
                  id="location"
                  placeholder="City, Country"
                  value={propertyData.location}
                  onChange={(e) => setPropertyData({ ...propertyData, location: e.target.value })}
                  required
                  className="pl-10"
                  aria-label="Enter property location"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price per Night</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="0"
                  value={propertyData.price}
                  onChange={(e) => setPropertyData({ ...propertyData, price: e.target.value })}
                  required
                  aria-label="Enter price per night"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Input
                  id="bedrooms"
                  type="number"
                  placeholder="0"
                  value={propertyData.bedrooms}
                  onChange={(e) => setPropertyData({ ...propertyData, bedrooms: e.target.value })}
                  required
                  aria-label="Enter number of bedrooms"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Input
                  id="bathrooms"
                  type="number"
                  placeholder="0"
                  value={propertyData.bathrooms}
                  onChange={(e) => setPropertyData({ ...propertyData, bathrooms: e.target.value })}
                  required
                  aria-label="Enter number of bathrooms"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe your property, amenities, and what makes it special..."
                value={propertyData.description}
                onChange={(e) => setPropertyData({ ...propertyData, description: e.target.value })}
                rows={4}
                required
                aria-label="Describe your property"
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading} aria-label="Submit your property for listing">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                  Submitting Property...
                </>
              ) : (
                'Submit Property'
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

// Service Consultation Modal
interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceType: 'property-management' | 'tenant-screening' | 'relocation' | 'investment';
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ isOpen, onClose, serviceType }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const { toast } = useToast();

  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Focus the first input when modal opens
      const firstInput = document.getElementById('name');
      if (firstInput) {
        firstInput.focus();
      }
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleCloseKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClose();
    }
  };

  const serviceInfo = {
    'property-management': {
      title: 'Property Management Services',
      icon: <Home className="w-6 h-6" />,
      description: 'Get comprehensive property management solutions'
    },
    'tenant-screening': {
      title: 'Tenant Screening Services',
      icon: <Shield className="w-6 h-6" />,
      description: 'Professional tenant background checks and verification'
    },
    'relocation': {
      title: 'Relocation Services',
      icon: <MapPin className="w-6 h-6" />,
      description: 'Complete relocation assistance and support'
    },
    'investment': {
      title: 'Investment Opportunities',
      icon: <TrendingUp className="w-6 h-6" />,
      description: 'Exclusive co-investment deals and opportunities'
    }
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Request Submitted!",
      description: "We'll contact you within 24 hours to discuss your requirements.",
    });
    
    onClose();
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            {serviceInfo[serviceType].icon}
            <h2 id="service-modal-title" className="text-2xl font-bold text-foreground">{serviceInfo[serviceType].title}</h2>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            onKeyDown={handleCloseKeyDown}
            aria-label="Close service consultation modal"
            tabIndex={0}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6">
          <p className="text-muted-foreground mb-6">{serviceInfo[serviceType].description}</p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                aria-label="Enter your full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                aria-label="Enter your email address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                aria-label="Enter your phone number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={3}
                required
                aria-label="Tell us about your requirements"
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading} aria-label="Submit your service request">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                  Submitting Request...
                </>
              ) : (
                'Submit Request'
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}; 