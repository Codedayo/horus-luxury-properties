import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Shield, 
  Award, 
  Users, 
  Globe,
  ArrowRight,
  Star,
  Heart,
  Building,
  Home,
  Crown,
  Sparkles,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Footer = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast({
        title: "Email required",
        description: "Please enter your email address to subscribe.",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Subscribed successfully!",
      description: "You'll receive our latest luxury property updates and exclusive offers.",
    });
    setEmail('');
  };

  const handleSocialLinkClick = (platform: string) => {
    toast({
      title: `${platform} link clicked`,
      description: `Redirecting to our ${platform} profile...`,
    });
  };

  const handleQuickLinkClick = (linkName: string) => {
    const sectionMap: { [key: string]: string } = {
      'Featured Properties': 'property-showcase',
      'Luxury Villas': 'property-showcase',
      'City Apartments': 'property-showcase',
      'Beachfront Resorts': 'property-showcase',
      'Safari Lodges': 'property-showcase',
      'Mountain Retreats': 'property-showcase',
      'Property Management': 'premium-services',
      'Tenant Screening': 'premium-services',
      'Relocation Assistance': 'premium-services',
      'Investment Opportunities': 'premium-services',
      'Concierge Services': 'premium-services',
      '24/7 Support': 'premium-services'
    };

    const sectionId = sectionMap[linkName];
    if (sectionId) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        element.focus();
      }
    }
  };

  const stats = [
    { icon: Building, value: "50,000+", label: "Properties" },
    { icon: Users, value: "100,000+", label: "Happy Guests" },
    { icon: Star, value: "4.9/5", label: "Average Rating" },
    { icon: Globe, value: "150+", label: "Countries" }
  ];

  const popularDestinations = [
    "Bali, Indonesia",
    "Dubai, UAE", 
    "Santorini, Greece",
    "Swiss Alps",
    "Maldives",
    "New York, USA",
    "Tokyo, Japan",
    "Kenya Safari"
  ];

  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
    { name: "Help Center", href: "/help" }
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
    { name: "Accessibility", href: "/accessibility" }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Stats Section */}
        <div className="py-12 border-b border-gray-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <IconComponent className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Horus Luxury</h3>
                  <Badge variant="secondary" className="bg-blue-600/20 text-blue-300 border-blue-500/30">
                    Premium Properties
                  </Badge>
                </div>
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed max-w-md">
                The world's premier platform for luxury property rentals, connecting discerning travelers with exceptional accommodations across the globe. Experience unparalleled luxury and personalized service.
              </p>

              {/* Contact Information */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium">Global Headquarters</div>
                    <div className="text-gray-400 text-sm">New York • London • Dubai • Singapore</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-600/20 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium">24/7 Support</div>
                    <div className="text-gray-400 text-sm">+1 (555) 123-4567</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium">Email Us</div>
                    <div className="text-gray-400 text-sm">hello@horusluxury.com</div>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span>SSL Secured</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <Award className="w-4 h-4 text-yellow-400" />
                  <span>Trusted Partner</span>
                </div>
              </div>
            </div>

            {/* Popular Destinations */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6 flex items-center">
                <Globe className="w-5 h-5 mr-2 text-blue-400" />
                Popular Destinations
              </h4>
              <ul className="space-y-3">
                {popularDestinations.map((destination, index) => (
                  <li key={index}>
                    <button 
                      onClick={() => handleQuickLinkClick('Featured Properties')}
                      className="text-gray-300 hover:text-blue-400 transition-colors duration-200 text-left flex items-center group"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {destination}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-purple-400" />
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-300 hover:text-purple-400 transition-colors duration-200 flex items-center group"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="py-12 border-t border-gray-700">
          <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl p-8 border border-blue-500/20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <h4 className="text-2xl font-bold text-white mb-3 flex items-center justify-center lg:justify-start">
                  <Mail className="w-6 h-6 mr-2 text-blue-400" />
                  Stay Updated
                </h4>
                <p className="text-gray-300 max-w-md">
                  Get exclusive access to our latest luxury properties, insider travel tips, and special offers delivered directly to your inbox.
                </p>
              </div>
              
              <form onSubmit={handleSubscribe} className="flex w-full lg:w-auto max-w-md">
                <div className="relative flex-1">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 pr-12 rounded-l-xl text-gray-900 bg-white border-0 outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
                <Button 
                  type="submit" 
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-l-none px-6"
                >
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Copyright and Legal */}
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-400">
              <div>© 2024 Horus Luxury. All rights reserved.</div>
              <div className="hidden md:block">•</div>
              <div className="flex items-center space-x-4">
                {legalLinks.map((link, index) => (
                  <a 
                    key={index}
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => handleSocialLinkClick('Facebook')}
                className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-all duration-200 group"
              >
                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </button>
              <button 
                onClick={() => handleSocialLinkClick('Twitter')}
                className="w-10 h-10 bg-gray-800 hover:bg-blue-400 rounded-xl flex items-center justify-center transition-all duration-200 group"
              >
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </button>
              <button 
                onClick={() => handleSocialLinkClick('Instagram')}
                className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 rounded-xl flex items-center justify-center transition-all duration-200 group"
              >
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </button>
              <button 
                onClick={() => handleSocialLinkClick('LinkedIn')}
                className="w-10 h-10 bg-gray-800 hover:bg-blue-700 rounded-xl flex items-center justify-center transition-all duration-200 group"
              >
                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;