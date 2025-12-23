import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap, Flame, ShieldCheck, ArrowRight, Sparkles, Phone, Star, MapPin, Award } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import heroInicio from "@/assets/hero-inicio.png";
import secLogo from "@/assets/sec-logo.png";

const services = [
  "Diseño de Proyectos",
  "Certificaciones TE1/TE4",
  "Mantenimiento",
  "Auditorías",
  "Redes de Gas",
  "Regularizaciones SEC",
];

const typewriterWords = [
  "ILUMINACIÓN",
  "DISEÑO",
  "MANTENIMIENTOS",
  "PROYECTOS",
  "REGULARIZACIONES",
  "CERTIFICACIONES",
  "AUDITORÍAS",
];

export const Hero = () => {
  const [counts, setCounts] = useState({ years: 0, percent: 0, projects: 0 });
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  // Visibility animation
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Counter animation
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        years: Math.round(20 * easeOut),
        percent: Math.round(100 * easeOut),
        projects: Math.round(500 * easeOut),
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentWord = typewriterWords[currentWordIndex];
    const typeSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    const handleTyping = () => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime);
          return;
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % typewriterWords.length);
          return;
        }
      }
    };

    const timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentWordIndex]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-background texture-noise"
    >
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroInicio})` }}
      />

      {/* Light Gradient Overlay - Professional & Clean */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/60" />

      {/* Blueprint Grid Pattern */}
      <div className="absolute inset-0 bg-grid-industrial opacity-20" />

      {/* Animated Circuit/Pipeline Lines (SVG) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute w-full h-full" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
          {/* Main horizontal electric line */}
          <path
            d="M-100 300 Q 200 280, 400 320 T 800 280 T 1200 320 T 1600 280 T 2000 320"
            stroke="hsl(var(--electric-cyan))"
            strokeWidth="1.5"
            fill="none"
            opacity="0.25"
            className="animate-draw-line"
            strokeDasharray="2000"
            style={{ animationDelay: "0.3s", animationDuration: "3s" }}
          />
          {/* Secondary diagonal electric line */}
          <path
            d="M0 600 Q 300 500, 600 550 T 1200 450 T 1800 500"
            stroke="hsl(var(--electric-cyan))"
            strokeWidth="1"
            fill="none"
            opacity="0.15"
            className="animate-draw-line"
            strokeDasharray="2000"
            style={{ animationDelay: "0.8s", animationDuration: "4s" }}
          />
          {/* Vertical copper/gas line - flowing style */}
          <path
            d="M1400 -50 C 1380 200, 1420 400, 1400 600 S 1380 900, 1400 1150"
            stroke="hsl(var(--burnished-copper))"
            strokeWidth="1.5"
            fill="none"
            opacity="0.2"
            className="animate-draw-line"
            strokeDasharray="2000"
            style={{ animationDelay: "1.2s", animationDuration: "4s" }}
          />
          {/* Connection nodes */}
          <circle cx="400" cy="320" r="4" fill="hsl(var(--electric-cyan))" opacity="0.4">
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="800" cy="280" r="4" fill="hsl(var(--electric-cyan))" opacity="0.4">
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" begin="0.3s" />
          </circle>
          <circle cx="1400" cy="600" r="5" fill="hsl(var(--burnished-copper))" opacity="0.3">
            <animate attributeName="opacity" values="0.3;0.6;0.3" dur="3s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className={`max-w-5xl transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}>

          {/* === RAIL TÉCNICO (Unified badge strip) === */}
          <div className="mb-10">
            <div className="rail-tecnico">
              {/* SEC Logo */}
              <div className="flex items-center gap-3 group">
                <img
                  src={secLogo}
                  alt="Autorizado SEC"
                  className="h-10 w-auto object-contain grayscale-[30%] group-hover:grayscale-0 transition-all duration-300"
                />
                <span className="text-xs font-mono text-muted-foreground hidden sm:inline">SEC</span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 group">
                <MapPin className="h-4 w-4 text-primary opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors">
                  Región Metropolitana
                </span>
              </div>

              {/* Experience */}
              <div className="flex items-center gap-2 group">
                <Award className="h-4 w-4 text-secondary opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors">
                  20+ años
                </span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 group">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors">
                  Excelencia
                </span>
              </div>
            </div>
          </div>

          {/* Main Heading with Animated Underlines */}
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-[1.1] tracking-tight">
            Instalaciones{" "}
            <span className="text-gradient-electric title-underline inline-block">
              Eléctricas
            </span>
            {" "}y{" "}
            <span className="text-gradient-copper title-underline inline-block" style={{ animationDelay: "0.3s" }}>
              Gas
            </span>
          </h1>

          {/* Typewriter Effect */}
          <div className="h-14 md:h-16 mb-6 flex items-center">
            <span className="font-mono text-lg md:text-xl lg:text-2xl text-primary/80 tracking-widest">
              {"// "}{displayText}
              <span className="inline-block w-0.5 h-5 md:h-6 bg-primary ml-1 animate-pulse" />
            </span>
          </div>

          {/* Subheading with better hierarchy */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            Soluciones integrales para proyectos residenciales, comerciales e industriales.
            <span className="block mt-2 text-foreground/90 font-medium">
              Garantizamos calidad, seguridad y cumplimiento normativo SEC.
            </span>
          </p>

          {/* Service Tags - as callouts, not boxes */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 mb-12">
            {services.map((service, index) => (
              <div
                key={service}
                className="callout-line py-1"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateX(0)" : "translateX(-10px)",
                  transition: `all 0.5s ease ${0.4 + index * 0.08}s`
                }}
              >
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-default">
                  {service}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons Row with differentiated phone */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-16">
            {/* Primary CTA */}
            <Link to="/contacto">
              <Button
                size="lg"
                className="btn-electric text-base md:text-lg px-8 h-14 gap-2 group"
              >
                <Sparkles className="h-5 w-5 group-hover:animate-pulse" />
                Solicitar Presupuesto
                <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>
            </Link>

            {/* Secondary CTA */}
            <Link to="/servicios">
              <Button
                size="lg"
                variant="outline"
                className="border-border/50 bg-transparent hover:bg-card/50 hover:border-primary/50 text-foreground font-medium text-base md:text-lg px-8 h-14 transition-all duration-300 group"
              >
                <Zap className="h-5 w-5 mr-2 text-primary group-hover:animate-electric-flicker" />
                Ver Servicios
              </Button>
            </Link>

            {/* Phone CTA - Utility style (no box) */}
            <a href="tel:+56978617592" className="cta-utility hidden lg:flex">
              <div className="cta-utility-icon">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <span className="cta-utility-text text-lg font-semibold">+56 9 7861 7592</span>
                <span className="block text-xs text-muted-foreground">Llamar ahora</span>
              </div>
            </a>
          </div>

          {/* === STAT BAND (Asymmetric metrics) === */}
          <div className="stat-band rounded-sm overflow-hidden">
            {/* Protagonist stat */}
            <div className="stat-band-protagonist flex flex-col items-center justify-center">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/20 rounded-sm">
                  <Zap className="h-6 w-6 text-primary animate-electric-flicker" />
                </div>
              </div>
              <p className="text-4xl md:text-5xl font-bold text-foreground font-heading">
                +{counts.years}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-medium uppercase tracking-wider">
                Años de Experiencia
              </p>
            </div>

            {/* Secondary stats */}
            <div className="stat-band-item">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Flame className="h-5 w-5 text-secondary" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-foreground font-heading">
                {counts.percent}%
              </p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                Certificados SEC
              </p>
            </div>

            <div className="stat-band-item">
              <div className="flex items-center justify-center gap-2 mb-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-foreground font-heading">
                {counts.projects}+
              </p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                Proyectos Realizados
              </p>
            </div>

            <div className="stat-band-item hidden sm:flex flex-col items-center justify-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Award className="h-5 w-5 text-secondary" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-foreground font-heading">
                A+B
              </p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                Clase Instalador
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Typography Background - More subtle */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none opacity-50">
        <div className="kinetic-text">
          SEGURIDAD • NORMATIVA SEC • MANTENIMIENTO • CERTIFICACIÓN • INGENIERÍA • SEGURIDAD • NORMATIVA SEC • MANTENIMIENTO •
        </div>
      </div>
    </section>
  );
};
