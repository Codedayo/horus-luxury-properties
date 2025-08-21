import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Home,
  TrendingUp,
  Star,
  Shield
} from 'lucide-react';

interface HeroSectionProps {
  onExploreClick?: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick = () => {} }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    // Simulate search
    setTimeout(() => {
      setIsSearching(false);
      onExploreClick();
    }, 1500);
  };

  const popularLocations = [
    'New York, NY',
    'Los Angeles, CA',
    'Miami, FL',
    'Dubai, UAE',
    'Bali, Indonesia',
    'Nairobi, Kenya'
  ];

  return (
    <section className="relative min-h-[90vh] bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="relative container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4 text-sm font-medium">
              🌍 Global Luxury Rentals
            </Badge>
            <h1 id="hero-title" className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Find Your Perfect
              <span className="block bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                Sanctuary
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover luxury properties across the globe. From beachfront villas to city penthouses, 
              your dream vacation starts here.
            </p>
          </div>

          {/* Main Search Card */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl mb-12">
            <CardContent className="p-8">
              <form onSubmit={handleSearch} className="space-y-6" role="search" aria-label="Search for properties">
                {/* Search Bar */}
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <MapPin className="w-5 h-5 text-gray-400" />
                  </div>
                  <Input
                    type="text"
                    placeholder="Where to?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-16 pl-12 pr-32 text-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    aria-label="Destination or location"
                  />
                  <Button
                    type="submit"
                    disabled={isSearching}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-12 px-6 bg-blue-600 hover:bg-blue-700 text-white"
                    aria-label="Search for available properties"
                  >
                    {isSearching ? (
                      <span>Searching...</span>
                    ) : (
                      <span>Search Properties</span>
                    )}
                  </Button>
                </div>

                {/* Quick Filters */}
                <div className="flex flex-wrap gap-3 justify-center">
                  <Input
                    type="date"
                    placeholder="Check-in"
                    className="w-32 md:w-40"
                    aria-label="Check-in date"
                  />
                  <Input
                    type="date"
                    placeholder="Check-out"
                    className="w-32 md:w-40"
                    aria-label="Check-out date"
                  />
                  <Input
                    type="number"
                    placeholder="Guests"
                    className="w-24 md:w-32"
                    aria-label="Number of guests"
                  />
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Popular Locations */}
          <div className="mb-12">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Popular Destinations</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {popularLocations.map((location) => (
                                 <Button
                   key={location}
                   variant="ghost"
                   size="sm"
                   onClick={() => {
                     setSearchQuery(location);
                     onExploreClick();
                   }}
                   className="text-gray-600 hover:text-blue-600 hover:bg-blue-50 border border-gray-200"
                 >
                  {location}
                </Button>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto" aria-label="Company statistics">
            <li className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">50,000+</p>
              <p className="text-sm text-gray-600">Properties</p>
            </li>
            <li className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">150+</p>
              <p className="text-sm text-gray-600">Destinations</p>
            </li>
            <li className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">98%</p>
              <p className="text-sm text-gray-600">Satisfaction</p>
            </li>
            <li className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">24/7</p>
              <p className="text-sm text-gray-600">Support</p>
                        </li>
          </ul>
        </div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-600">Live Availability</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600">Instant Booking</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-gray-600">24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;