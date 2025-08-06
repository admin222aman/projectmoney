import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import ServiceCategories from "@/components/service-categories";
import ProviderCard from "@/components/provider-card";
import { Link } from "wouter";
import { Calendar, MapPin, Star, Users, Briefcase } from "lucide-react";

export default function Home() {
  const { user } = useAuth();

  const { data: providers = [], isLoading: providersLoading } = useQuery({
    queryKey: ["/api/providers"],
  });

  const { data: recentBookings = [] } = useQuery({
    queryKey: ["/api/bookings"],
    enabled: !!user,
  });

  // Remove the problematic query
  // const { data: userProvider } = useQuery({
  //   queryKey: ["/api/providers/user"],
  //   enabled: !!user?.isProvider,
  // });

  const stats = [
    { title: "Active Providers", value: "1,200+", icon: Users },
    { title: "Services Completed", value: "15,000+", icon: Briefcase },
    { title: "Average Rating", value: "4.8", icon: Star },
    { title: "Cities Served", value: "50+", icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="text-welcome">
            Welcome back, {user?.firstName || 'User'}!
          </h1>
          <p className="text-gray-600">Find trusted local professionals for all your needs</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} data-testid={`card-stat-${index}`}>
                <CardContent className="p-4 text-center">
                  <Icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.title}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Provider Dashboard Link */}
        {user?.isProvider && (
          <Card className="mb-8 border-l-4 border-l-primary">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Provider Dashboard</h3>
                  <p className="text-gray-600">Manage your services, bookings, and profile</p>
                </div>
                <Link href="/dashboard">
                  <Button data-testid="button-provider-dashboard">
                    Go to Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Become Provider CTA */}
        {!user?.isProvider && (
          <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Become a Service Provider</h3>
                  <p className="text-gray-600">Start earning by offering your skills to the community</p>
                </div>
                <Link href="/provider/register">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white" data-testid="button-become-provider">
                    Join as Provider
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Bookings */}
        {recentBookings.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Recent Bookings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentBookings.slice(0, 3).map((booking: any) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg" data-testid={`booking-${booking.id}`}>
                    <div>
                      <h4 className="font-medium text-gray-900">{booking.service?.title}</h4>
                      <p className="text-sm text-gray-600">
                        {new Date(booking.scheduledDate).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant={
                      booking.status === 'confirmed' ? 'default' :
                      booking.status === 'completed' ? 'secondary' :
                      booking.status === 'cancelled' ? 'destructive' : 'outline'
                    }>
                      {booking.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Service Categories */}
        <ServiceCategories />

        {/* Top Providers */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Top-Rated Providers</h2>
            <Link href="/services">
              <Button variant="outline" data-testid="button-view-all-providers">
                View All
              </Button>
            </Link>
          </div>
          
          {providersLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full mr-4"></div>
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-24"></div>
                        <div className="h-3 bg-gray-200 rounded w-20"></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-200 rounded"></div>
                      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.slice(0, 6).map((provider: any) => (
                <ProviderCard key={provider.id} provider={provider} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
