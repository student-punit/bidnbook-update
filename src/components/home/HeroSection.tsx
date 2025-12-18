import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Building2, Plane, Car, Package, FileText, Calendar, MapPin, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const searchTabs = [
  { id: "hotels", label: "Hotels", icon: Building2 },
  { id: "flights", label: "Flights", icon: Plane },
  { id: "taxi", label: "Taxi", icon: Car },
  { id: "packages", label: "Packages", icon: Package },
  { id: "visa", label: "Visa", icon: FileText },
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState("hotels");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 hero-gradient" />
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cta/10 rounded-full blur-2xl animate-float" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          {/* Headline */}
          <div className="space-y-4">
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-primary-foreground leading-tight tracking-tight">
              <span className="block">Book Smart.</span>
              <span className="block">Bid Better.</span>
              <span className="block mt-3">
                <span className="bg-gradient-to-r from-accent via-accent/80 to-cta bg-clip-text text-transparent animate-pulse">
                  Travel Smarter
                </span>
              </span>
            </h1>
          </div>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto font-medium leading-relaxed">
            Your all-in-one travel aggregator platform with{" "}
            <span className="bg-gradient-to-r from-accent to-cta bg-clip-text text-transparent font-bold">
              unique bidding system
            </span>
            {" "}for the best deals.
          </p>

          {/* Search Card */}
          <div className="bg-card rounded-2xl shadow-xl p-6 md:p-8 mt-12 animate-scale-in delay-200">
            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {searchTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300",
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-accent to-cta text-white shadow-lg shadow-accent/30"
                      : "bg-secondary text-secondary-foreground hover:bg-gradient-to-r hover:from-accent/20 hover:to-cta/20 hover:text-foreground"
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Search Form */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Where to?"
                  className="pl-10 h-12 bg-secondary border-0 focus-visible:ring-2 focus-visible:ring-accent"
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="date"
                  placeholder="Check-in"
                  className="pl-10 h-12 bg-secondary border-0 focus-visible:ring-2 focus-visible:ring-accent"
                />
              </div>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Guests"
                  className="pl-10 h-12 bg-secondary border-0 focus-visible:ring-2 focus-visible:ring-accent"
                />
              </div>
              <Button variant="cta" size="xl" className="h-12">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>
          </div>

          {/* Trust Badges */}

          <div className="flex flex-wrap justify-center gap-8 pt-12 animate-fade-in delay-300">
            <div className="flex items-center gap-3 bg-card/40 backdrop-blur-md px-6 py-3 rounded-full border border-accent/20 hover:border-accent/50 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/30 to-cta/30 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-accent" />
              </div>
              <span className="font-semibold text-primary-foreground">500+ Hotels</span>
            </div>
            <div className="flex items-center gap-3 bg-card/40 backdrop-blur-md px-6 py-3 rounded-full border border-cta/20 hover:border-cta/50 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cta/30 to-accent/30 flex items-center justify-center">
                <Users className="h-5 w-5 text-cta" />
              </div>
              <span className="font-semibold text-primary-foreground">50K+ Happy Travelers</span>
            </div>
            <div className="flex items-center gap-3 bg-card/40 backdrop-blur-md px-6 py-3 rounded-full border border-accent/20 hover:border-accent/50 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/30 to-cta/30 flex items-center justify-center">
                <Package className="h-5 w-5 text-accent" />
              </div>
              <span className="font-semibold text-primary-foreground">200+ Packages</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
