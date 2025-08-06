import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/navigation";
import { useLocation } from "wouter";
import { ArrowLeft, Briefcase, DollarSign, MapPin } from "lucide-react";

const specialtyOptions = [
  "General Handyman", "Electrical Work", "Plumbing", "Carpentry", 
  "Painting", "Landscaping", "Cleaning", "HVAC", "Roofing", "Flooring"
];

export default function ProviderRegistration() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  
  const [formData, setFormData] = useState({
    businessName: "",
    description: "",
    specialties: [] as string[],
    hourlyRate: "",
    yearsExperience: "",
    licenseNumber: "",
    serviceRadius: "",
  });

  const createProviderMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/providers", "POST", data);
    },
    onSuccess: () => {
      toast({
        title: "Application Submitted!",
        description: "Your provider application has been submitted for review. You'll be notified once approved.",
      });
      setLocation("/dashboard");
      // Reload user data to refresh provider status
      window.location.reload();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit provider application",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const submitData = {
      ...formData,
      hourlyRate: parseFloat(formData.hourlyRate),
      yearsExperience: parseInt(formData.yearsExperience),
      serviceRadius: parseInt(formData.serviceRadius),
      specialties: formData.specialties,
      availability: ["monday", "tuesday", "wednesday", "thursday", "friday"], // Default availability
    };

    createProviderMutation.mutate(submitData);
  };

  const handleSpecialtyChange = (specialty: string) => {
    setFormData(prev => ({
      ...prev,
      specialties: prev.specialties.includes(specialty)
        ? prev.specialties.filter(s => s !== specialty)
        : [...prev.specialties, specialty]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="mb-4"
            data-testid="button-back-home"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
              <Briefcase className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Become a Service Provider</h1>
            <p className="text-gray-600">Join our marketplace and start earning by offering your professional services</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Provider Application</CardTitle>
            <p className="text-sm text-gray-600">Tell us about your business and services. All applications are reviewed by our admin team.</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Business Name */}
              <div>
                <Label htmlFor="businessName">Business Name *</Label>
                <Input
                  id="businessName"
                  value={formData.businessName}
                  onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                  placeholder="Your business or professional name"
                  required
                  data-testid="input-business-name"
                />
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">About Your Services *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your services, experience, and what makes you unique..."
                  rows={4}
                  required
                  data-testid="textarea-description"
                />
              </div>

              {/* Specialties */}
              <div>
                <Label>Specialties *</Label>
                <p className="text-sm text-gray-600 mb-3">Select all services you provide</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {specialtyOptions.map((specialty) => (
                    <label key={specialty} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.specialties.includes(specialty)}
                        onChange={() => handleSpecialtyChange(specialty)}
                        className="rounded border-gray-300"
                        data-testid={`checkbox-${specialty.toLowerCase().replace(/\s+/g, '-')}`}
                      />
                      <span className="text-sm">{specialty}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Hourly Rate */}
              <div>
                <Label htmlFor="hourlyRate">Hourly Rate (USD) *</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="hourlyRate"
                    type="number"
                    min="10"
                    step="5"
                    value={formData.hourlyRate}
                    onChange={(e) => setFormData(prev => ({ ...prev, hourlyRate: e.target.value }))}
                    placeholder="50"
                    className="pl-10"
                    required
                    data-testid="input-hourly-rate"
                  />
                </div>
              </div>

              {/* Years of Experience */}
              <div>
                <Label htmlFor="yearsExperience">Years of Experience *</Label>
                <Input
                  id="yearsExperience"
                  type="number"
                  min="0"
                  max="50"
                  value={formData.yearsExperience}
                  onChange={(e) => setFormData(prev => ({ ...prev, yearsExperience: e.target.value }))}
                  placeholder="5"
                  required
                  data-testid="input-years-experience"
                />
              </div>

              {/* License Number */}
              <div>
                <Label htmlFor="licenseNumber">License Number (Optional)</Label>
                <Input
                  id="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, licenseNumber: e.target.value }))}
                  placeholder="Professional license number if applicable"
                  data-testid="input-license-number"
                />
              </div>

              {/* Service Radius */}
              <div>
                <Label htmlFor="serviceRadius">Service Radius (miles) *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="serviceRadius"
                    type="number"
                    min="1"
                    max="100"
                    value={formData.serviceRadius}
                    onChange={(e) => setFormData(prev => ({ ...prev, serviceRadius: e.target.value }))}
                    placeholder="25"
                    className="pl-10"
                    required
                    data-testid="input-service-radius"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setLocation("/")}
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={createProviderMutation.isPending || formData.specialties.length === 0}
                  data-testid="button-submit-application"
                >
                  {createProviderMutation.isPending ? "Submitting..." : "Submit Application"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}