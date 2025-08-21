import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { 
  Crown, 
  Star, 
  Shield, 
  Zap, 
  Users, 
  MapPin, 
  Calendar, 
  Phone, 
  Mail, 
  MessageSquare,
  CheckCircle,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Award,
  Clock,
  Globe,
  Heart,
  CreditCard,
  Loader2
} from 'lucide-react';

const PremiumServices = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const premiumServices = [
    {
      id: 'concierge',
      title: 'Luxury Concierge Service',
      description: 'Personal concierge to handle all your travel arrangements, reservations, and special requests.',
      price: 299,
      features: [
        '24/7 dedicated concierge',
        'Restaurant reservations',
        'Transportation arrangements',
        'Event tickets and bookings',
        'Personal shopping assistance',
        'Priority support'
      ],
      icon: Crown,
      color: 'bg-gradient-to-r from-yellow-400 to-orange-500',
      popular: true
    },
    {
      id: 'smart-recommendations',
      title: 'Smart Recommendations',
      description: 'Advanced algorithms to find the perfect property based on your preferences and travel history.',
      price: 199,
      features: [
        'Personalized property matching',
        'Travel pattern analysis',
        'Seasonal pricing insights',
        'Hidden gem discoveries',
        'Preference learning',
        'Smart notifications'
      ],
      icon: Sparkles,
      color: 'bg-gradient-to-r from-purple-400 to-pink-500',
      popular: false
    },
    {
      id: 'premium-support',
      title: 'Premium Support',
      description: 'Priority customer support with dedicated account manager and faster response times.',
      price: 149,
      features: [
        'Dedicated account manager',
        'Priority phone support',
        'Faster response times',
        'Extended support hours',
        'Escalation management',
        'Personalized assistance'
      ],
      icon: Shield,
      color: 'bg-gradient-to-r from-blue-400 to-cyan-500',
      popular: false
    },
    {
      id: 'travel-insurance',
      title: 'Comprehensive Travel Insurance',
      description: 'Complete travel protection covering cancellations, medical emergencies, and property damage.',
      price: 89,
      features: [
        'Trip cancellation coverage',
        'Medical emergency protection',
        'Property damage coverage',
        'Lost luggage protection',
        '24/7 emergency assistance',
        'Quick claims processing'
      ],
      icon: Shield,
      color: 'bg-gradient-to-r from-green-400 to-emerald-500',
      popular: false
    }
  ];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactForm.email)) {
      toast({
        title: "Invalid email address",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      
      setContactForm({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleServicePurchase = async (serviceId: string) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to purchase premium services.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // Simulate purchase process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Service purchased successfully!",
        description: "You'll receive confirmation and setup instructions shortly.",
      });
    } catch (error) {
      toast({
        title: "Purchase failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Crown className="w-8 h-8" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Premium Services
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Elevate your luxury travel experience with our exclusive premium services
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="font-medium">24/7 Support</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="font-medium">Personal Concierge</span>
              </div>
                               <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                   <span className="font-medium">Smart Recommendations</span>
                 </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Choose Your Premium Experience
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From personal concierge services to AI-powered recommendations, 
              we offer everything you need for the ultimate luxury travel experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {premiumServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <Card key={service.id} className="relative overflow-hidden hover:shadow-xl transition-all duration-300">
                  {service.popular && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-orange-500 text-white">Most Popular</Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">${service.price}</div>
                      <div className="text-sm text-gray-500">one-time fee</div>
                    </div>
                    
                    <div className="space-y-3">
                      {service.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      onClick={() => handleServicePurchase(service.id)}
                      disabled={loading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : (
                        <CreditCard className="w-4 h-4 mr-2" />
                      )}
                      Purchase Service
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Need Custom Services?
              </h2>
              <p className="text-lg text-gray-600">
                Contact our premium services team for personalized assistance and custom solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                    <span>Send us a message</span>
                  </CardTitle>
                  <CardDescription>
                    We'll get back to you within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Name</label>
                        <Input
                          value={contactForm.name}
                          onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Your name"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <Input
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Phone</label>
                        <Input
                          value={contactForm.phone}
                          onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Service Interest</label>
                        <Select value={contactForm.service} onValueChange={(value) => setContactForm(prev => ({ ...prev, service: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="concierge">Luxury Concierge</SelectItem>
                                                         <SelectItem value="smart-recommendations">Smart Recommendations</SelectItem>
                            <SelectItem value="premium-support">Premium Support</SelectItem>
                            <SelectItem value="travel-insurance">Travel Insurance</SelectItem>
                            <SelectItem value="custom">Custom Service</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700">Message</label>
                      <Textarea
                        value={contactForm.message}
                        onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Tell us about your needs..."
                        rows={4}
                        required
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={loading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : (
                        <ArrowRight className="w-4 h-4 mr-2" />
                      )}
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Phone className="w-5 h-5 text-blue-600" />
                      <span>Call us directly</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">+1 (555) 123-4567</p>
                        <p className="text-sm text-gray-600">Available 24/7 for premium members</p>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>Average response time: 2 minutes</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Mail className="w-5 h-5 text-blue-600" />
                      <span>Email us</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                                                 <p className="text-lg font-semibold text-gray-900">premium@horusluxury.com</p>
                         <p className="text-sm text-gray-600">For premium service inquiries</p>
                       </div>
                       <div>
                         <p className="text-lg font-semibold text-gray-900">support@horusluxury.com</p>
                         <p className="text-sm text-gray-600">For general support</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Globe className="w-5 h-5 text-blue-600" />
                      <span>Global Coverage</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">150+ countries covered</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">24/7 multilingual support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">Local expertise worldwide</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PremiumServices;
