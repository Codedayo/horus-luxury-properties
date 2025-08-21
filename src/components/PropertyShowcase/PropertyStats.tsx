import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Star, Calendar, Users } from 'lucide-react';

interface PropertyStatsProps {
  stats: {
    totalProperties: number;
    averageRating: number;
    totalBookings: number;
    totalGuests: number;
  };
}

const PropertyStats: React.FC<PropertyStatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <Card>
        <CardContent className="p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <MapPin className="h-5 w-5 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.totalProperties}</div>
          <div className="text-sm text-gray-600">Properties</div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Star className="h-5 w-5 text-yellow-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.averageRating.toFixed(1)}</div>
          <div className="text-sm text-gray-600">Average Rating</div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Calendar className="h-5 w-5 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.totalBookings}</div>
          <div className="text-sm text-gray-600">Bookings</div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Users className="h-5 w-5 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.totalGuests}</div>
          <div className="text-sm text-gray-600">Happy Guests</div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PropertyStats;
