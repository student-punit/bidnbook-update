import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Hotels", path: "/hotels" },
  { name: "Packages", path: "/packages" },
  { name: "Taxi", path: "/taxi" },
  { name: "Bid", path: "/bid" },
  { name: "Flights", path: "/flights" },
  { name: "Visa", path: "/visa" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-heading transition-all duration-300 hover:scale-110 group"
          >
            <div className="relative w-10 h-10 bg-gradient-to-br from-accent to-cta rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:shadow-accent/50 transition-all duration-300">
              <Zap className="w-6 h-6 text-white font-bold" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black bg-gradient-to-r from-accent via-accent/80 to-cta bg-clip-text text-transparent">Bidn</span>
              <span className="text-sm font-bold bg-gradient-to-r from-cta to-accent bg-clip-text text-transparent">Book</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 relative group",
                  location.pathname === item.path
                    ? "text-accent bg-gradient-to-r from-accent/20 to-cta/10 shadow-sm"
                    : "text-foreground/70 hover:text-accent"
                )}
              >
                <span className="relative">
                  {item.name}
                  {location.pathname !== item.path && (
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-accent to-cta group-hover:w-full transition-all duration-300" />
                  )}
                </span>
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <Button variant="ghost" asChild className="font-semibold hover:text-accent transition-colors duration-300">
              <Link to="/login">Login</Link>
            </Button>
            <Button variant="cta" asChild className="font-semibold shadow-lg hover:shadow-xl hover:shadow-accent/50 transition-all duration-300">
              <Link to="/signup">Sign Up</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-secondary/50 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-out",
            isMobileMenuOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
          )}
        >
          <div className="bg-card rounded-xl shadow-lg p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-lg font-semibold text-sm transition-all duration-200",
                  location.pathname === item.path
                    ? "text-accent bg-gradient-to-r from-accent/20 to-cta/10 shadow-sm"
                    : "text-foreground/70 hover:text-accent hover:bg-secondary/50"
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-border space-y-2">
              <Button variant="outline" className="w-full font-semibold" asChild>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  Login
                </Link>
              </Button>
              <Button variant="cta" className="w-full font-semibold shadow-lg" asChild>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  Sign Up
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
