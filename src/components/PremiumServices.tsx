import { Crown, Sparkles, Shield, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const previewServices = [
  {
    id: 'concierge',
    title: "Luxury Concierge Service",
    description: "Personal concierge to handle all your travel arrangements and special requests.",
    price: 299,
    icon: Crown,
    color: 'bg-gradient-to-r from-yellow-400 to-orange-500',
    popular: true
  },
  {
    id: 'smart-recommendations',
    title: "Smart Recommendations",
    description: "Advanced algorithms to find the perfect property based on your preferences.",
    price: 199,
    icon: Sparkles,
    color: 'bg-gradient-to-r from-purple-400 to-pink-500',
    popular: false
  },
  {
    id: 'premium-support',
    title: "Premium Support",
    description: "Priority customer support with dedicated account manager and faster response times.",
    price: 149,
    icon: Shield,
    color: 'bg-gradient-to-r from-blue-400 to-cyan-500',
    popular: false
  }
];

const PremiumServices = () => {
  const handleViewAllServices = () => {
    window.location.href = '/premium-services';
  };

  return (
    <section id="premium-services" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Crown className="w-4 h-4 mr-2" />
            Premium Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Elevate Your Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our exclusive premium services designed to make your luxury travel truly exceptional.
          </p>
        </div>

        {/* Services Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {previewServices.map((service) => {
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
                
                <CardContent className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-4">${service.price}</div>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-600">24/7 Support</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-600">Personalized Service</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-600">Global Coverage</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button 
            onClick={handleViewAllServices}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg"
          >
            <ArrowRight className="w-5 h-5 mr-2" />
            View All Premium Services
          </Button>
          <p className="text-gray-600 mt-4">
            Discover our complete range of luxury services and personalized solutions
          </p>
        </div>
      </div>
    </section>
  );
};

export default PremiumServices;