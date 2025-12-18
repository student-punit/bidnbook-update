import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Users, Star, Calendar } from "lucide-react";

const packages = [
  {
    id: 1,
    name: "Golden Triangle Tour",
    destinations: ["Delhi", "Agra", "Jaipur"],
    duration: "6 Days / 5 Nights",
    groupSize: "2-12 People",
    rating: 4.8,
    reviews: 245,
    price: 24999,
    originalPrice: 34999,
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=600&fit=crop",
    highlights: ["Taj Mahal Visit", "Jaipur Forts", "Delhi Heritage"],
    type: "Domestic",
  },
  {
    id: 2,
    name: "Kerala Backwaters Escape",
    destinations: ["Kochi", "Munnar", "Alleppey"],
    duration: "5 Days / 4 Nights",
    groupSize: "2-8 People",
    rating: 4.9,
    reviews: 189,
    price: 19999,
    originalPrice: 28999,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&h=600&fit=crop",
    highlights: ["Houseboat Stay", "Tea Gardens", "Spice Plantations"],
    type: "Domestic",
  },
  {
    id: 3,
    name: "Bali Paradise Getaway",
    destinations: ["Ubud", "Seminyak", "Nusa Dua"],
    duration: "7 Days / 6 Nights",
    groupSize: "2-6 People",
    rating: 4.7,
    reviews: 312,
    price: 54999,
    originalPrice: 74999,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop",
    highlights: ["Rice Terraces", "Beach Resorts", "Temple Tours"],
    type: "International",
  },
  {
    id: 4,
    name: "Ladakh Adventure",
    destinations: ["Leh", "Nubra Valley", "Pangong"],
    duration: "8 Days / 7 Nights",
    groupSize: "4-15 People",
    rating: 4.9,
    reviews: 156,
    price: 32999,
    originalPrice: 44999,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=600&fit=crop",
    highlights: ["Khardung La Pass", "Monasteries", "Camping"],
    type: "Domestic",
  },
  {
    id: 5,
    name: "Dubai Luxury Tour",
    destinations: ["Dubai", "Abu Dhabi"],
    duration: "5 Days / 4 Nights",
    groupSize: "2-8 People",
    rating: 4.6,
    reviews: 278,
    price: 44999,
    originalPrice: 59999,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop",
    highlights: ["Burj Khalifa", "Desert Safari", "Luxury Shopping"],
    type: "International",
  },
  {
    id: 6,
    name: "Goa Beach Holiday",
    destinations: ["North Goa", "South Goa"],
    duration: "4 Days / 3 Nights",
    groupSize: "2-10 People",
    rating: 4.5,
    reviews: 421,
    price: 11999,
    originalPrice: 16999,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=600&fit=crop",
    highlights: ["Beach Parties", "Water Sports", "Portuguese Heritage"],
    type: "Domestic",
  },
];

export default function Packages() {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Curated Travel Packages
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Explore our handpicked domestic and international tour packages designed for unforgettable experiences
            </p>
          </div>
        </div>
      </section>

      {/* Package Categories */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Domestic Packages */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-accent rounded-full" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                Domestic Packages
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages
                .filter((pkg) => pkg.type === "Domestic")
                .map((pkg, index) => (
                  <article
                    key={pkg.id}
                    className="bg-card rounded-2xl overflow-hidden shadow-card card-hover animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                        {pkg.type}
                      </div>
                      <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                        <Star className="h-4 w-4 text-warning fill-warning" />
                        <span className="font-semibold text-sm">{pkg.rating}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                        {pkg.name}
                      </h3>

                      <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                        <MapPin className="h-4 w-4" />
                        {pkg.destinations.join(" → ")}
                      </div>

                      <div className="flex flex-wrap gap-3 mb-4">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {pkg.duration}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          {pkg.groupSize}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {pkg.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div>
                          <span className="text-muted-foreground text-sm line-through">
                            ₹{pkg.originalPrice.toLocaleString()}
                          </span>
                          <div className="font-heading font-bold text-xl text-accent">
                            ₹{pkg.price.toLocaleString()}
                          </div>
                        </div>
                        <Button variant="cta">View Details</Button>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          </div>

          {/* International Packages */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-cta rounded-full" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                International Packages
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages
                .filter((pkg) => pkg.type === "International")
                .map((pkg, index) => (
                  <article
                    key={pkg.id}
                    className="bg-card rounded-2xl overflow-hidden shadow-card card-hover animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-3 left-3 bg-cta text-cta-foreground px-3 py-1 rounded-full text-xs font-semibold">
                        {pkg.type}
                      </div>
                      <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                        <Star className="h-4 w-4 text-warning fill-warning" />
                        <span className="font-semibold text-sm">{pkg.rating}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                        {pkg.name}
                      </h3>

                      <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                        <MapPin className="h-4 w-4" />
                        {pkg.destinations.join(" → ")}
                      </div>

                      <div className="flex flex-wrap gap-3 mb-4">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {pkg.duration}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          {pkg.groupSize}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {pkg.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div>
                          <span className="text-muted-foreground text-sm line-through">
                            ₹{pkg.originalPrice.toLocaleString()}
                          </span>
                          <div className="font-heading font-bold text-xl text-cta">
                            ₹{pkg.price.toLocaleString()}
                          </div>
                        </div>
                        <Button variant="cta">View Details</Button>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
