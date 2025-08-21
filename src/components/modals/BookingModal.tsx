import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon, Users, CreditCard, Loader2, X } from 'lucide-react';
import { format, addDays, differenceInDays, isAfter, isBefore, startOfDay } from 'date-fns';
import { Property } from '@/types/property';
import { bookingService, BookingRequest } from '@/services/bookingService';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: Property;
}

interface BookingData {
  checkIn: Date | undefined;
  checkOut: Date | undefined;
  guests: number;
  specialRequests: string;
}

const BookingModal = ({ isOpen, onClose, property }: BookingModalProps) => {
  const [bookingData, setBookingData] = useState<BookingData>({
    checkIn: undefined,
    checkOut: undefined,
    guests: 1,
    specialRequests: ''
  });
  const [loading, setLoading] = useState(false);
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  
  const { user } = useAuth();
  const { toast } = useToast();

  // Calculate booking details
  const nights = bookingData.checkIn && bookingData.checkOut 
    ? differenceInDays(bookingData.checkOut, bookingData.checkIn)
    : 0;

  const totalPrice = nights * property.price.perNight;
  const serviceFee = Math.round(totalPrice * 0.12); // 12% service fee
  const finalTotal = totalPrice + serviceFee;

  // Check if booking is valid
  const isBookingValid = bookingData.checkIn && 
    bookingData.checkOut && 
    isAfter(bookingData.checkOut, bookingData.checkIn) &&
    bookingData.guests <= property.maxGuests &&
    bookingData.guests > 0;

  // Check if dates are in the future
  const isDateValid = bookingData.checkIn && isAfter(bookingData.checkIn, startOfDay(new Date()));

  useEffect(() => {
    if (isOpen && property) {
      // Generate available dates for the next 6 months
      const dates: Date[] = [];
      const startDate = new Date();
      const endDate = addDays(startDate, 180);
      
      for (let d = new Date(startDate); d <= endDate; d = addDays(d, 1)) {
        // Mock: 80% of dates are available
        if (Math.random() > 0.2) {
          dates.push(d);
        }
      }
      setAvailableDates(dates);
    }
  }, [isOpen, property]);

  const handleDateSelect = (date: Date | undefined, type: 'checkIn' | 'checkOut') => {
    if (type === 'checkIn') {
      setBookingData(prev => ({
        ...prev,
        checkIn: date,
        checkOut: date && prev.checkOut && isBefore(prev.checkOut, date) ? undefined : prev.checkOut
      }));
    } else {
      setBookingData(prev => ({
        ...prev,
        checkOut: date
      }));
    }
  };

  const handleGuestChange = (value: string) => {
    const guests = parseInt(value);
    setBookingData(prev => ({ ...prev, guests }));
  };

  const handleSubmit = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to book this property.",
        variant: "destructive",
      });
      return;
    }

    if (!isBookingValid) {
      toast({
        title: "Invalid booking",
        description: "Please check your booking details and try again.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      // Create booking request
      const bookingRequest: BookingRequest = {
        propertyId: property.id,
        checkIn: bookingData.checkIn!.toISOString().split('T')[0],
        checkOut: bookingData.checkOut!.toISOString().split('T')[0],
        guests: bookingData.guests,
        specialRequests: bookingData.specialRequests
      };

      // Create booking using the booking service
      const booking = await bookingService.createBooking(bookingRequest, property);

      toast({
        title: "Booking created successfully!",
        description: `Your booking for ${property.title} has been created. Please complete payment to confirm.`,
      });

      onClose();
    } catch (error) {
      console.error('Booking error:', error);
      toast({
        title: "Booking failed",
        description: error instanceof Error ? error.message : "Please try again or contact support.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: property.price.currency || 'USD',
    }).format(amount);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Book Your Stay</span>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Property Summary */}
          <div className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg">
            <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden">
              <img 
                src={property.images[0]?.url || ''} 
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{property.title}</h3>
              <p className="text-muted-foreground text-sm">
                {property.location.city}, {property.location.country}
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <Badge variant="secondary">{property.propertyType}</Badge>
                <Badge variant="outline">{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</Badge>
                <Badge variant="outline">{property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}</Badge>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{formatCurrency(property.price.perNight)}</div>
              <div className="text-sm text-muted-foreground">per night</div>
            </div>
          </div>

          {/* Date Selection */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Select Dates</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Check-in</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {bookingData.checkIn ? format(bookingData.checkIn, 'PPP') : 'Select date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={bookingData.checkIn}
                      onSelect={(date) => handleDateSelect(date, 'checkIn')}
                      disabled={(date) => 
                        isBefore(date, startOfDay(new Date())) ||
                        !availableDates.some(d => d.toDateString() === date.toDateString())
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>Check-out</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {bookingData.checkOut ? format(bookingData.checkOut, 'PPP') : 'Select date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={bookingData.checkOut}
                      onSelect={(date) => handleDateSelect(date, 'checkOut')}
                      disabled={(date) => 
                        !bookingData.checkIn ||
                        isBefore(date, bookingData.checkIn) ||
                        !availableDates.some(d => d.toDateString() === date.toDateString())
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>

          {/* Guest Selection */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">Number of Guests</Label>
            <Select value={bookingData.guests.toString()} onValueChange={handleGuestChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: property.maxGuests }, (_, i) => i + 1).map(num => (
                  <SelectItem key={num} value={num.toString()}>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>{num} guest{num !== 1 ? 's' : ''}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Special Requests */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">Special Requests (Optional)</Label>
            <Textarea
              placeholder="Any special requests or requirements..."
              value={bookingData.specialRequests}
              onChange={(e) => setBookingData(prev => ({ ...prev, specialRequests: e.target.value }))}
              rows={3}
            />
          </div>

          {/* Pricing Breakdown */}
          {nights > 0 && (
            <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
              <Label className="text-base font-semibold">Pricing Breakdown</Label>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>{formatCurrency(property.price.perNight)} × {nights} night{nights !== 1 ? 's' : ''}</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Service fee</span>
                  <span>{formatCurrency(serviceFee)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>{formatCurrency(finalTotal)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Booking Button */}
          <Button 
            onClick={handleSubmit}
            disabled={!isBookingValid || !isDateValid || loading}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing Booking...
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4 mr-2" />
                {user ? `Book Now - ${formatCurrency(finalTotal)}` : 'Sign in to Book'}
              </>
            )}
          </Button>

          {/* Validation Messages */}
          {bookingData.checkIn && bookingData.checkOut && !isBookingValid && (
            <div className="text-sm text-destructive">
              Please select valid dates and guest count.
            </div>
          )}

          {bookingData.checkIn && !isDateValid && (
            <div className="text-sm text-destructive">
              Check-in date must be in the future.
            </div>
          )}

          {bookingData.guests > property.maxGuests && (
            <div className="text-sm text-destructive">
              Maximum {property.maxGuests} guests allowed for this property.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
