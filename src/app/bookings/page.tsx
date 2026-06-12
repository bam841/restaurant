"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Clock, Users, Phone, User, MessageSquare } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default function BookingsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <div className="max-w-md mx-auto p-8 bg-accent/20 rounded-3xl border border-primary/10">
          <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <CalendarIcon className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Request Sent!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for choosing Domilyn's Place. We have received your booking request for <strong>{date ? format(date, "PPP") : "your selected date"}</strong>. We will contact you shortly to confirm the details.
          </p>
          <Button onClick={() => setIsSuccess(false)} variant="outline" className="w-full">
            Make Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Side */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold mb-4">Book Your Event</h1>
              <p className="text-muted-foreground text-lg">
                Fill out the form to request a reservation. Our team will get back to you within 24 hours to finalize your booking.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50 border">
                <div className="bg-primary/10 p-2 rounded-lg mt-1">
                  <CalendarIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Flexible Scheduling</h3>
                  <p className="text-sm text-muted-foreground text-balance">
                    Select any available date on the calendar. For special multi-day events, please contact us directly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50 border">
                <div className="bg-primary/10 p-2 rounded-lg mt-1">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Capacity Planning</h3>
                  <p className="text-sm text-muted-foreground text-balance">
                    Whether it's an intimate dinner or a large party, we can accommodate your needs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <Card className="shadow-xl border-none">
            <CardHeader className="bg-primary text-primary-foreground rounded-t-xl">
              <CardTitle>Reservation Request</CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Please provide your details below.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2">
                      <User className="h-4 w-4" /> Full Name
                    </Label>
                    <Input id="name" placeholder="Juan Dela Cruz" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="h-4 w-4" /> Phone Number
                    </Label>
                    <Input id="phone" type="tel" placeholder="09XX XXX XXXX" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4" /> Select Date
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal h-11",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date()}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guests" className="flex items-center gap-2">
                      <Users className="h-4 w-4" /> Estimated Guests
                    </Label>
                    <Input id="guests" type="number" placeholder="20" min="1" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type" className="flex items-center gap-2">
                      <Clock className="h-4 w-4" /> Event Type
                    </Label>
                    <Input id="type" placeholder="Birthday, Meeting, etc." required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes" className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" /> Additional Notes
                  </Label>
                  <textarea
                    id="notes"
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Tell us about special requests or menu preferences..."
                  />
                </div>

                <Button type="submit" className="w-full py-6 text-lg" disabled={isSubmitting}>
                  {isSubmitting ? "Sending Request..." : "Submit Reservation Request"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
