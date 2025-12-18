import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plane, Calendar, Users, ArrowRightLeft, Clock, Luggage } from "lucide-react";
import { cn } from "@/lib/utils";

const tripTypes = [
  { id: "oneway", label: "One Way" },
  { id: "roundtrip", label: "Round Trip" },
  { id: "multicity", label: "Multi City" },
];

const flights = [
  {
    id: 1,
    airline: "Air India",
    logo: "https://images.unsplash.com/photo-1540339832862-474599807836?w=100&h=100&fit=crop",
    departure: "06:30",
    arrival: "09:00",
    duration: "2h 30m",
    from: "DEL",
    to: "BOM",
    price: 4599,
    stops: "Non-stop",
    baggage: "15kg",
  },
  {
    id: 2,
    airline: "IndiGo",
    logo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=100&h=100&fit=crop",
    departure: "08:15",
    arrival: "10:45",
    duration: "2h 30m",
    from: "DEL",
    to: "BOM",
    price: 3899,
    stops: "Non-stop",
    baggage: "15kg",
  },
  {
    id: 3,
    airline: "Vistara",
    logo: "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=100&h=100&fit=crop",
    departure: "10:00",
    arrival: "12:30",
    duration: "2h 30m",
    from: "DEL",
    to: "BOM",
    price: 5299,
    stops: "Non-stop",
    baggage: "20kg",
  },
  {
    id: 4,
    airline: "SpiceJet",
    logo: "https://images.unsplash.com/photo-1583395838144-09434e5e1c98?w=100&h=100&fit=crop",
    departure: "14:20",
    arrival: "17:05",
    duration: "2h 45m",
    from: "DEL",
    to: "BOM",
    price: 3499,
    stops: "1 Stop",
    baggage: "15kg",
  },
  {
    id: 5,
    airline: "Go First",
    logo: "https://images.unsplash.com/photo-1559628233-100c798642d4?w=100&h=100&fit=crop",
    departure: "18:45",
    arrival: "21:15",
    duration: "2h 30m",
    from: "DEL",
    to: "BOM",
    price: 3299,
    stops: "Non-stop",
    baggage: "15kg",
  },
];

export default function Flights() {
  const [tripType, setTripType] = useState("oneway");

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Book Flights at Best Prices
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Compare and book flights from major airlines with transparent pricing
            </p>
          </div>
        </div>
      </section>

      {/* Search Form */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-card rounded-2xl shadow-xl p-8 -mt-24 relative z-10 animate-scale-in">
              {/* Trip Type Tabs */}
              <div className="flex gap-4 mb-8">
                {tripTypes.map((type) => (
                  <label
                    key={type.id}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="tripType"
                      checked={tripType === type.id}
                      onChange={() => setTripType(type.id)}
                      className="w-4 h-4 text-accent"
                    />
                    <span
                      className={cn(
                        "font-medium",
                        tripType === type.id
                          ? "text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {type.label}
                    </span>
                  </label>
                ))}
              </div>

              {/* Search Form */}
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div className="relative md:col-span-2">
                  <Plane className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="From"
                    className="pl-10 h-14 bg-secondary border-0"
                  />
                </div>
                <div className="flex items-center justify-center">
                  <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                    <ArrowRightLeft className="h-5 w-5" />
                  </button>
                </div>
                <div className="relative md:col-span-2">
                  <Plane className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground rotate-90" />
                  <Input
                    placeholder="To"
                    className="pl-10 h-14 bg-secondary border-0"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="date"
                    className="pl-10 h-14 bg-secondary border-0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                {tripType === "roundtrip" && (
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="date"
                      placeholder="Return"
                      className="pl-10 h-14 bg-secondary border-0"
                    />
                  </div>
                )}
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Travelers"
                    className="pl-10 h-14 bg-secondary border-0"
                  />
                </div>
                <div className={cn("md:col-span-2", tripType !== "roundtrip" && "md:col-span-3")}>
                  <Button variant="cta" size="xl" className="w-full h-14">
                    Search Flights
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flight Results */}
      <section className="pb-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Available Flights
              </h2>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">{flights.length}</span> flights found
              </p>
            </div>

            <div className="space-y-4">
              {flights.map((flight, index) => (
                <div
                  key={flight.id}
                  className="bg-card rounded-2xl p-6 shadow-card card-hover animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    {/* Airline Info */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
                        <Plane className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-foreground">
                          {flight.airline}
                        </h3>
                        <p className="text-muted-foreground text-sm">{flight.stops}</p>
                      </div>
                    </div>

                    {/* Flight Times */}
                    <div className="flex items-center gap-8">
                      <div className="text-center">
                        <div className="font-heading text-xl font-bold text-foreground">
                          {flight.departure}
                        </div>
                        <div className="text-muted-foreground text-sm">{flight.from}</div>
                      </div>

                      <div className="flex flex-col items-center">
                        <div className="flex items-center gap-2 text-muted-foreground text-sm">
                          <Clock className="h-4 w-4" />
                          {flight.duration}
                        </div>
                        <div className="w-24 h-px bg-border my-2 relative">
                          <Plane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="font-heading text-xl font-bold text-foreground">
                          {flight.arrival}
                        </div>
                        <div className="text-muted-foreground text-sm">{flight.to}</div>
                      </div>
                    </div>

                    {/* Baggage */}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Luggage className="h-4 w-4" />
                      <span className="text-sm">{flight.baggage}</span>
                    </div>

                    {/* Price & Book */}
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="font-heading text-2xl font-bold text-accent">
                          ₹{flight.price.toLocaleString()}
                        </div>
                        <div className="text-muted-foreground text-sm">per person</div>
                      </div>
                      <Button variant="cta">Book Now</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
