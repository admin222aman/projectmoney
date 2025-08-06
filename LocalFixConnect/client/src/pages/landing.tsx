import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Zap, 
  Wrench, 
  Hammer, 
  PaintBucket, 
  Leaf, 
  Settings, 
  Star,
  CheckCircle
} from "lucide-react";

const serviceCategories = [
  { name: "Electrical", icon: Zap, description: "Wiring, repairs, installations" },
  { name: "Plumbing", icon: Wrench, description: "Pipes, fixtures, leaks" },
  { name: "Carpentry", icon: Hammer, description: "Custom builds, repairs" },
  { name: "Painting", icon: PaintBucket, description: "Interior, exterior" },
  { name: "Landscaping", icon: Leaf, description: "Gardens, lawn care" },
  { name: "Handyman", icon: Settings, description: "General repairs" },
];

const featuredProviders = [
  {
    name: "Mike Johnson",
    specialty: "Licensed Electrician",
    rating: 5.0,
    reviews: 47,
    description: "15+ years experience in residential and commercial electrical work. Available for emergencies.",
    rate: "$85/hr",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Sarah Chen",
    specialty: "Master Plumber",
    rating: 4.9,
    reviews: 63,
    description: "Specializing in bathroom renovations and pipe installations. Same-day service available.",
    rate: "$95/hr",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "David Rodriguez",
    specialty: "Custom Carpenter",
    rating: 5.0,
    reviews: 31,
    description: "Expert in custom furniture and home additions. Eco-friendly materials and practices.",
    rate: "$75/hr",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  }
];

const testimonials = [
  {
    name: "Jennifer Martinez",
    role: "Homeowner",
    comment: "Found an amazing electrician through localFix. The whole process was smooth and the work was completed perfectly. Highly recommend!",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  },
  {
    name: "Robert Thompson",
    role: "Licensed Contractor",
    comment: "As a service provider, localFix has helped me grow my business significantly. The platform is easy to use and brings quality customers.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
  },
  {
    name: "Lisa Park",
    role: "Property Manager",
    comment: "Quick, reliable, and affordable. localFix made it so easy to find help for my home renovation project. Will definitely use again!",
    image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop&crop=face"
  }
];

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-primary">localFix</h1>
              </div>
              <div className="hidden md:block ml-10">
                <div className="flex items-baseline space-x-4">
                  <a href="#services" className="text-neutral-dark hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Browse Services</a>
                  <a href="#how-it-works" className="text-neutral-medium hover:text-primary px-3 py-2 rounded-md text-sm font-medium">How It Works</a>
                  <a href="#providers" className="text-neutral-medium hover:text-primary px-3 py-2 rounded-md text-sm font-medium">For Professionals</a>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" onClick={handleLogin} data-testid="button-signin">
                  Sign In
                </Button>
                <Button onClick={handleLogin} data-testid="button-get-started">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div className="mb-12 lg:mb-0">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Connect with <span className="text-accent">Skilled</span> Local Professionals
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
                Find trusted electricians, plumbers, carpenters, and more in your area. Get quality work done fast and affordably.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Button 
                  className="bg-accent hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold"
                  onClick={handleLogin}
                  data-testid="button-find-professional"
                >
                  Find a Professional
                </Button>
                <Button 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold"
                  onClick={handleLogin}
                  data-testid="button-join-provider"
                >
                  Join as Provider
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Professional electrician working" 
                className="rounded-xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section id="services" className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-neutral-dark mb-4">Popular Services</h2>
            <p className="text-xl text-neutral-medium">Find the right professional for any job</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {serviceCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer" data-testid={`card-category-${index}`}>
                  <CardContent className="p-6 text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="text-primary text-2xl" size={32} />
                    </div>
                    <h3 className="font-semibold text-neutral-dark mb-2">{category.name}</h3>
                    <p className="text-sm text-neutral-medium">{category.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-neutral-dark mb-4">How localFix Works</h2>
            <p className="text-xl text-neutral-medium">Simple steps to get your job done</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-4">Describe Your Project</h3>
              <p className="text-neutral-medium">Tell us what you need done. Our smart matching system connects you with qualified professionals in your area.</p>
            </div>
            <div className="text-center">
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-4">Get Matched & Compare</h3>
              <p className="text-neutral-medium">Review profiles, ratings, and quotes from multiple providers. Choose the best fit for your needs and budget.</p>
            </div>
            <div className="text-center">
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-4">Book & Get It Done</h3>
              <p className="text-neutral-medium">Schedule your appointment, get quality work completed, and leave a review to help other customers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Providers */}
      <section id="providers" className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-neutral-dark mb-4">Top-Rated Professionals</h2>
            <p className="text-xl text-neutral-medium">Trusted experts in your community</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProviders.map((provider, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow" data-testid={`card-provider-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img 
                      src={provider.image} 
                      alt={provider.name} 
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h3 className="font-semibold text-neutral-dark">{provider.name}</h3>
                      <p className="text-neutral-medium text-sm">{provider.specialty}</p>
                      <div className="flex items-center mt-1">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} fill="currentColor" />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-neutral-medium">
                          {provider.rating} ({provider.reviews} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-neutral-medium mb-4">{provider.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-semibold">Starting at {provider.rate}</span>
                    <Button size="sm" onClick={handleLogin} data-testid={`button-view-profile-${index}`}>
                      View Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-neutral-dark mb-4">What Our Customers Say</h2>
            <p className="text-xl text-neutral-medium">Real experiences from real people</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-neutral-light" data-testid={`card-testimonial-${index}`}>
                <CardContent className="p-6">
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-neutral-dark mb-4">"{testimonial.comment}"</p>
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-12 h-12 rounded-full object-cover mr-3"
                    />
                    <div>
                      <h4 className="font-semibold text-neutral-dark">{testimonial.name}</h4>
                      <p className="text-sm text-neutral-medium">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8">Join thousands of satisfied customers and trusted professionals on localFix</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button 
              className="bg-accent hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold"
              onClick={handleLogin}
              data-testid="button-cta-find-professional"
            >
              Find a Professional
            </Button>
            <Button 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold"
              onClick={handleLogin}
              data-testid="button-cta-become-provider"
            >
              Become a Provider
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">localFix</h3>
              <p className="text-gray-300 mb-4">Connecting communities with skilled local professionals for all your home and business needs.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Customers</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-primary">Browse Services</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary">How It Works</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary">Customer Support</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary">Safety & Trust</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Professionals</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-primary">Join as Provider</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary">Provider Resources</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary">Success Stories</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary">Provider Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-primary">About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary">Careers</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-300">&copy; 2024 localFix. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
