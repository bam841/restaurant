import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Info } from "lucide-react";
import Link from "next/link";

const galleryImages = [
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1517457373958-b7bdd058a548?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
];

const packages = [
  {
    name: "Day Rental",
    price: "₱5,000",
    time: "8:00 AM - 5:00 PM",
    features: ["Up to 50 guests", "Tables & Chairs included", "Basic sound system", "Parking space"],
  },
  {
    name: "Evening Rental",
    price: "₱7,500",
    time: "6:00 PM - 12:00 AM",
    features: ["Up to 50 guests", "Event lighting", "Bluetooth speakers", "Clean-up service", "Staff assistance"],
    popular: true,
  },
  {
    name: "Full Day",
    price: "₱12,000",
    time: "8:00 AM - 10:00 PM",
    features: ["Up to 80 guests", "Kitchen access", "VIP Room", "Full sound system", "Discounted catering"],
  },
];

export default function VenuePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">The Venue</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A versatile and beautiful space designed for celebrations, meetings, and everything in between.
        </p>
      </div>

      {/* Gallery Section */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
          Gallery <span className="text-sm font-normal text-muted-foreground">(A look at our space)</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="aspect-square relative overflow-hidden rounded-xl">
              <img 
                src={img} 
                alt={`Venue gallery ${idx + 1}`} 
                className="object-cover w-full h-full hover:scale-110 transition-transform duration-700 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Packages */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Rental Packages</h2>
          <p className="text-muted-foreground text-lg">Choose the perfect plan for your event.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <Card key={idx} className={`relative flex flex-col h-full border-2 ${pkg.popular ? "border-primary shadow-xl scale-105" : "border-border"}`}>
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                <div className="flex flex-col items-center">
                  <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                  <span className="text-sm text-muted-foreground mt-1">{pkg.time}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="space-y-4">
                  <div className="h-px bg-border w-full" />
                  <ul className="space-y-3">
                    {pkg.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-muted-foreground">
                        <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full text-lg py-6" variant={pkg.popular ? "default" : "outline"}>
                  <Link href="/bookings">Check Availability</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Additional Info */}
      <div className="mt-24 p-8 bg-accent/20 rounded-3xl border border-primary/10">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="bg-primary/10 p-4 rounded-full">
            <Info className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Important Information</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 text-muted-foreground">
              <li>• A 50% down payment is required to confirm your booking.</li>
              <li>• Security deposit may be required for large events.</li>
              <li>• Outside catering is allowed with a minimal corkage fee.</li>
              <li>• Cancellations must be made at least 7 days before the event.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
