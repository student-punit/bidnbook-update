import { Shield, Award, Gavel, CreditCard } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "We guarantee the lowest prices. Find it cheaper elsewhere? We'll match it.",
  },
  {
    icon: Shield,
    title: "Trusted Travel Partners",
    description: "All our partners are verified and trusted to ensure quality service.",
  },
  {
    icon: Gavel,
    title: "Easy Bidding System",
    description: "Our unique bidding system lets you name your price and save more.",
  },

  
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Your transactions are protected with industry-standard encryption.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
              Travel with Confidence, Book with Trust
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              BidnBook is more than just a booking platform. We're your trusted travel companion, committed to making every journey memorable and affordable.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <div
                  key={reason.title}
                  className="flex gap-4 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <reason.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">
                      {reason.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Stats Card */}
          <div className="relative animate-scale-in delay-200">
            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 rounded-2xl bg-secondary">
                  <div className="font-heading text-4xl md:text-5xl font-bold text-accent mb-2">
                    500+
                  </div>
                  <p className="text-muted-foreground text-sm">Partner Hotels</p>
                </div>
                <div className="text-center p-6 rounded-2xl bg-secondary">
                  <div className="font-heading text-4xl md:text-5xl font-bold text-cta mb-2">
                    50K+
                  </div>
                  <p className="text-muted-foreground text-sm">Happy Customers</p>
                </div>
                <div className="text-center p-6 rounded-2xl bg-secondary">
                  <div className="font-heading text-4xl md:text-5xl font-bold text-success mb-2">
                    200+
                  </div>
                  <p className="text-muted-foreground text-sm">Tour Packages</p>
                </div>
                <div className="text-center p-6 rounded-2xl bg-secondary">
                  <div className="font-heading text-4xl md:text-5xl font-bold text-warning mb-2">
                    100+
                  </div>
                  <p className="text-muted-foreground text-sm">Destinations</p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-cta/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
