import { Building2, Package, Car, Plane, FileText, Gavel } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Building2,
    title: "Hotel Booking",
    description: "Find and book from thousands of hotels worldwide at the best prices.",
    link: "/hotels",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Package,
    title: "Travel Packages",
    description: "Curated domestic and international travel packages for every budget.",
    link: "/packages",
    color: "bg-cta/10 text-cta",
  },
  {
    icon: Car,
    title: "Taxi & Cab Services",
    description: "Reliable taxi and cab services for airport transfers and city tours.",
    link: "/taxi",
    color: "bg-success/10 text-success",
  },
  {
    icon: Plane,
    title: "Flight Booking",
    description: "Compare and book flights from major airlines at competitive prices.",
    link: "/flights",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: FileText,
    title: "Visa Assistance",
    description: "Hassle-free visa processing for all major destinations.",
    link: "/visa",
    color: "bg-warning/10 text-warning",
  },
  {
    icon: Gavel,
    title: "Bid-Based Deals",
    description: "Place bids on hotels and packages to win exclusive travel deals.",
    link: "/bid",
    color: "bg-destructive/10 text-destructive",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in-up">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
            <span className="bg-gradient-to-r from-accent to-cta bg-clip-text text-transparent font-bold text-sm uppercase tracking-wider">
              ✨ Our Services
            </span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-foreground mt-6 mb-6 leading-tight">
            Everything You Need for Your{" "}
            <span className="bg-gradient-to-r from-accent via-accent/80 to-cta bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground/90 font-medium">
            From booking to bidding, we've got all your travel needs covered in one{" "}
            <span className="text-foreground font-bold">intelligent platform</span>.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Link
              key={feature.title}
              to={feature.link}
              className="group bg-card rounded-2xl p-8 shadow-card card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-cta group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                {feature.title}
              </h3>
              <p className="text-muted-foreground/80 text-sm leading-relaxed font-medium">
                {feature.description}
              </p>
              <div className="mt-6 flex items-center bg-gradient-to-r from-accent to-cta bg-clip-text text-transparent font-bold text-sm group-hover:translate-x-1 transition-transform">
                <span>Learn more</span>
                <svg
                  className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
