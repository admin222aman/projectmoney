import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/navigation";
import { queryClient } from "@/lib/queryClient";
import { 
  Shield, 
  Users, 
  Calendar, 
  Star, 
  CheckCircle, 
  XCircle, 
  Trash2,
  Eye,
  UserCheck,
  UserX,
  AlertTriangle
} from "lucide-react";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const { toast } = useToast();

  const adminAuthMutation = useMutation({
    mutationFn: async (password: string) => {
      const response = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
        credentials: "include",
      });
      if (!response.ok) throw new Error("Invalid password");
      return response.json();
    },
    onSuccess: () => {
      setIsAuthenticated(true);
      toast({
        title: "Success",
        description: "Welcome to the admin panel",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Invalid admin password",
        variant: "destructive",
      });
    },
  });

  const { data: pendingProviders = [], isLoading: providersLoading } = useQuery({
    queryKey: ["/api/admin/providers"],
    enabled: isAuthenticated,
  });

  const { data: allBookings = [], isLoading: bookingsLoading } = useQuery({
    queryKey: ["/api/admin/bookings"],
    enabled: isAuthenticated,
  });

  const { data: allProviders = [] } = useQuery({
    queryKey: ["/api/providers", { status: "approved" }],
    enabled: isAuthenticated,
  });

  const updateProviderMutation = useMutation({
    mutationFn: async ({ providerId, status }: { providerId: string; status: string }) => {
      const response = await fetch(`/api/providers/${providerId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to update provider");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/providers"] });
      queryClient.invalidateQueries({ queryKey: ["/api/providers"] });
      toast({
        title: "Success",
        description: "Provider status updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update provider status",
        variant: "destructive",
      });
    },
  });

  const deleteReviewMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      const response = await fetch(`/api/reviews/${reviewId}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to delete review");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/providers"] });
      toast({
        title: "Success",
        description: "Review deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete review",
        variant: "destructive",
      });
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    adminAuthMutation.mutate(password);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card>
            <CardHeader className="text-center">
              <Shield className="h-12 w-12 mx-auto text-primary mb-4" />
              <CardTitle className="text-2xl">Admin Access</CardTitle>
              <p className="text-gray-600">Enter the admin password to continue</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="password">Admin Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    required
                    data-testid="input-admin-password"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={adminAuthMutation.isPending || !password}
                  data-testid="button-admin-login"
                >
                  {adminAuthMutation.isPending ? "Verifying..." : "Access Admin Panel"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: "Pending Providers",
      value: pendingProviders.length,
      icon: UserCheck,
      color: "text-yellow-600",
    },
    {
      title: "Active Providers",
      value: allProviders.length,
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Total Bookings",
      value: allBookings.length,
      icon: Calendar,
      color: "text-blue-600",
    },
    {
      title: "Completed Jobs",
      value: allBookings.filter((b: any) => b.status === "completed").length,
      icon: CheckCircle,
      color: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-gray-900" data-testid="text-admin-title">
              Admin Dashboard
            </h1>
          </div>
          <p className="text-gray-600">Manage providers, bookings, and platform oversight</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} data-testid={`card-admin-stat-${index}`}>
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

        {/* Tabs */}
        <Tabs defaultValue="providers" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="providers" data-testid="tab-admin-providers">
              Provider Management
            </TabsTrigger>
            <TabsTrigger value="bookings" data-testid="tab-admin-bookings">
              Booking Oversight
            </TabsTrigger>
            <TabsTrigger value="reviews" data-testid="tab-admin-reviews">
              Review Moderation
            </TabsTrigger>
          </TabsList>

          {/* Provider Management */}
          <TabsContent value="providers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5" />
                  Pending Provider Applications
                </CardTitle>
              </CardHeader>
              <CardContent>
                {providersLoading ? (
                  <div className="animate-pulse space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-16 bg-gray-200 rounded"></div>
                    ))}
                  </div>
                ) : pendingProviders.length === 0 ? (
                  <div className="text-center py-8">
                    <UserCheck className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No pending applications</h3>
                    <p className="text-gray-600">All provider applications have been processed</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingProviders.map((provider: any) => (
                      <div key={provider.id} className="border rounded-lg p-4" data-testid={`provider-pending-${provider.id}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <img
                                src={provider.user?.profileImageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(provider.user?.firstName || '')}+${encodeURIComponent(provider.user?.lastName || '')}&background=2563eb&color=fff`}
                                alt={`${provider.user?.firstName} ${provider.user?.lastName}`}
                                className="w-12 h-12 rounded-full object-cover"
                              />
                              <div>
                                <h4 className="font-semibold text-gray-900">
                                  {provider.user?.firstName} {provider.user?.lastName}
                                </h4>
                                <p className="text-gray-600">{provider.businessName}</p>
                              </div>
                            </div>
                            <p className="text-gray-700 mb-2">{provider.description}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>Rate: ${provider.hourlyRate}/hr</span>
                              <span>Experience: {provider.yearsExperience} years</span>
                              {provider.licenseNumber && (
                                <span>License: {provider.licenseNumber}</span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex gap-2 ml-4">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => setSelectedProvider(provider)}
                                  data-testid={`button-view-provider-${provider.id}`}
                                >
                                  <Eye className="h-4 w-4 mr-1" />
                                  View
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Provider Application Details</DialogTitle>
                                </DialogHeader>
                                {selectedProvider && (
                                  <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <label className="block text-sm font-medium mb-1">Full Name</label>
                                        <p className="text-gray-900">{selectedProvider.user?.firstName} {selectedProvider.user?.lastName}</p>
                                      </div>
                                      <div>
                                        <label className="block text-sm font-medium mb-1">Email</label>
                                        <p className="text-gray-900">{selectedProvider.user?.email}</p>
                                      </div>
                                      <div>
                                        <label className="block text-sm font-medium mb-1">Business Name</label>
                                        <p className="text-gray-900">{selectedProvider.businessName}</p>
                                      </div>
                                      <div>
                                        <label className="block text-sm font-medium mb-1">Hourly Rate</label>
                                        <p className="text-gray-900">${selectedProvider.hourlyRate}/hr</p>
                                      </div>
                                    </div>
                                    <div>
                                      <label className="block text-sm font-medium mb-1">Description</label>
                                      <p className="text-gray-900">{selectedProvider.description}</p>
                                    </div>
                                    {selectedProvider.specialties && (
                                      <div>
                                        <label className="block text-sm font-medium mb-1">Specialties</label>
                                        <div className="flex flex-wrap gap-2">
                                          {selectedProvider.specialties.map((specialty: string, index: number) => (
                                            <Badge key={index} variant="secondary">{specialty}</Badge>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </DialogContent>
                            </Dialog>
                            
                            <Button
                              size="sm"
                              onClick={() => updateProviderMutation.mutate({ 
                                providerId: provider.id, 
                                status: 'approved' 
                              })}
                              disabled={updateProviderMutation.isPending}
                              data-testid={`button-approve-provider-${provider.id}`}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateProviderMutation.mutate({ 
                                providerId: provider.id, 
                                status: 'rejected' 
                              })}
                              disabled={updateProviderMutation.isPending}
                              data-testid={`button-reject-provider-${provider.id}`}
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Booking Oversight */}
          <TabsContent value="bookings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  All Platform Bookings
                </CardTitle>
              </CardHeader>
              <CardContent>
                {bookingsLoading ? (
                  <div className="animate-pulse space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-16 bg-gray-200 rounded"></div>
                    ))}
                  </div>
                ) : allBookings.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
                    <p className="text-gray-600">Bookings will appear here as users make them</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {allBookings.slice(0, 20).map((booking: any) => (
                      <div key={booking.id} className="border rounded-lg p-4" data-testid={`booking-admin-${booking.id}`}>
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
                            
                            <div className="text-sm text-gray-600 space-y-1">
                              <p>Customer: {booking.customer?.firstName} {booking.customer?.lastName}</p>
                              <p>Scheduled: {new Date(booking.scheduledDate).toLocaleString()}</p>
                              <p>Total: ${booking.totalPrice}</p>
                              {booking.customerNotes && (
                                <p>Notes: {booking.customerNotes}</p>
                              )}
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-sm text-gray-500">
                              Created: {new Date(booking.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {allBookings.length > 20 && (
                      <div className="text-center pt-4">
                        <p className="text-sm text-gray-600">
                          Showing 20 of {allBookings.length} bookings
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Review Moderation */}
          <TabsContent value="reviews" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Review Moderation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <AlertTriangle className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Review Management</h3>
                  <p className="text-gray-600 mb-4">
                    This section allows you to moderate and delete inappropriate reviews.
                    Review deletion functionality is available through the API endpoints.
                  </p>
                  <Button variant="outline" data-testid="button-review-tools">
                    Access Review Tools
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
