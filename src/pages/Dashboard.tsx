// =============================================================================
// MODERN DASHBOARD COMPONENT
// =============================================================================

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { localBookingService } from '@/services/localBookingService';
import { realPropertyService } from '@/services/realPropertyService';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Calendar, 
  Home, 
  Star, 
  MapPin, 
  Users, 
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Settings,
  User,
  LogOut,
  Heart,
  Eye,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  Download,
  Share2,
  Bell,
  CreditCard,
  Shield,
  Globe,
  Smartphone,
  Mail,
  Crown,
  Award,
  Zap,
  Target,
  BarChart3,
  PieChart,
  Activity,
  CalendarDays,
  Clock4,
  DollarSign,
  Building2,
  Plane,
  Car,
  Wifi,
  Waves,
  UtensilsCrossed,
  Dumbbell,
  Sparkles
} from 'lucide-react';
import { Property, Booking, User as UserType } from '@/types';
import { useToast } from '@/hooks/use-toast';

// =============================================================================
// TYPES
// =============================================================================

interface DashboardStats {
  totalBookings: number;
  confirmedBookings: number;
  pendingBookings: number;
  cancelledBookings: number;
  totalSpent: number;
  averageRating: number;
  totalReviews: number;
  upcomingTrips: number;
  loyaltyPoints: number;
  tierLevel: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
}

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  action: () => void;
  color: string;
}

