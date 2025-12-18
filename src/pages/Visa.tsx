import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, Clock, CheckCircle, Search, Globe, Shield, Users } from "lucide-react";

const countries = [
  {
    id: 1,
    name: "United States",
    flag: "🇺🇸",
    type: "Tourist Visa",
    processingTime: "5-7 Days",
    price: 15999,
    requirements: ["Valid Passport", "Bank Statements", "Travel Insurance", "Hotel Booking"],
  },
  {
    id: 2,
    name: "United Kingdom",
    flag: "🇬🇧",
    type: "Tourist Visa",
    processingTime: "3-5 Days",
    price: 12999,
    requirements: ["Valid Passport", "Financial Proof", "Invitation Letter", "Travel Itinerary"],
  },
  {
    id: 3,
    name: "Schengen (Europe)",
    flag: "🇪🇺",
    type: "Tourist Visa",
    processingTime: "7-10 Days",
    price: 9999,
    requirements: ["Valid Passport", "Travel Insurance", "Bank Statements", "Flight Booking"],
  },
  {
    id: 4,
    name: "Australia",
    flag: "🇦🇺",
    type: "Tourist Visa",
    processingTime: "10-15 Days",
    price: 11999,
    requirements: ["Valid Passport", "Health Insurance", "Financial Documents", "Character Certificate"],
  },
  {
    id: 5,
    name: "Canada",
    flag: "🇨🇦",
    type: "Tourist Visa",
    processingTime: "7-12 Days",
    price: 13999,
    requirements: ["Valid Passport", "Bank Statements", "Employment Letter", "Travel History"],
  },
  {
    id: 6,
    name: "UAE",
    flag: "🇦🇪",
    type: "Tourist Visa",
    processingTime: "2-3 Days",
    price: 4999,
    requirements: ["Valid Passport", "Photograph", "Hotel Booking", "Return Tickets"],
  },
  {
    id: 7,
    name: "Singapore",
    flag: "🇸🇬",
    type: "Tourist Visa",
    processingTime: "3-5 Days",
    price: 3999,
    requirements: ["Valid Passport", "Photograph", "Travel Itinerary", "Bank Statement"],
  },
  {
    id: 8,
    name: "Thailand",
    flag: "🇹🇭",
    type: "Tourist Visa",
    processingTime: "3-4 Days",
    price: 2999,
    requirements: ["Valid Passport", "Photograph", "Hotel Booking", "Flight Tickets"],
  },
];

export default function Visa() {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Hassle-Free Visa Services
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Get your visa processed quickly and efficiently with expert assistance
            </p>
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for a country..."
                className="pl-12 h-14 bg-card border-0 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-4 animate-fade-in-up">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground">Fast Processing</h3>
                <p className="text-muted-foreground text-sm">Quick turnaround time</p>
              </div>
            </div>
            <div className="flex items-center gap-4 animate-fade-in-up delay-100">
              <div className="w-12 h-12 rounded-xl bg-cta/10 flex items-center justify-center shrink-0">
                <Shield className="h-6 w-6 text-cta" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground">100% Secure</h3>
                <p className="text-muted-foreground text-sm">Your documents are safe</p>
              </div>
            </div>
            <div className="flex items-center gap-4 animate-fade-in-up delay-200">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center shrink-0">
                <Users className="h-6 w-6 text-success" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground">Expert Team</h3>
                <p className="text-muted-foreground text-sm">Dedicated visa experts</p>
              </div>
            </div>
            <div className="flex items-center gap-4 animate-fade-in-up delay-300">
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center shrink-0">
                <Globe className="h-6 w-6 text-warning" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground">190+ Countries</h3>
                <p className="text-muted-foreground text-sm">Worldwide coverage</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
              Popular Destinations
            </h2>
            <p className="text-muted-foreground">
              Select your destination and apply for visa online
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {countries.map((country, index) => (
              <div
                key={country.id}
                className="bg-card rounded-2xl p-6 shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Country Header */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{country.flag}</span>
                  <div>
                    <h3 className="font-heading font-bold text-foreground">
                      {country.name}
                    </h3>
                    <p className="text-accent text-sm font-medium">{country.type}</p>
                  </div>
                </div>

                {/* Processing Time */}
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                  <Clock className="h-4 w-4" />
                  Processing: {country.processingTime}
                </div>

                {/* Requirements */}
                <div className="mb-5">
                  <h4 className="font-semibold text-sm text-foreground mb-2">Requirements:</h4>
                  <ul className="space-y-1">
                    {country.requirements.slice(0, 3).map((req) => (
                      <li key={req} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-3 w-3 text-success shrink-0" />
                        {req}
                      </li>
                    ))}
                    {country.requirements.length > 3 && (
                      <li className="text-sm text-accent">
                        +{country.requirements.length - 3} more
                      </li>
                    )}
                  </ul>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <span className="text-muted-foreground text-xs">Starting at</span>
                    <div className="font-heading font-bold text-xl text-accent">
                      ₹{country.price.toLocaleString()}
                    </div>
                  </div>
                  <Button variant="cta" size="sm">
                    Apply Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground">
              Simple 4-step process to get your visa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Choose Country", desc: "Select your destination" },
              { step: "02", title: "Submit Documents", desc: "Upload required documents" },
              { step: "03", title: "Track Application", desc: "Monitor your progress" },
              { step: "04", title: "Receive Visa", desc: "Get visa delivered" },
            ].map((item, index) => (
              <div
                key={item.step}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold text-xl">
                  {item.step}
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
