import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/navigation";
import { Link } from "wouter";
import { 
  Star, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Calendar, 
  Award,
  Briefcase 
} from "lucide-react";

export default function ProviderProfile() {
  const { id } = useParams();

  const { data: provider, isLoading } = useQuery({
    queryKey: ["/api/providers", id],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-8 bg-gray-200 rounded w-48 mb-2"></div>
                  <div className="h-5 bg-gray-200 rounded w-32 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Provider Not Found</h1>
            <p className="text-gray-600 mb-4">The provider you're looking for doesn't exist.</p>
            <Link href="/services">
              <Button>Browse All Providers</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Provider Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <img
                src={provider.user?.profileImageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(provider.user?.firstName || '')}+${encodeURIComponent(provider.user?.lastName || '')}&background=2563eb&color=fff`}
                alt={`${provider.user?.firstName} ${provider.user?.lastName}`}
                className="w-24 h-24 rounded-full object-cover"
                data-testid="img-provider-avatar"
              />
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-1" data-testid="text-provider-name">
                      {provider.user?.firstName} {provider.user?.lastName}
                    </h1>
                    <h2 className="text-xl text-gray-600 mb-2" data-testid="text-business-name">
                      {provider.businessName}
                    </h2>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center">
                        <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                        <span className="font-semibold" data-testid="text-rating">
                          {provider.averageRating || 0}
                        </span>
                        <span className="text-gray-600 ml-1" data-testid="text-review-count">
                          ({provider.totalReviews || 0} reviews)
                        </span>
                      </div>
                      
                      {provider.yearsExperience && (
                        <div className="flex items-center text-gray-600">
                          <Award className="h-4 w-4 mr-1" />
                          <span>{provider.yearsExperience} years experience</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary" data-testid="text-hourly-rate">
                        ${provider.hourlyRate}/hr
                      </div>
                      <div className="text-sm text-gray-600">Starting rate</div>
                    </div>
                    
                    <Link href={`/booking?providerId=${provider.id}`}>
                      <Button className="w-full" data-testid="button-book-now">
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </div>

                <p className="text-gray-700 mb-4" data-testid="text-description">
                  {provider.description}
                </p>

                {provider.specialties && provider.specialties.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {provider.specialties.map((specialty: string, index: number) => (
                      <Badge key={index} variant="secondary" data-testid={`badge-specialty-${index}`}>
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>Within {provider.serviceRadius || 25} miles</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>Response within 2 hours</span>
                  </div>
                  {provider.licenseNumber && (
                    <div className="flex items-center">
                      <Award className="h-4 w-4 mr-1" />
                      <span>Licensed #{provider.licenseNumber}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Services */}
          <div className="md:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5" />
                  Services Offered
                </CardTitle>
              </CardHeader>
              <CardContent>
                {provider.services && provider.services.length > 0 ? (
                  <div className="space-y-4">
                    {provider.services.map((service: any) => (
                      <div key={service.id} className="border rounded-lg p-4" data-testid={`service-${service.id}`}>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-gray-900">{service.title}</h3>
                          <div className="text-right">
                            <div className="font-semibold text-primary">${service.price}</div>
                            {service.duration && (
                              <div className="text-sm text-gray-600">{service.duration} min</div>
                            )}
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-2">{service.description}</p>
                        <Badge variant="outline">{service.category}</Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">No services listed yet.</p>
                )}
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Customer Reviews
                </CardTitle>
              </CardHeader>
              <CardContent>
                {provider.reviews && provider.reviews.length > 0 ? (
                  <div className="space-y-6">
                    {provider.reviews.map((review: any) => (
                      <div key={review.id} data-testid={`review-${review.id}`}>
                        <div className="flex items-start gap-4">
                          <img
                            src={review.customer?.profileImageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(review.customer?.firstName || 'User')}&background=64748b&color=fff`}
                            alt={review.customer?.firstName}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-semibold text-gray-900">
                                {review.customer?.firstName} {review.customer?.lastName}
                              </h4>
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating
                                        ? "text-yellow-400 fill-current"
                                        : "text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-700 mb-2">{review.comment}</p>
                            <div className="text-sm text-gray-500">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <Separator className="mt-6" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">No reviews yet.</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {provider.user?.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-700">{provider.user.email}</span>
                  </div>
                )}
                
                {provider.user?.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-700">{provider.user.phone}</span>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">
                    Service radius: {provider.serviceRadius || 25} miles
                  </span>
                </div>

                <Separator />
                
                <Link href={`/booking?providerId=${provider.id}`}>
                  <Button className="w-full" data-testid="button-book-service">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book a Service
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
