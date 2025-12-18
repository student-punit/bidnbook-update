import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Car, MapPin, Calendar, Clock, ArrowRight, Users, Shield, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

const tripTypes = [
  { id: "oneway", label: "One Way" },
  { id: "roundtrip", label: "Round Trip" },
  { id: "hourly", label: "Hourly Rental" },
];

const carTypes = [
  {
    id: 1,
    name: "Economy Sedan",
    category: "Dzire, Etios",
    capacity: 4,
    pricePerKm: 12,
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Premium Sedan",
    category: "Honda City, Ciaz",
    capacity: 4,
    pricePerKm: 16,
    image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "SUV",
    category: "Innova, Ertiga",
    capacity: 6,
    pricePerKm: 18,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Luxury SUV",
    category: "Fortuner, Endeavour",
    capacity: 6,
    pricePerKm: 25,
    image: "https://images.unsplash.com/photo-1606611013016-969c19ba7ec6?w=400&h=300&fit=crop",
  },
];

const popularRoutes = [
  { from: "Delhi", to: "Agra", distance: "233 km", price: 2799 },
  { from: "Mumbai", to: "Pune", distance: "150 km", price: 1999 },
  { from: "Bangalore", to: "Mysore", distance: "143 km", price: 1899 },
  { from: "Chennai", to: "Pondicherry", distance: "170 km", price: 2199 },
];

export default function Taxi() {
  const [tripType, setTripType] = useState("oneway");

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Reliable Taxi & Cab Services
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Book cabs for airport transfers, outstation trips, and city tours at the best prices
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl shadow-xl p-8 -mt-24 relative z-10 animate-scale-in">
              {/* Trip Type Tabs */}
              <div className="flex gap-2 mb-8">
                {tripTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setTripType(type.id)}
                    className={cn(
                      "px-6 py-3 rounded-lg font-medium transition-all",
                      tripType === type.id
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              {/* Booking Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Pickup Location"
                    className="pl-10 h-12 bg-secondary border-0"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Drop Location"
                    className="pl-10 h-12 bg-secondary border-0"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="date"
                    className="pl-10 h-12 bg-secondary border-0"
                  />
                </div>
                <Button variant="cta" size="xl" className="h-12">
                  Search Cabs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Car Types */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
              Choose Your Ride
            </h2>
            <p className="text-muted-foreground">
              Select from our fleet of well-maintained vehicles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {carTypes.map((car, index) => (
              <div
                key={car.id}
                className="bg-card rounded-2xl overflow-hidden shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-lg text-foreground">
                    {car.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">{car.category}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {car.capacity} seats
                    </div>
                    <div className="font-heading font-bold text-accent">
                      ₹{car.pricePerKm}/km
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
              Popular Routes
            </h2>
            <p className="text-muted-foreground">
              Most booked intercity cab routes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route, index) => (
              <div
                key={`${route.from}-${route.to}`}
                className="bg-card rounded-xl p-5 shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-semibold text-foreground">{route.from}</span>
                  <ArrowRight className="h-4 w-4 text-accent" />
                  <span className="font-semibold text-foreground">{route.to}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">{route.distance}</span>
                  <span className="font-heading font-bold text-accent">
                    ₹{route.price.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in-up">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                Safe & Verified
              </h3>
              <p className="text-muted-foreground text-sm">
                All drivers are verified and vehicles are sanitized regularly
              </p>
            </div>
            <div className="text-center animate-fade-in-up delay-100">
              <div className="w-16 h-16 rounded-2xl bg-cta/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-cta" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                24/7 Availability
              </h3>
              <p className="text-muted-foreground text-sm">
                Book anytime, anywhere with our round-the-clock service
              </p>
            </div>
            <div className="text-center animate-fade-in-up delay-200">
              <div className="w-16 h-16 rounded-2xl bg-success/10 flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-success" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                Transparent Pricing
              </h3>
              <p className="text-muted-foreground text-sm">
                No hidden charges, pay only for what you travel
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
