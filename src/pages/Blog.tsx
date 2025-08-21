import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Calendar, 
  User, 
  Clock, 
  ArrowRight,
  MapPin,
  Star,
  Heart,
  Share2,
  BookOpen,
  TrendingUp,
  Globe
} from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Luxury Destinations for 2024",
      excerpt: "Discover the most exclusive and trending luxury destinations that are making waves in the travel world this year.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      readTime: "5 min read",
      category: "Travel",
      image: "/src/assets/property-bali.jpg",
      featured: true,
      tags: ["Luxury Travel", "Destinations", "2024 Trends"]
    },
    {
      id: 2,
      title: "The Ultimate Guide to Villa Rentals in Bali",
      excerpt: "Everything you need to know about finding and booking the perfect luxury villa in Bali, from location tips to insider secrets.",
      author: "Michael Chen",
      date: "March 12, 2024",
      readTime: "8 min read",
      category: "Destinations",
      image: "/src/assets/property-bali.jpg",
      featured: false,
      tags: ["Bali", "Villa Rentals", "Luxury"]
    },
    {
      id: 3,
      title: "Investment Properties: Dubai's Real Estate Boom",
      excerpt: "Why Dubai is becoming the go-to destination for luxury property investors and what you need to know before investing.",
      author: "Ahmed Al Mansouri",
      date: "March 10, 2024",
      readTime: "6 min read",
      category: "Investment",
      image: "/src/assets/property-dubai.jpg",
      featured: false,
      tags: ["Dubai", "Investment", "Real Estate"]
    },
    {
      id: 4,
      title: "Safari Adventures: Luxury Lodges in Kenya",
      excerpt: "Experience the wild beauty of Kenya while staying in some of the world's most luxurious safari lodges.",
      author: "Mama Sarah",
      date: "March 8, 2024",
      readTime: "7 min read",
      category: "Adventure",
      image: "/src/assets/property-kenya.jpg",
      featured: false,
      tags: ["Safari", "Kenya", "Adventure"]
    },
    {
      id: 5,
      title: "Manhattan Luxury: The Best Penthouses in NYC",
      excerpt: "Explore the most exclusive penthouses in Manhattan and what makes them the epitome of luxury living.",
      author: "Jennifer Smith",
      date: "March 5, 2024",
      readTime: "4 min read",
      category: "Luxury",
      image: "/src/assets/property-manhattan.jpg",
      featured: false,
      tags: ["Manhattan", "Penthouses", "Luxury"]
    },
    {
      id: 6,
      title: "AI-Powered Property Recommendations: The Future of Travel",
      excerpt: "How artificial intelligence is revolutionizing the way we discover and book luxury properties worldwide.",
      author: "David Wilson",
      date: "March 3, 2024",
      readTime: "9 min read",
      category: "Technology",
      image: "/src/assets/property-manhattan.jpg",
      featured: false,
      tags: ["AI", "Technology", "Innovation"]
    }
  ];

  const categories = [
    { name: "All", count: 6 },
    { name: "Travel", count: 2 },
    { name: "Destinations", count: 1 },
    { name: "Investment", count: 1 },
    { name: "Adventure", count: 1 },
    { name: "Luxury", count: 1 },
    { name: "Technology", count: 1 }
  ];

  const popularTags = [
    "Luxury Travel", "Bali", "Dubai", "Safari", "Manhattan", 
    "Investment", "Villa Rentals", "AI", "Technology", "Adventure"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <BookOpen className="w-8 h-8" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Luxury Travel Blog
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Discover the world's most exclusive destinations, insider tips, and luxury travel insights
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="font-medium">Expert Insights</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="font-medium">Luxury Destinations</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="font-medium">Travel Tips</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search articles..."
                className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-200"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.name}
                  variant={category.name === "All" ? "default" : "outline"}
                  size="sm"
                  className={category.name === "All" ? "bg-blue-600 hover:bg-blue-700" : ""}
                >
                  {category.name}
                  <Badge variant="secondary" className="ml-2 text-xs">
                    {category.count}
                  </Badge>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Article</h2>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-full">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-orange-500 text-white">Featured</Badge>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">{blogPosts[0].category}</span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{blogPosts[0].date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{blogPosts[0].readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{blogPosts[0].title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{blogPosts[0].excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="text-sm text-gray-600">By {blogPosts[0].author}</span>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-blue-600 text-white">{post.category}</Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl leading-tight">{post.title}</CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-3 h-3 text-gray-600" />
                      </div>
                      <span className="text-sm text-gray-600">{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Heart className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tags */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Topics</h2>
            <p className="text-lg text-gray-600">Explore articles by topic</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {popularTags.map((tag) => (
              <Button
                key={tag}
                variant="outline"
                size="sm"
                className="border-gray-300 text-gray-700 hover:bg-blue-50 hover:border-blue-300"
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-blue-100 mb-8">
              Get the latest luxury travel insights and exclusive offers delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                placeholder="Enter your email"
                className="flex-1 border-0 focus:ring-2 focus:ring-blue-300"
              />
              <Button className="bg-white text-blue-600 hover:bg-gray-100">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
