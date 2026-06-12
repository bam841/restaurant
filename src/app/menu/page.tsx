import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const menuData = {
  "Main Courses": [
    { name: "Special Bulalo", description: "Slow-cooked beef shanks with bone marrow and local vegetables.", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800" },
    { name: "Crispy Pata", description: "Deep-fried pork knuckle served with a soy-vinegar dip.", img: "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?auto=format&fit=crop&q=80&w=800" },
    { name: "Adobo sa Dilaw", description: "Chicken and pork cooked in turmeric, vinegar, and garlic.", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=800" },
    { name: "Sinigang na Hipon", description: "Fresh shrimp in a sour tamarind broth with vegetables.", img: "https://images.unsplash.com/photo-1559844362-3f8d770c3d65?auto=format&fit=crop&q=80&w=800" },
  ],
  "Starters": [
    { name: "Lomi Batangas", description: "Thick egg noodles with various toppings and a rich savory broth.", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800" },
    { name: "Lumpiang Shanghai", description: "Deep-fried spring rolls filled with ground pork and vegetables.", img: "https://images.unsplash.com/photo-1606331123988-97bc1b697ce1?auto=format&fit=crop&q=80&w=800" },
    { name: "Pancit Guisado", description: "Stir-fried noodles with meat and vegetables.", img: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=800" },
  ],
  "Drinks & Desserts": [
    { name: "Halo-Halo", description: "Shaved ice with sweetened beans, fruits, and topped with ube halaya.", img: "https://images.unsplash.com/photo-1626202341495-97996c56b7c0?auto=format&fit=crop&q=80&w=800" },
    { name: "Fresh Buko Juice", description: "Natural coconut water served in its shell.", img: "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=800" },
    { name: "Sago't Gulaman", description: "Sweetened water with tapioca pearls and gelatin.", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800" },
  ]
};

export default function MenuPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Buffet Menu</h1>
        <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 max-w-lg mx-auto mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-1">Unlimited Feast</p>
          <p className="text-5xl font-black text-primary">₱280</p>
          <p className="text-sm font-medium text-muted-foreground mt-2">Per Plate • Eat All You Can</p>
        </div>
        <p className="text-muted-foreground">Authentic Batangan flavors served with love.</p>
      </div>

      <Tabs defaultValue="Main Courses" className="w-full">
        <div className="flex justify-center mb-12">
          <TabsList className="bg-muted p-1 rounded-xl">
            {Object.keys(menuData).map((category) => (
              <TabsTrigger key={category} value={category} className="px-6 py-2 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {Object.entries(menuData).map(([category, items]) => (
          <TabsContent key={category} value={category} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {items.map((item, idx) => (
                <Card key={idx} className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-none bg-accent/10">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-muted-foreground">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className="mt-20 p-8 bg-muted rounded-2xl text-center">
        <h2 className="text-2xl font-bold mb-4">Special Requests?</h2>
        <p className="text-muted-foreground mb-6">We also cater for customized menus for large events. Contact us to discuss your requirements.</p>
        <div className="flex justify-center gap-4">
          <Card className="p-4 bg-background">
            <p className="font-semibold text-primary">Call us: +63 9XX XXX XXXX</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
