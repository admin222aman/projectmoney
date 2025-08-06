import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Award } from "lucide-react";
import { Link } from "wouter";

interface ProviderCardProps {
  provider: {
    id: string;
    businessName: string;
    description?: string;
    hourlyRate?: string;
    yearsExperience?: number;
    specialties?: string[];
    serviceRadius?: number;
    averageRating?: number;
    totalReviews?: number;
    user?: {
      firstName?: string;
      lastName?: string;
      profileImageUrl?: string;
      email?: string;
    };
  };
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  const displayName = provider.user 
    ? `${provider.user.firstName || ''} ${provider.user.lastName || ''}`.trim()
    : "Provider";
  
  const avatarUrl = provider.user?.profileImageUrl || 
    `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=2563eb&color=fff`;

  const rating = provider.averageRating || 0;
  const reviewCount = provider.totalReviews || 0;

  return (
    <Card className="hover:shadow-card-hover transition-all duration-200 border-gray-200 hover:border-primary/20 group" data-testid={`card-provider-${provider.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <img
            src={avatarUrl}
            alt={displayName}
            className="w-16 h-16 rounded-full object-cover border-2 border-gray-100 group-hover:border-primary/20 transition-colors"
            data-testid="img-provider-avatar"
          />
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-neutral-dark text-lg mb-1 truncate" data-testid="text-provider-name">
              {displayName}
            </h3>
            <p className="text-neutral-medium text-sm mb-2 truncate" data-testid="text-business-name">
              {provider.businessName}
            </p>
            
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                <span className="font-medium text-sm" data-testid="text-rating">
                  {rating.toFixed(1)}
                </span>
                <span className="text-neutral-medium text-xs ml-1" data-testid="text-review-count">
                  ({reviewCount} reviews)
                </span>
              </div>
              
              {provider.yearsExperience && (
                <div className="flex items-center text-neutral-medium text-xs">
                  <Award className="h-3 w-3 mr-1" />
                  <span>{provider.yearsExperience}y exp</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {provider.description && (
          <p className="text-neutral-medium text-sm mb-4 line-clamp-2" data-testid="text-description">
            {provider.description}
          </p>
        )}

        {provider.specialties && provider.specialties.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {provider.specialties.slice(0, 3).map((specialty, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="text-xs"
                data-testid={`badge-specialty-${index}`}
              >
                {specialty}
              </Badge>
            ))}
            {provider.specialties.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{provider.specialties.length - 3} more
              </Badge>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-primary font-bold text-lg" data-testid="text-hourly-rate">
              ${provider.hourlyRate || '75'}/hr
            </span>
            <div className="flex items-center text-neutral-medium text-xs">
              <MapPin className="h-3 w-3 mr-1" />
              <span>{provider.serviceRadius || 25} miles</span>
            </div>
          </div>
          
          <Link href={`/provider/${provider.id}`}>
            <Button 
              size="sm" 
              className="btn-primary hover:bg-primary-dark transition-colors"
              data-testid="button-view-provider"
            >
              View Profile
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
