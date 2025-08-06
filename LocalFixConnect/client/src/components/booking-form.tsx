import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { queryClient } from "@/lib/queryClient";
import { format } from "date-fns";
import { CalendarIcon, Clock, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

const timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00", 
  "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
];

interface BookingFormProps {
  serviceId?: string;
  providerId?: string;
  service?: {
    id: string;
    title: string;
    description?: string;
    price?: string;
    duration?: number;
    category: string;
  };
  provider?: {
    id: string;
    businessName: string;
    hourlyRate?: string;
    user?: {
      firstName?: string;
      lastName?: string;
    };
  };
  onSuccess?: () => void;
}

export default function BookingForm({ 
  serviceId, 
  providerId, 
  service, 
  provider,
  onSuccess 
}: BookingFormProps) {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [notes, setNotes] = useState("");

  const createBookingMutation = useMutation({
    mutationFn: async (bookingData: any) => {
      if (!isAuthenticated) {
        throw new Error("Please sign in to book a service");
      }

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
        credentials: "include",
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to create booking");
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      toast({
        title: "Success",
        description: "Your booking request has been submitted successfully!",
      });
      
      // Reset form
      setSelectedDate(undefined);
      setSelectedTime("");
      setNotes("");
      
      if (onSuccess) {
        onSuccess();
      }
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
        description: error.message || "Failed to create booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to book a service.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
      return;
    }

    if (!selectedDate || !selectedTime) {
      toast({
        title: "Missing Information",
        description: "Please select a date and time for your booking.",
        variant: "destructive",
      });
      return;
    }

    if (!serviceId && !providerId) {
      toast({
        title: "Invalid Request",
        description: "Service or provider information is missing.",
        variant: "destructive",
      });
      return;
    }

    const scheduledDateTime = new Date(selectedDate);
    const [hours, minutes] = selectedTime.split(":").map(Number);
    scheduledDateTime.setHours(hours, minutes);

    const bookingData = {
      serviceId: serviceId || undefined,
      providerId: providerId || (service as any)?.providerId || provider?.id,
      scheduledDate: scheduledDateTime.toISOString(),
      customerNotes: notes.trim() || undefined,
      totalPrice: service?.price || provider?.hourlyRate || "75",
    };

    createBookingMutation.mutate(bookingData);
  };

  if (!isAuthenticated) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Sign In Required</h3>
          <p className="text-gray-600 mb-4">Please sign in to book this service.</p>
          <Button 
            onClick={() => window.location.href = "/api/login"}
            data-testid="button-signin-booking-form"
          >
            Sign In
          </Button>
        </CardContent>
      </Card>
    );
  }

  const displayPrice = service?.price || provider?.hourlyRate || "75";
  const serviceName = service?.title || "Professional Service";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5" />
          Book This Service
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Service Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900" data-testid="text-booking-service-name">
                {serviceName}
              </h4>
              <span className="font-bold text-primary" data-testid="text-booking-price">
                ${displayPrice}
                {!service && "/hr"}
              </span>
            </div>
            {service?.description && (
              <p className="text-sm text-gray-600">{service.description}</p>
            )}
            {provider && (
              <p className="text-sm text-gray-600 mt-1">
                with {provider.user?.firstName} {provider.user?.lastName} - {provider.businessName}
              </p>
            )}
          </div>

          {/* Date Selection */}
          <div>
            <Label htmlFor="date">Select Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !selectedDate && "text-muted-foreground"
                  )}
                  data-testid="button-select-date-form"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time Selection */}
          <div>
            <Label htmlFor="time">Select Time</Label>
            <Select value={selectedTime} onValueChange={setSelectedTime}>
              <SelectTrigger data-testid="select-time-form">
                <SelectValue placeholder="Choose a time slot" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Duration Display */}
          {service?.duration && (
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-2" />
              <span>Estimated duration: {service.duration} minutes</span>
            </div>
          )}

          {/* Notes */}
          <div>
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Describe your project, specific requirements, or any questions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              data-testid="textarea-notes-form"
            />
          </div>

          {/* Total Price */}
          <div className="border-t pt-4">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total Price:</span>
              <span className="text-primary" data-testid="text-total-price-form">
                ${displayPrice}
                {!service && " (hourly rate)"}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full btn-primary hover:bg-primary-dark"
            disabled={createBookingMutation.isPending || !selectedDate || !selectedTime}
            data-testid="button-submit-booking-form"
          >
            {createBookingMutation.isPending ? "Submitting..." : "Book Now"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
