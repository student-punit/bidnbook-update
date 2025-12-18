import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Gavel, Clock, Users, TrendingUp, Star, MapPin, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const bidDeals = [
  {
    id: 1,
    name: "5-Star Goa Beach Resort",
    location: "South Goa, India",
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
    originalPrice: 15999,
    currentBid: 8500,
    minBid: 5000,
    bidders: 12,
    timeLeft: 3600, // seconds
    rating: 4.8,
  },
  {
    id: 2,
    name: "Maldives Paradise Package",
    location: "Maldives",
    type: "Package",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop",
    originalPrice: 89999,
    currentBid: 62000,
    minBid: 45000,
    bidders: 28,
    timeLeft: 7200,
    rating: 4.9,
  },
  {
    id: 3,
    name: "Kashmir Luxury Houseboat",
    location: "Srinagar, India",
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    originalPrice: 12999,
    currentBid: 7200,
    minBid: 4000,
    bidders: 8,
    timeLeft: 1800,
    rating: 4.7,
  },
  {
    id: 4,
    name: "Thailand Adventure Tour",
    location: "Bangkok & Phuket",
    type: "Package",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&h=600&fit=crop",
    originalPrice: 45999,
    currentBid: 32000,
    minBid: 25000,
    bidders: 15,
    timeLeft: 5400,
    rating: 4.6,
  },
  {
    id: 5,
    name: "Rajasthan Heritage Stay",
    location: "Udaipur, India",
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop",
    originalPrice: 18999,
    currentBid: 11500,
    minBid: 8000,
    bidders: 19,
    timeLeft: 10800,
    rating: 4.9,
  },
  {
    id: 6,
    name: "Singapore City Explorer",
    location: "Singapore",
    type: "Package",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=600&fit=crop",
    originalPrice: 54999,
    currentBid: 38000,
    minBid: 30000,
    bidders: 22,
    timeLeft: 14400,
    rating: 4.8,
  },
];

function CountdownTimer({ seconds }: { seconds: number }) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const secs = timeLeft % 60;

  return (
    <div className="flex gap-2">
      <div className="bg-primary text-primary-foreground px-2 py-1 rounded-md text-center min-w-[40px]">
        <span className="font-heading font-bold">{hours.toString().padStart(2, "0")}</span>
        <span className="text-xs block opacity-80">hrs</span>
      </div>
      <div className="bg-primary text-primary-foreground px-2 py-1 rounded-md text-center min-w-[40px]">
        <span className="font-heading font-bold">{minutes.toString().padStart(2, "0")}</span>
        <span className="text-xs block opacity-80">min</span>
      </div>
      <div className="bg-primary text-primary-foreground px-2 py-1 rounded-md text-center min-w-[40px]">
        <span className="font-heading font-bold">{secs.toString().padStart(2, "0")}</span>
        <span className="text-xs block opacity-80">sec</span>
      </div>
    </div>
  );
}

export default function Bid() {
  const [bidAmounts, setBidAmounts] = useState<Record<number, string>>({});

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bid-gradient" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground px-4 py-2 rounded-full mb-6">
              <Gavel className="h-5 w-5" />
              <span className="font-semibold">Exclusive Bidding Platform</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4">
              Bid to Win Amazing Travel Deals
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Place your bids on hotels and travel packages. Win exclusive deals at prices you decide!
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Trophy className="h-5 w-5 text-warning" />
                <span>500+ Deals Won</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Users className="h-5 w-5 text-warning" />
                <span>10K+ Active Bidders</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <TrendingUp className="h-5 w-5 text-warning" />
                <span>Up to 60% Savings</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: "🔍", title: "Browse Deals", desc: "Explore available auctions" },
              { icon: "💰", title: "Place Bid", desc: "Enter your desired price" },
              { icon: "⏰", title: "Wait & Win", desc: "Highest bidder wins" },
              { icon: "🎉", title: "Book & Travel", desc: "Confirm and enjoy" },
            ].map((step, index) => (
              <div key={step.title} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <span className="text-4xl">{step.icon}</span>
                <h3 className="font-heading font-bold text-foreground mt-3 mb-1">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Bids */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
              Live Auctions
            </h2>
            <p className="text-muted-foreground">
              Place your bids now before time runs out!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bidDeals.map((deal, index) => (
              <article
                key={deal.id}
                className="bg-card rounded-2xl overflow-hidden shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={deal.image}
                    alt={deal.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={cn(
                        "px-3 py-1 rounded-full text-xs font-semibold",
                        deal.type === "Hotel"
                          ? "bg-accent text-accent-foreground"
                          : "bg-cta text-cta-foreground"
                      )}
                    >
                      {deal.type}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                    <Star className="h-4 w-4 text-warning fill-warning" />
                    <span className="font-semibold text-sm">{deal.rating}</span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <CountdownTimer seconds={deal.timeLeft} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-1">
                    {deal.name}
                  </h3>
                  <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                    <MapPin className="h-4 w-4" />
                    {deal.location}
                  </div>

                  {/* Price Info */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-muted-foreground text-sm line-through">
                        ₹{deal.originalPrice.toLocaleString()}
                      </span>
                      <div className="font-heading font-bold text-xl text-warning">
                        ₹{deal.currentBid.toLocaleString()}
                      </div>
                      <span className="text-muted-foreground text-xs">Current Bid</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span className="text-sm">{deal.bidders} bidders</span>
                    </div>
                  </div>

                  {/* Bid Form */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        ₹
                      </span>
                      <Input
                        type="number"
                        placeholder={`Min: ${deal.currentBid + 500}`}
                        value={bidAmounts[deal.id] || ""}
                        onChange={(e) =>
                          setBidAmounts({ ...bidAmounts, [deal.id]: e.target.value })
                        }
                        className="pl-7 h-11 bg-secondary border-0"
                      />
                    </div>
                    <Button variant="bid" className="h-11">
                      <Gavel className="h-4 w-4 mr-1" />
                      Bid
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-4">
            Don't Miss Out on Amazing Deals!
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Sign up to get notified when new auctions go live
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input
              placeholder="Enter your email"
              className="h-12 bg-card border-0"
            />
            <Button variant="cta" size="xl">
              Notify Me
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
