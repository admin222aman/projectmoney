import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navigation from "@/components/navigation";
import { queryClient } from "@/lib/queryClient";
import { 
  Calendar, 
  DollarSign, 
  Users, 
  Star, 
  CheckCircle,
  XCircle,
  Clock,
  Plus,
  Briefcase
} from "lucide-react";

export default function ProviderDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: bookings = [], isLoading: bookingsLoading } = useQuery({
    queryKey: ["/api/bookings"],
    enabled: !!user?.isProvider,
  });

  const { data: services = [] } = useQuery({
    queryKey: ["/api/services"],
    enabled: !!user?.provider?.id,
  });

  const updateBookingMutation = useMutation({
    mutationFn: async ({ bookingId, status }: { bookingId: string; status: string }) => {
      const response = await fetch(`/api/bookings/${bookingId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to update booking");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      toast({
        title: "Success",
        description: "Booking status updated successfully",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update booking status",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-64"></div>
            <div className="grid md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-6">
                  <div className="h-4 bg-gray-200 rounded w-16 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-24 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user?.isProvider) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="p-8 text-center">
              <Briefcase className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Provider Dashboard</h2>
              <p className="text-gray-600 mb-6">
                You need to register as a service provider to access this dashboard.
              </p>
              <Button 
                onClick={() => window.location.href = '/provider/register'} 
                data-testid="button-register-provider"
              >
                Register as Provider
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: Calendar,
      color: "text-blue-600",
    },
    {
      title: "Completed Jobs",
      value: bookings.filter((b: any) => b.status === "completed").length,
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "Pending Requests",
      value: bookings.filter((b: any) => b.status === "pending").length,
      icon: Clock,
      color: "text-yellow-600",
    },
    {
      title: "Average Rating",
      value: user.provider?.averageRating || "N/A",
      icon: Star,
      color: "text-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="text-dashboard-title">
            Provider Dashboard
          </h1>
          <p className="text-gray-600">Manage your services and bookings</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} data-testid={`card-stat-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Provider Status */}
        {user.provider?.status === "pending" && (
          <Card className="mb-8 border-l-4 border-l-yellow-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Application Under Review</h3>
                  <p className="text-gray-600">Your provider application is being reviewed by our team. You'll receive an email once approved.</p>
                </div>
                <Badge variant="outline" className="text-yellow-600 border-yellow-300">
                  Pending
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {user.provider?.status === "rejected" && (
          <Card className="mb-8 border-l-4 border-l-red-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Application Rejected</h3>
                  <p className="text-gray-600">Your provider application was not approved. Please contact support for more information.</p>
                </div>
                <Badge variant="destructive">
                  Rejected
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tabs */}
        <Tabs defaultValue="bookings" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="bookings" data-testid="tab-bookings">Bookings</TabsTrigger>
            <TabsTrigger value="services" data-testid="tab-services">My Services</TabsTrigger>
            <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
          </TabsList>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Recent Bookings</h3>
              <Button variant="outline" data-testid="button-export-bookings">
                Export
              </Button>
            </div>
            
            {bookingsLoading ? (
              <Card>
                <CardContent className="p-6">
                  <div className="animate-pulse space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-16 bg-gray-200 rounded"></div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : bookings.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center">
                  <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
                  <p className="text-gray-600">Your booking requests will appear here</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking: any) => (
                  <Card key={booking.id} data-testid={`booking-card-${booking.id}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-gray-900">
                              {booking.service?.title}
                            </h4>
                            <Badge variant={
                              booking.status === 'confirmed' ? 'default' :
                              booking.status === 'completed' ? 'secondary' :
                              booking.status === 'cancelled' ? 'destructive' : 'outline'
                            }>
                              {booking.status}
                            </Badge>
                          </div>
                          <p className="text-gray-600 mb-2">
                            Customer: {booking.customer?.firstName} {booking.customer?.lastName}
                          </p>
                          <p className="text-sm text-gray-500">
                            Scheduled: {new Date(booking.scheduledDate).toLocaleString()}
                          </p>
                          {booking.customerNotes && (
                            <p className="text-sm text-gray-600 mt-2">
                              Notes: {booking.customerNotes}
                            </p>
                          )}
                        </div>
                        
                        <div className="flex flex-col gap-2 ml-4">
                          {booking.totalPrice && (
                            <div className="text-lg font-semibold text-primary text-right">
                              ${booking.totalPrice}
                            </div>
                          )}
                          
                          {booking.status === 'pending' && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateBookingMutation.mutate({ 
                                  bookingId: booking.id, 
                                  status: 'confirmed' 
                                })}
                                disabled={updateBookingMutation.isPending}
                                data-testid={`button-confirm-${booking.id}`}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Accept
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateBookingMutation.mutate({ 
                                  bookingId: booking.id, 
                                  status: 'cancelled' 
                                })}
                                disabled={updateBookingMutation.isPending}
                                data-testid={`button-reject-${booking.id}`}
                              >
                                <XCircle className="h-4 w-4 mr-1" />
                                Decline
                              </Button>
                            </div>
                          )}
                          
                          {booking.status === 'confirmed' && (
                            <Button
                              size="sm"
                              onClick={() => updateBookingMutation.mutate({ 
                                bookingId: booking.id, 
                                status: 'completed' 
                              })}
                              disabled={updateBookingMutation.isPending}
                              data-testid={`button-complete-${booking.id}`}
                            >
                              Mark Complete
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">My Services</h3>
              <Button data-testid="button-add-service">
                <Plus className="h-4 w-4 mr-2" />
                Add Service
              </Button>
            </div>
            
            {services.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center">
                  <Briefcase className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No services yet</h3>
                  <p className="text-gray-600 mb-4">Add services to start receiving bookings</p>
                  <Button data-testid="button-add-first-service">
                    Add Your First Service
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {services.map((service: any) => (
                  <Card key={service.id} data-testid={`service-card-${service.id}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {service.title}
                          </h4>
                          <Badge variant="outline" className="mb-2">
                            {service.category}
                          </Badge>
                          <p className="text-gray-600 text-sm">
                            {service.description}
                          </p>
                        </div>
                        <div className="text-right ml-4">
                          <div className="text-lg font-semibold text-primary">
                            ${service.price}
                          </div>
                          {service.duration && (
                            <div className="text-sm text-gray-500">
                              {service.duration} min
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline" data-testid={`button-edit-service-${service.id}`}>
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`button-delete-service-${service.id}`}>
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Provider Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Business Name
                    </label>
                    <div className="text-gray-900">{user.provider?.businessName || "Not set"}</div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hourly Rate
                    </label>
                    <div className="text-gray-900">${user.provider?.hourlyRate || "Not set"}</div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Years of Experience
                    </label>
                    <div className="text-gray-900">{user.provider?.yearsExperience || "Not set"}</div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service Radius
                    </label>
                    <div className="text-gray-900">{user.provider?.serviceRadius || 25} miles</div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <div className="text-gray-900">{user.provider?.description || "Not set"}</div>
                </div>
                
                <Button data-testid="button-edit-profile">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
