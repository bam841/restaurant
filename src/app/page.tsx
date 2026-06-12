import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, MapPin, UtensilsCrossed } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Placeholder for Hero Image */}
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Welcome to Domilyn's Place
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-200">
            Delicious local cuisine and a beautiful venue for your most memorable moments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-lg px-8">
              <Link href="/bookings">Book the Venue</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 bg-white/10 hover:bg-white/20 border-white text-white">
              <Link href="/menu">View Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features/Services Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Visit Us?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer a unique blend of authentic flavors and a cozy atmosphere that makes every visit special.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-none shadow-md bg-accent/20">
            <CardHeader>
              <UtensilsCrossed className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Authentic Flavors</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Our menu is crafted with local ingredients and traditional recipes that bring out the best of Batangas.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-accent/20">
            <CardHeader>
              <CalendarDays className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Event Venue</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                From birthdays to weddings, our space is perfect for intimate gatherings and grand celebrations.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-accent/20">
            <CardHeader>
              <MapPin className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Great Location</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Located in Pinagsibaan, Rosario, we're easily accessible and provide a peaceful escape from the city.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Menu Teaser */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Our Specialties</h2>
              <p className="text-muted-foreground">A taste of what we have to offer.</p>
            </div>
            <Button variant="link" asChild className="text-primary font-semibold text-lg">
              <Link href="/menu">Explore Full Menu →</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Special Bulalo", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800" },
              { name: "Crispy Pata", img: "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?auto=format&fit=crop&q=80&w=800" },
              { name: "Lomi Batangas", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800" },
              { name: "Adobo sa Dilaw", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=800" },
            ].map((item, idx) => (
              <Card key={idx} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardHeader className="p-4">
                  <CardTitle className="text-lg text-center">{item.name}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center bg-primary/5 rounded-2xl p-8 border border-primary/10">
            <h3 className="text-2xl font-bold mb-2">Unlimited Buffet for only <span className="text-primary text-3xl ml-1">₱280</span></h3>
            <p className="text-muted-foreground">Join us for a feast of your local favorites. Eat all you can, any time of the day!</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Experience Domilyn's?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Check our availability and book your next celebration with us today.
          </p>
          <Button size="lg" variant="secondary" asChild className="text-lg px-8">
            <Link href="/bookings">Make a Reservation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
