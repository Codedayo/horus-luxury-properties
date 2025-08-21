import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import PropertyShowcase from "@/components/PropertyShowcase";
import PremiumServices from "@/components/PremiumServices";

import Footer from "@/components/Footer";
import SearchFilters from "@/components/SearchFilters";
import { SimpleProperty, Property } from "@/types/property";
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Home, Calendar, Heart, Star, ArrowRight } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchResults, setSearchResults] = useState<Property[] | undefined>(undefined);
  const [showSearchFilters, setShowSearchFilters] = useState(false);

  const handleExploreClick = () => {
    setShowSearchFilters(true);
    // Scroll to search filters
    setTimeout(() => {
      const element = document.getElementById('search-filters');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSearchResults = (results: Property[]) => {
    setSearchResults(results);
    setShowSearchFilters(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />

      {/* Welcome Section for Logged-in Users */}
      {user && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b mt-16">
          <div className="container mx-auto px-4 py-8 max-w-7xl">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Welcome back, {user.user_metadata?.full_name || user.email?.split('@')[0]}! 👋
                    </h2>
                    <p className="text-gray-600 mb-4">
                      Ready for your next adventure? Check your dashboard or explore our latest properties.
                    </p>
                    <div className="flex items-center space-x-4">
                      <Button onClick={() => navigate('/dashboard')} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700">
                        <Home className="w-4 h-4" />
                        <span>Go to Dashboard</span>
                      </Button>
                      <Button variant="outline" onClick={handleExploreClick} className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Browse Properties</span>
                      </Button>
                    </div>
                  </div>
                  <div className="hidden md:flex items-center space-x-6 text-center">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Calendar className="w-6 h-6 text-blue-600" />
                      </div>
                      <p className="text-sm font-medium text-gray-900">2</p>
                      <p className="text-xs text-gray-600">Bookings</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Heart className="w-6 h-6 text-red-600" />
                      </div>
                      <p className="text-sm font-medium text-gray-900">5</p>
                      <p className="text-xs text-gray-600">Favorites</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Star className="w-6 h-6 text-yellow-600" />
                      </div>
                      <p className="text-sm font-medium text-gray-900">4.8</p>
                      <p className="text-xs text-gray-600">Rating</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <HeroSection onExploreClick={handleExploreClick} />

      {/* Search Filters */}
      {showSearchFilters && (
        <div id="search-filters" className="bg-white border-b">
          <SearchFilters onSearch={handleSearchResults} />
        </div>
      )}

      {/* Featured Properties */}
      <PropertyShowcase 
        searchResults={searchResults}
        title="Featured Properties"
        subtitle="Handpicked luxury properties for your next adventure"
        showGlobalStats={true}
      />

      {/* Premium Services */}
      <PremiumServices />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;