// =============================================================================
// COMPONENT
// =============================================================================

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [favoriteProperties, setFavoriteProperties] = useState<Property[]>([]);
  const [recentProperties, setRecentProperties] = useState<Property[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalBookings: 0,
    confirmedBookings: 0,
    pendingBookings: 0,
    cancelledBookings: 0,
    totalSpent: 0,
    averageRating: 0,
    totalReviews: 0,
    upcomingTrips: 0,
    loyaltyPoints: 0,
    tierLevel: 'Bronze'
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const { toast } = useToast();

  // ===========================================================================
  // DATA LOADING
  // ===========================================================================
  
  const loadDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Load user bookings
      const userBookings = await localBookingService.getUserBookings(user?.id || '');
      setBookings(userBookings);

      // Load booking stats
      const bookingStats = await localBookingService.getBookingStats();
      
      // Calculate additional stats
      const upcomingTrips = userBookings.filter(b => 
        new Date(b.dates.checkIn) > new Date() && b.status === 'confirmed'
      ).length;
      
      const loyaltyPoints = Math.floor(bookingStats.totalSpent * 0.1);
      const tierLevel = loyaltyPoints >= 10000 ? 'Platinum' : 
                       loyaltyPoints >= 5000 ? 'Gold' : 
                       loyaltyPoints >= 1000 ? 'Silver' : 'Bronze';
      
      const averageRating = userBookings.length > 0 ? 
        userBookings.reduce((acc, b) => acc + (b.property?.ratings.averageRating || 0), 0) / userBookings.length : 0;

      setStats({
        totalBookings: bookingStats.totalBookings,
        confirmedBookings: bookingStats.confirmedBookings,
        pendingBookings: bookingStats.pendingBookings,
        cancelledBookings: bookingStats.cancelledBookings,
        totalSpent: bookingStats.totalSpent,
        averageRating: Math.round(averageRating * 10) / 10,
        totalReviews: userBookings.length,
        upcomingTrips,
        loyaltyPoints,
        tierLevel
      });

      // Load favorite properties
      const featuredProperties = await realPropertyService.getFeaturedProperties();
      setFavoriteProperties(featuredProperties.slice(0, 3));
      
      // Load recent properties
      const allProperties = await realPropertyService.getAllProperties();
      setRecentProperties(allProperties.slice(0, 6));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast({
        title: "Error",
        description: "Failed to load dashboard data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [user, toast]);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }

    loadDashboardData();
  }, [user, navigate, loadDashboardData]);

  // ===========================================================================
  // ACTIONS
  // ===========================================================================
  
  const handleCancelBooking = async (bookingId: string) => {
    try {
      await localBookingService.cancelBooking(bookingId, user?.id || '', 'Cancelled by user');
      toast({
        title: "Success",
        description: "Booking cancelled successfully",
      });
      loadDashboardData();
    } catch (error) {
      console.error('Error cancelling booking:', error);
      toast({
        title: "Error",
        description: "Failed to cancel booking",
        variant: "destructive",
      });
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  // ===========================================================================
  // QUICK ACTIONS
  // ===========================================================================
  
  const quickActions: QuickAction[] = [
    {
      id: 'browse',
      title: 'Browse Properties',
      description: 'Discover luxury accommodations',
      icon: <Search className="w-5 h-5" />,
      action: () => navigate('/'),
      color: 'bg-blue-500'
    },
    {
      id: 'book',
      title: 'Book Now',
      description: 'Reserve your next stay',
      icon: <Calendar className="w-5 h-5" />,
      action: () => navigate('/'),
      color: 'bg-green-500'
    },
    {
      id: 'favorites',
      title: 'My Favorites',
      description: 'View saved properties',
      icon: <Heart className="w-5 h-5" />,
      action: () => setActiveTab('favorites'),
      color: 'bg-red-500'
    },
    {
      id: 'support',
      title: 'Get Support',
      description: '24/7 customer service',
      icon: <Bell className="w-5 h-5" />,
      action: () => navigate('/contact'),
      color: 'bg-purple-500'
    }
  ];

  // ===========================================================================
  // LOADING STATE
  // ===========================================================================
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                <Sparkles className="w-8 h-8 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>
              <p className="mt-6 text-lg font-medium text-gray-700">Loading your dashboard...</p>
              <p className="mt-2 text-sm text-gray-500">Preparing your luxury experience</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===========================================================================
  // RENDER
  // ===========================================================================
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16 border-4 border-white shadow-lg">
                <AvatarImage src={user?.avatar} alt={user?.fullName} />
                <AvatarFallback className="text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                  {user?.fullName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Welcome back, {user?.fullName || user?.email?.split('@')[0]}!
                </h1>
                <p className="text-gray-600 mt-1">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <div className="flex items-center mt-2 space-x-4">
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    <Crown className="w-3 h-3 mr-1" />
                    {stats.tierLevel} Member
                  </Badge>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Award className="w-3 h-3 mr-1" />
                    {stats.loyaltyPoints} Points
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={() => navigate('/profile')}>
                <User className="w-4 h-4 mr-2" />
                Profile
              </Button>
              <Button variant="outline" onClick={() => navigate('/settings')}>
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {quickActions.map((action) => (
            <Card 
              key={action.id} 
              className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              onClick={action.action}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${action.color} text-white`}>
                    {action.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{action.title}</h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Bookings</p>
                  <p className="text-3xl font-bold">{stats.totalBookings}</p>
                  <p className="text-blue-100 text-sm mt-1">All time</p>
                </div>
                <div className="p-3 bg-white/20 rounded-lg">
                  <Calendar className="w-8 h-8" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Total Spent</p>
                  <p className="text-3xl font-bold">${stats.totalSpent.toLocaleString()}</p>
                  <p className="text-green-100 text-sm mt-1">Lifetime value</p>
                </div>
                <div className="p-3 bg-white/20 rounded-lg">
                  <DollarSign className="w-8 h-8" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Upcoming Trips</p>
                  <p className="text-3xl font-bold">{stats.upcomingTrips}</p>
                  <p className="text-purple-100 text-sm mt-1">Confirmed stays</p>
                </div>
                <div className="p-3 bg-white/20 rounded-lg">
                  <Plane className="w-8 h-8" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Average Rating</p>
                  <p className="text-3xl font-bold">{stats.averageRating}</p>
                  <p className="text-orange-100 text-sm mt-1">From {stats.totalReviews} stays</p>
                </div>
                <div className="p-3 bg-white/20 rounded-lg">
                  <Star className="w-8 h-8" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Booking Status Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">Confirmed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Progress value={(stats.confirmedBookings / stats.totalBookings) * 100} className="w-24" />
                    <span className="text-sm text-gray-600">{stats.confirmedBookings}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm font-medium">Pending</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Progress value={(stats.pendingBookings / stats.totalBookings) * 100} className="w-24" />
                    <span className="text-sm text-gray-600">{stats.pendingBookings}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm font-medium">Cancelled</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Progress value={(stats.cancelledBookings / stats.totalBookings) * 100} className="w-24" />
                    <span className="text-sm text-gray-600">{stats.cancelledBookings}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Loyalty Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stats.loyaltyPoints}</div>
                <p className="text-sm text-gray-600 mb-4">Loyalty Points</p>
                <Progress 
                  value={
                    stats.tierLevel === 'Platinum' ? 100 :
                    stats.tierLevel === 'Gold' ? 75 :
                    stats.tierLevel === 'Silver' ? 50 : 25
                  } 
                  className="mb-4" 
                />
                <p className="text-sm font-medium text-gray-900">{stats.tierLevel} Tier</p>
                <p className="text-xs text-gray-500 mt-1">
                  {stats.tierLevel === 'Platinum' ? 'Maximum tier reached' :
                   `Next tier: ${stats.tierLevel === 'Bronze' ? 'Silver' : 
                                 stats.tierLevel === 'Silver' ? 'Gold' : 'Platinum'}`}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Bookings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Recent Bookings</span>
                    <Button variant="outline" size="sm" onClick={() => setActiveTab('bookings')}>
                      View All
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {bookings.slice(0, 3).length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">No bookings yet</p>
                      <Button size="sm" onClick={() => navigate('/')}>
                        Browse Properties
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {bookings.slice(0, 3).map((booking) => (
                        <div key={booking.id} className="flex items-center space-x-4 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">
                              {booking.property?.title || `Booking #${booking.id.slice(0, 8)}`}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {new Date(booking.dates.checkIn).toLocaleDateString()} - {new Date(booking.dates.checkOut).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge 
                            variant={
                              booking.status === 'confirmed' ? 'default' :
                              booking.status === 'pending' ? 'secondary' :
                              'destructive'
                            }
                          >
                            {booking.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Favorite Properties */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Favorite Properties</span>
                    <Button variant="outline" size="sm" onClick={() => setActiveTab('favorites')}>
                      View All
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {favoriteProperties.length === 0 ? (
                    <div className="text-center py-8">
                      <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">No favorites yet</p>
                      <Button size="sm" onClick={() => navigate('/')}>
                        Browse Properties
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {favoriteProperties.map((property) => (
                        <div key={property.id} className="flex items-center space-x-4 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                          <img 
                            src={property.images[0]?.url || ''} 
                            alt={property.title}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{property.title}</h4>
                            <p className="text-sm text-gray-600">
                              <MapPin className="w-3 h-3 inline mr-1" />
                              {property.location.city}, {property.location.country}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">${property.price.perNight}</p>
                            <div className="flex items-center">
                              <Star className="w-3 h-3 text-yellow-400 mr-1" />
                              <span className="text-xs text-gray-600">{property.ratings.averageRating}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>My Bookings</span>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {bookings.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
                    <p className="text-gray-600 mb-6">Start your luxury journey by booking your first stay</p>
                    <Button onClick={() => navigate('/')}>
                      <Plus className="w-4 h-4 mr-2" />
                      Browse Properties
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-4 mb-4">
                              <img 
                                src={booking.property?.images[0]?.url || ''} 
                                alt={booking.property?.title || 'Property'}
                                className="w-20 h-20 object-cover rounded-lg"
                              />
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-gray-900">
                                  {booking.property?.title || `Booking #${booking.id.slice(0, 8)}`}
                                </h3>
                                <p className="text-gray-600 mb-2">
                                  <MapPin className="w-4 h-4 inline mr-1" />
                                  {booking.property?.location.city}, {booking.property?.location.country}
                                </p>
                                <div className="flex items-center space-x-4 text-sm text-gray-600">
                                  <span>
                                    <Calendar className="w-4 h-4 inline mr-1" />
                                    {new Date(booking.dates.checkIn).toLocaleDateString()} - {new Date(booking.dates.checkOut).toLocaleDateString()}
                                  </span>
                                  <span>
                                    <Users className="w-4 h-4 inline mr-1" />
                                    {booking.guests.total} guests
                                  </span>
                                  <span>
                                    <DollarSign className="w-4 h-4 inline mr-1" />
                                    ${booking.pricing.totalPrice}
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            {booking.specialRequests && (
                              <div className="bg-blue-50 p-3 rounded-lg mb-4">
                                <p className="text-sm text-blue-800">
                                  <strong>Special Requests:</strong> {booking.specialRequests}
                                </p>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex flex-col items-end space-y-3">
                            <Badge 
                              variant={
                                booking.status === 'confirmed' ? 'default' :
                                booking.status === 'pending' ? 'secondary' :
                                'destructive'
                              }
                              className="text-sm"
                            >
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </Badge>
                            
                            <div className="flex items-center space-x-2">
                              {booking.status === 'pending' && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleCancelBooking(booking.id)}
                                >
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Cancel
                                </Button>
                              )}
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4 mr-1" />
                                View Details
                              </Button>
                              <Button variant="outline" size="sm">
                                <Share2 className="w-4 h-4 mr-1" />
                                Share
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Favorites Tab */}
          <TabsContent value="favorites" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Favorite Properties</span>
                  <Button variant="outline" size="sm" onClick={() => navigate('/')}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add More
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {favoriteProperties.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No favorites yet</h3>
                    <p className="text-gray-600 mb-6">Save your favorite properties for quick access</p>
                    <Button onClick={() => navigate('/')}>
                      <Plus className="w-4 h-4 mr-2" />
                      Browse Properties
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favoriteProperties.map((property) => (
                      <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="relative">
                          <img 
                            src={property.images[0]?.url || ''} 
                            alt={property.title}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute top-3 right-3">
                            <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
                              <Heart className="w-4 h-4 text-red-500" />
                            </Button>
                          </div>
                          {property.features.featured && (
                            <div className="absolute top-3 left-3">
                              <Badge className="bg-yellow-500 text-white">
                                <Sparkles className="w-3 h-3 mr-1" />
                                Featured
                              </Badge>
                            </div>
                          )}
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                            {property.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            <MapPin className="w-4 h-4 inline mr-1" />
                            {property.location.city}, {property.location.country}
                          </p>
                          <div className="flex items-center justify-between mb-3">
                            <p className="font-semibold text-gray-900">
                              ${property.price.perNight}/night
                            </p>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 mr-1" />
                              <span className="text-sm text-gray-600">
                                {property.ratings.averageRating}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              <span>{property.capacity.bedrooms} beds</span>
                              <span>•</span>
                              <span>{property.capacity.bathrooms} baths</span>
                              <span>•</span>
                              <span>{property.capacity.maxGuests} guests</span>
                            </div>
                            <Button size="sm" onClick={() => navigate(`/property/${property.id}`)}>
                              View Details
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Booking confirmed</p>
                        <p className="text-xs text-gray-600">Luxury Villa in Maldives</p>
                        <p className="text-xs text-gray-500">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Heart className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Added to favorites</p>
                        <p className="text-xs text-gray-600">Penthouse in Dubai</p>
                        <p className="text-xs text-gray-500">1 day ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <Star className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Left a review</p>
                        <p className="text-xs text-gray-600">Beach House in Bali</p>
                        <p className="text-xs text-gray-500">3 days ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Account Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Account Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium">Payment Methods</span>
                      </div>
                      <span className="text-sm text-gray-600">2 saved</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Shield className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium">Verification Status</span>
                      </div>
                      <Badge variant="default" className="text-xs">
                        {user?.verificationStatus === 'verified' ? 'Verified' : 'Pending'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Bell className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium">Notifications</span>
                      </div>
                      <span className="text-sm text-gray-600">Active</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
