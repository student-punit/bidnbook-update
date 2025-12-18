import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star, MapPin, Wifi, Car, Coffee, Search, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const hotels = [
  {
    id: 1,
    name: "Grand Palace Hotel",
    location: "New Delhi, India",
    rating: 4.8,
    reviews: 1250,
    price: 8999,
    originalPrice: 12999,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    amenities: ["wifi", "parking", "breakfast"],
  },
  {
    id: 2,
    name: "Ocean View Resort",
    location: "Goa, India",
    rating: 4.6,
    reviews: 890,
    price: 6499,
    originalPrice: 9999,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop",
    amenities: ["wifi", "breakfast"],
  },
  {
    id: 3,
    name: "Mountain Retreat",
    location: "Manali, India",
    rating: 4.9,
    reviews: 560,
    price: 7499,
    originalPrice: 10999,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop",
    amenities: ["wifi", "parking", "breakfast"],
  },
  {
    id: 4,
    name: "City Center Inn",
    location: "Mumbai, India",
    rating: 4.4,
    reviews: 2100,
    price: 4999,
    originalPrice: 7499,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop",
    amenities: ["wifi", "breakfast"],
  },
  {
    id: 5,
    name: "Heritage Haveli",
    location: "Jaipur, India",
    rating: 4.7,
    reviews: 780,
    price: 5999,
    originalPrice: 8999,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop",
    amenities: ["wifi", "parking"],
  },
  {
    id: 6,
    name: "Lakeside Paradise",
    location: "Udaipur, India",
    rating: 4.9,
    reviews: 430,
    price: 11999,
    originalPrice: 16999,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop",
    amenities: ["wifi", "parking", "breakfast"],
  },
];

const amenityIcons: Record<string, typeof Wifi> = {
  wifi: Wifi,
  parking: Car,
  breakfast: Coffee,
};

const priceRanges = [
  { label: "Under ₹5,000", min: 0, max: 5000 },
  { label: "₹5,000 - ₹10,000", min: 5000, max: 10000 },
  { label: "₹10,000 - ₹15,000", min: 10000, max: 15000 },
  { label: "Above ₹15,000", min: 15000, max: Infinity },
];

export default function Hotels() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(null);
  const [minRating, setMinRating] = useState<number | null>(null);

  const filteredHotels = hotels.filter((hotel) => {
    const matchesSearch =
      hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hotel.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPrice =
      selectedPriceRange === null ||
      (hotel.price >= priceRanges[selectedPriceRange].min &&
        hotel.price <= priceRanges[selectedPriceRange].max);

    const matchesRating = minRating === null || hotel.rating >= minRating;

    return matchesSearch && matchesPrice && matchesRating;
  });

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Find Your Perfect Stay
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Discover amazing hotels at the best prices across India
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search hotels or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 bg-card border-0"
                />
              </div>
              <Button variant="cta" size="xl">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Listings */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-72 shrink-0 animate-fade-in-up">
              <div className="bg-card rounded-2xl p-6 shadow-card sticky top-24">
                <div className="flex items-center gap-2 mb-6">
                  <SlidersHorizontal className="h-5 w-5 text-accent" />
                  <h3 className="font-heading font-bold text-lg">Filters</h3>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-semibold text-sm mb-3">Price Range</h4>
                  <div className="space-y-2">
                    {priceRanges.map((range, index) => (
                      <button
                        key={range.label}
                        onClick={() =>
                          setSelectedPriceRange(selectedPriceRange === index ? null : index)
                        }
                        className={cn(
                          "w-full text-left px-3 py-2 rounded-lg text-sm transition-all",
                          selectedPriceRange === index
                            ? "bg-accent text-accent-foreground"
                            : "bg-secondary hover:bg-secondary/80"
                        )}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating Filter */}
                <div>
                  <h4 className="font-semibold text-sm mb-3">Minimum Rating</h4>
                  <div className="flex gap-2">
                    {[4, 4.5, 4.8].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setMinRating(minRating === rating ? null : rating)}
                        className={cn(
                          "flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition-all",
                          minRating === rating
                            ? "bg-accent text-accent-foreground"
                            : "bg-secondary hover:bg-secondary/80"
                        )}
                      >
                        <Star className="h-4 w-4 fill-current" />
                        {rating}+
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full mt-6"
                  onClick={() => {
                    setSelectedPriceRange(null);
                    setMinRating(null);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </aside>

            {/* Hotel Listings */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">{filteredHotels.length}</span>{" "}
                  hotels found
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredHotels.map((hotel, index) => (
                  <article
                    key={hotel.id}
                    className="bg-card rounded-2xl overflow-hidden shadow-card card-hover animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                        <Star className="h-4 w-4 text-warning fill-warning" />
                        <span className="font-semibold text-sm">{hotel.rating}</span>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="font-heading font-bold text-lg text-foreground mb-1">
                        {hotel.name}
                      </h3>
                      <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                        <MapPin className="h-4 w-4" />
                        {hotel.location}
                      </div>

                      <div className="flex gap-2 mb-4">
                        {hotel.amenities.map((amenity) => {
                          const Icon = amenityIcons[amenity];
                          return (
                            <div
                              key={amenity}
                              className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center"
                              title={amenity}
                            >
                              <Icon className="h-4 w-4 text-muted-foreground" />
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-muted-foreground text-sm line-through">
                            ₹{hotel.originalPrice.toLocaleString()}
                          </span>
                          <div className="font-heading font-bold text-xl text-accent">
                            ₹{hotel.price.toLocaleString()}
                            <span className="text-muted-foreground text-sm font-normal">
                              /night
                            </span>
                          </div>
                        </div>
                        <Button variant="cta">Book Now</Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
