import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, AlertTriangle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-beiza-png.png";

const navItems = [
  { name: "Inicio", path: "/" },
  { name: "Sobre Nosotros", path: "/sobre-nosotros" },
  { name: "Servicios", path: "/servicios" },
  { name: "Aprende", path: "/aprende" },
  { name: "RSE", path: "/responsabilidad-social" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? "glass-strong shadow-lg"
        : "bg-background/80 backdrop-blur-sm border-b border-border/50"
        }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 relative">
          {/* Left Zone - Logo */}
          <div className="flex items-center z-10">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img
                  src={logo}
                  alt="Ingeniería Beiza y Beiza"
                  className="h-20 w-auto transition-transform duration-300 group-hover:scale-105"
                />
                {/* Subtle glow on hover */}
                <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </div>
            </Link>
          </div>

          {/* Center Zone - Navigation (Absolutely centered) */}
          <nav className="hidden lg:flex items-center justify-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-sm group ${location.pathname === item.path
                  ? "text-primary"
                  : "text-foreground/70 hover:text-foreground"
                  }`}
              >
                {item.name}
                {/* Animated underline */}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-primary transition-all duration-300 ${location.pathname === item.path
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                    }`}
                />
                {/* Glow effect for active */}
                {location.pathname === item.path && (
                  <span className="absolute inset-0 bg-primary/10 rounded-sm" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Zone - CTA Buttons */}
          <div className="hidden lg:flex items-center justify-end gap-3 z-10">
            {/* Emergency Button with Pulse */}
            <Link to="/emergencia" className="group">
              <Button
                variant="outline"
                size="sm"
                className="border-safety bg-safety/10 text-safety hover:bg-safety hover:text-white font-semibold gap-2 emergency-pulse"
                style={{ clipPath: "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)" }}
              >
                <AlertTriangle className="h-4 w-4" />
                <span className="hidden xl:inline">Emergencia</span>
                <Phone className="h-4 w-4 xl:hidden" />
              </Button>
            </Link>

            {/* Primary CTA */}
            <Link to="/contacto">
              <Button className="btn-electric gap-2 font-semibold">
                <Zap className="h-4 w-4" />
                Contrata Nuestros Servicios
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <nav className="py-4 border-t border-border/50">
            {navItems.map((item, index) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-4 py-3 text-sm font-medium transition-all duration-300 border-l-2 ${location.pathname === item.path
                  ? "text-primary border-primary bg-primary/10"
                  : "text-foreground/70 border-transparent hover:text-foreground hover:border-primary/50 hover:bg-muted"
                  }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.name}
              </Link>
            ))}

            {/* Mobile CTAs */}
            <div className="mt-4 px-4 space-y-3">
              <a href="tel:+56912345678" className="block">
                <Button
                  variant="outline"
                  className="w-full border-safety bg-safety/10 text-safety hover:bg-safety hover:text-white font-semibold gap-2"
                >
                  <AlertTriangle className="h-4 w-4" />
                  Emergencia 24/7
                  <Phone className="h-4 w-4" />
                </Button>
              </a>

              <Link to="/contacto" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full btn-electric gap-2 font-semibold">
                  <Zap className="h-4 w-4" />
                  Contrata Nuestros Servicios
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
