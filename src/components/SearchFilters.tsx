import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign,
  X,
  Settings,
  Star,
  Home,
  Mountain,
  TreePine,
  Castle,
  Tent
} from 'lucide-react';
import { SearchFilters as SearchFiltersType, PropertyType, Property } from '@/types/property';
import { searchService, DatabaseSearchFilters } from '@/services/searchService';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface SearchFiltersProps {
  onFiltersChange: (filters: SearchFiltersType) => void;
  onSearchResults?: (results: Property[]) => void;
  className?: string;
}

const propertyTypeIcons = {
  [PropertyType.APARTMENT]: <Home className="w-4 h-4" />,
  [PropertyType.HOUSE]: <Home className="w-4 h-4" />,
  [PropertyType.VILLA]: <Castle className="w-4 h-4" />,
  [PropertyType.PENTHOUSE]: <Home className="w-4 h-4" />,
  [PropertyType.CABIN]: <TreePine className="w-4 h-4" />,
  [PropertyType.CASTLE]: <Castle className="w-4 h-4" />,
  [PropertyType.TREEHOUSE]: <TreePine className="w-4 h-4" />,
  [PropertyType.BOAT]: <span className="text-lg">🚢</span>,
  [PropertyType.YURT]: <Tent className="w-4 h-4" />,
  [PropertyType.TENT]: <Tent className="w-4 h-4" />,
  [PropertyType.LODGE]: <TreePine className="w-4 h-4" />
};

const amenities = [
  { id: 'wifi', name: 'WiFi', icon: '📶' },
  { id: 'parking', name: 'Free Parking', icon: '🚗' },
  { id: 'pool', name: 'Pool', icon: '🏊' },
  { id: 'gym', name: 'Gym', icon: '💪' },
  { id: 'kitchen', name: 'Kitchen', icon: '🍳' },
  { id: 'ac', name: 'Air Conditioning', icon: '❄️' },
  { id: 'heating', name: 'Heating', icon: '🔥' },
  { id: 'washer', name: 'Washer', icon: '🧺' },
  { id: 'tv', name: 'TV', icon: '📺' },
  { id: 'workspace', name: 'Workspace', icon: '💻' },
  { id: 'balcony', name: 'Balcony', icon: '🌿' },
  { id: 'garden', name: 'Garden', icon: '🌱' },
  { id: 'beach_access', name: 'Beach Access', icon: '🏖️' },
  { id: 'mountain_view', name: 'Mountain View', icon: '⛰️' },
  { id: 'ocean_view', name: 'Ocean View', icon: '🌊' },
  { id: 'city_view', name: 'City View', icon: '🏙️' }
];

