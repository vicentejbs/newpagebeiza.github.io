import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Linkedin, Zap, Flame, ArrowUpRight } from "lucide-react";
import logo from "@/assets/logo-beiza.jpg";
import secLogo from "@/assets/sec-logo.png";

const navLinks = [
  { name: "Inicio", path: "/" },
  { name: "Sobre Nosotros", path: "/sobre-nosotros" },
  { name: "Servicios", path: "/servicios" },
  { name: "Aprende", path: "/aprende" },
  { name: "RSE", path: "/responsabilidad-social" },
  { name: "Contacto", path: "/contacto" },
];

const services = [
  { name: "Instalaciones Eléctricas", icon: Zap },
  { name: "Proyectos de Gas", icon: Flame },
  { name: "Certificaciones SEC", icon: null },
  { name: "Mantenimiento Preventivo", icon: null },
  { name: "Auditorías Técnicas", icon: null },
];

export const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t border-border relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-industrial opacity-20" />

      {/* Accent Glows */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

          {/* Logo & Description */}
          <div className="lg:col-span-1 space-y-6">
            <Link to="/" className="inline-block group">
              <img
                src={logo}
                alt="Ingeniería Beiza y Beiza"
                className="h-16 w-auto bg-card rounded-sm p-2 border border-border group-hover:border-primary/50 transition-colors"
              />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Soluciones integrales en instalaciones eléctricas y de gas. Más de 20 años de experiencia en la Región Metropolitana.
            </p>

            {/* SEC Badge */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-3 bg-card border border-border rounded-sm p-3 group hover:border-primary/50 transition-colors">
                <img src={secLogo} alt="Autorizado SEC" className="h-12 w-auto" />
                <div className="text-xs">
                  <p className="text-muted-foreground">Autorizado por</p>
                  <p className="text-foreground font-semibold">SEC Chile</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-lg text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              Servicios
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                  {service.icon && (
                    <service.icon className={`h-3 w-3 ${index === 0 ? "text-primary" : "text-secondary"}`} />
                  )}
                  {!service.icon && <span className="w-1.5 h-1.5 bg-border rounded-full" />}
                  {service.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info - Large Typography */}
          <div>
            <h4 className="font-heading font-bold text-lg text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Contacto
            </h4>

            <div className="space-y-4">
              {/* Phone - Large */}
              <a
                href="tel:+56978617592"
                className="block group"
              >
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-8 h-8 bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Teléfono</span>
                </div>
                <p className="font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors pl-11">
                  +56 9 7861 7592
                </p>
              </a>

              {/* Email */}
              <a
                href="mailto:diegobeizas@beizaybeiza.cl"
                className="block group"
              >
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-8 h-8 bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <Mail className="h-4 w-4 text-secondary" />
                  </div>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Email</span>
                </div>
                <p className="font-mono text-sm font-medium text-foreground group-hover:text-secondary transition-colors pl-11 break-all">
                  diegobeizas@beizaybeiza.cl
                </p>
              </a>

              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-muted flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Ubicación</span>
                  <p className="text-sm text-foreground">Región Metropolitana, Chile</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-8">
              <a
                href="https://www.instagram.com/ingenieriabeiza"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-card border border-border flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all group"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/diego-beiza-008b27183"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-card border border-border flex items-center justify-center hover:border-secondary hover:bg-secondary/10 transition-all group"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-muted-foreground group-hover:text-secondary transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border relative z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 <span className="text-foreground font-medium">Ingeniería Beiza y Beiza</span>. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Zap className="h-3 w-3 text-primary" />
                Electricidad
              </span>
              <span className="w-1 h-1 bg-border rounded-full" />
              <span className="flex items-center gap-1">
                <Flame className="h-3 w-3 text-secondary" />
                Gas
              </span>
              <span className="w-1 h-1 bg-border rounded-full" />
              <span>Región Metropolitana, Chile</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