const SearchFilters = ({ onFiltersChange, onSearchResults, className }: SearchFiltersProps) => {
  const [filters, setFilters] = useState<SearchFiltersType>({});
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const updatedFilters: SearchFiltersType = {
      ...filters,
      amenities: selectedAmenities.length > 0 ? selectedAmenities : undefined,
      priceRange: priceRange[0] > 0 || priceRange[1] < 10000 ? {
        min: priceRange[0],
        max: priceRange[1]
      } : undefined
    };
    
    onFiltersChange(updatedFilters);
  }, [filters, selectedAmenities, priceRange, onFiltersChange]);

  // Get search suggestions when location changes
  useEffect(() => {
    const getSuggestions = async () => {
      if (filters.location && filters.location.length >= 2) {
        try {
          const suggestions = await searchService.getSearchSuggestions(filters.location, 5);
          setSuggestions(suggestions);
        } catch (error) {
          console.error('Error getting suggestions:', error);
        }
      } else {
        setSuggestions([]);
      }
    };

    const timeoutId = setTimeout(getSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [filters.location]);

  const handleFilterChange = (key: keyof SearchFiltersType, value: string | number | boolean | string[] | undefined) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleAmenityToggle = (amenityId: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenityId)
        ? prev.filter(id => id !== amenityId)
        : [...prev, amenityId]
    );
  };

  const handlePriceRangeChange = (value: number[]) => {
    setPriceRange([value[0], value[1]]);
  };

  const handleSearch = async () => {
    if (!filters.location?.trim()) {
      toast({
        title: "Location required",
        description: "Please enter a destination to search for properties.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      // Convert frontend filters to database filters
      const dbFilters: DatabaseSearchFilters = {
        location: filters.location,
        checkIn: filters.checkIn,
        checkOut: filters.checkOut,
        guests: filters.guests,
        propertyType: filters.propertyTypes,
        amenities: filters.amenities,
        priceRange: filters.priceRange,
        rating: filters.rating,
        instantBookable: filters.instantBookable,
        bedrooms: filters.bedrooms,
        bathrooms: filters.bathrooms,
        maxGuests: filters.guests
      };

      const searchResults = await searchService.searchProperties(dbFilters, 1, 20);
      
      if (onSearchResults) {
        onSearchResults(searchResults.properties);
      }

      toast({
        title: "Search completed!",
        description: `Found ${searchResults.total} properties in ${filters.location}.`,
      });

      // Scroll to results
      const element = document.getElementById('property-showcase');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (error) {
      console.error('Search error:', error);
      toast({
        title: "Search failed",
        description: "Unable to search properties. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({});
    setSelectedAmenities([]);
    setPriceRange([0, 10000]);
  };

  const hasActiveFilters = Object.keys(filters).length > 0 || selectedAmenities.length > 0 || 
    (priceRange[0] > 0 || priceRange[1] < 10000);

  const activeFilterCount = [
    Object.keys(filters).length,
    selectedAmenities.length,
    (priceRange[0] > 0 || priceRange[1] < 10000) ? 1 : 0
  ].reduce((a, b) => a + b, 0);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Search className="w-5 h-5" />
          <span>Search & Filters</span>
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="ml-2">
              {activeFilterCount}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Basic Search */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="location"
                placeholder="Where to?"
                value={filters.location || ''}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="pl-10"
              />
              {/* Search Suggestions */}
              {suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-background border border-border rounded-md shadow-lg z-10 mt-1">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      className="w-full text-left px-3 py-2 hover:bg-muted text-sm"
                      onClick={() => handleFilterChange('location', suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Check-in */}
          <div className="space-y-2">
            <Label htmlFor="checkIn">Check-in</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="checkIn"
                type="date"
                value={filters.checkIn || ''}
                onChange={(e) => handleFilterChange('checkIn', e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="space-y-2">
            <Label htmlFor="checkOut">Check-out</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="checkOut"
                type="date"
                value={filters.checkOut || ''}
                onChange={(e) => handleFilterChange('checkOut', e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="space-y-2">
            <Label htmlFor="guests">Guests</Label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Select
                value={filters.guests?.toString() || ''}
                onValueChange={(value) => handleFilterChange('guests', parseInt(value))}
              >
                <SelectTrigger className="pl-10">
                  <SelectValue placeholder="Guests" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map(num => (
                    <SelectItem key={num} value={num.toString()}>
                      {num} {num === 1 ? 'guest' : 'guests'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Search Button */}
        <Button 
          onClick={handleSearch}
          disabled={loading || !filters.location?.trim()}
          className="w-full md:w-auto"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Searching...
            </>
          ) : (
            <>
              <Search className="w-4 h-4 mr-2" />
              Search Properties
            </>
          )}
        </Button>

        {/* Advanced Filters Toggle */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className="flex items-center space-x-2"
          >
            <Settings className="w-4 h-4" />
            <span>Advanced Filters</span>
            {showAdvancedFilters && <span className="text-primary">•</span>}
          </Button>
          
          {hasActiveFilters && (
            <Button
              variant="ghost"
              onClick={clearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4 mr-2" />
              Clear all
            </Button>
          )}
        </div>

        {/* Advanced Filters */}
        {showAdvancedFilters && (
          <div className="space-y-6 pt-4 border-t border-border">
            {/* Property Types */}
            <div className="space-y-3">
              <Label>Property Type</Label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {Object.values(PropertyType).map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={type}
                      checked={filters.propertyTypes?.includes(type) || false}
                      onCheckedChange={(checked) => {
                        const currentTypes = filters.propertyTypes || [];
                        if (checked) {
                          handleFilterChange('propertyTypes', [...currentTypes, type]);
                        } else {
                          handleFilterChange('propertyTypes', currentTypes.filter(t => t !== type));
                        }
                      }}
                    />
                    <Label htmlFor={type} className="flex items-center space-x-2 cursor-pointer">
                      {propertyTypeIcons[type]}
                      <span className="text-sm capitalize">{type.replace('_', ' ')}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-3">
              <Label>Price Range (per night)</Label>
              <div className="space-y-4">
                <Slider
                  value={priceRange}
                  onValueChange={handlePriceRangeChange}
                  max={10000}
                  min={0}
                  step={100}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-3">
              <Label>Amenities</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {amenities.map((amenity) => (
                  <div key={amenity.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={amenity.id}
                      checked={selectedAmenities.includes(amenity.id)}
                      onCheckedChange={() => handleAmenityToggle(amenity.id)}
                    />
                    <Label htmlFor={amenity.id} className="flex items-center space-x-2 cursor-pointer">
                      <span>{amenity.icon}</span>
                      <span className="text-sm">{amenity.name}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Rating */}
              <div className="space-y-2">
                <Label>Minimum Rating</Label>
                <Select
                  value={filters.rating?.toString() || ''}
                  onValueChange={(value) => handleFilterChange('rating', parseFloat(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any rating" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4.5">4.5+ stars</SelectItem>
                    <SelectItem value="4.0">4.0+ stars</SelectItem>
                    <SelectItem value="3.5">3.5+ stars</SelectItem>
                    <SelectItem value="3.0">3.0+ stars</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Bedrooms */}
              <div className="space-y-2">
                <Label>Bedrooms</Label>
                <Select
                  value={filters.bedrooms?.toString() || ''}
                  onValueChange={(value) => handleFilterChange('bedrooms', parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ bedroom</SelectItem>
                    <SelectItem value="2">2+ bedrooms</SelectItem>
                    <SelectItem value="3">3+ bedrooms</SelectItem>
                    <SelectItem value="4">4+ bedrooms</SelectItem>
                    <SelectItem value="5">5+ bedrooms</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Bathrooms */}
              <div className="space-y-2">
                <Label>Bathrooms</Label>
                <Select
                  value={filters.bathrooms?.toString() || ''}
                  onValueChange={(value) => handleFilterChange('bathrooms', parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ bathroom</SelectItem>
                    <SelectItem value="2">2+ bathrooms</SelectItem>
                    <SelectItem value="3">3+ bathrooms</SelectItem>
                    <SelectItem value="4">4+ bathrooms</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Special Features */}
            <div className="space-y-3">
              <Label>Special Features</Label>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="instantBookable"
                    checked={filters.instantBookable || false}
                    onCheckedChange={(checked) => handleFilterChange('instantBookable', checked)}
                  />
                  <Label htmlFor="instantBookable" className="cursor-pointer">
                    Instant Book
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="superhost"
                    checked={filters.superhost || false}
                    onCheckedChange={(checked) => handleFilterChange('superhost', checked)}
                  />
                  <Label htmlFor="superhost" className="cursor-pointer">
                    Superhost
                  </Label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="pt-4 border-t border-border">
            <div className="flex flex-wrap gap-2">
              {filters.location && (
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3" />
                  <span>{filters.location}</span>
                  <button
                    onClick={() => handleFilterChange('location', undefined)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              
              {filters.propertyTypes?.map((type) => (
                <Badge key={type} variant="secondary" className="flex items-center space-x-1">
                  {propertyTypeIcons[type]}
                  <span className="capitalize">{type.replace('_', ' ')}</span>
                  <button
                    onClick={() => {
                      const currentTypes = filters.propertyTypes || [];
                      handleFilterChange('propertyTypes', currentTypes.filter(t => t !== type));
                    }}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
              
              {selectedAmenities.map((amenityId) => {
                const amenity = amenities.find(a => a.id === amenityId);
                return amenity ? (
                  <Badge key={amenityId} variant="secondary" className="flex items-center space-x-1">
                    <span>{amenity.icon}</span>
                    <span>{amenity.name}</span>
                    <button
                      onClick={() => handleAmenityToggle(amenityId)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ) : null;
              })}
              
              {(priceRange[0] > 0 || priceRange[1] < 10000) && (
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <DollarSign className="w-3 h-3" />
                  <span>${priceRange[0]} - ${priceRange[1]}</span>
                  <button
                    onClick={() => setPriceRange([0, 10000])}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SearchFilters; 