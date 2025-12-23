import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, ArrowRight, Zap } from "lucide-react";
import { AnimatedSection } from "@/hooks/useScrollAnimation";

export const ContactCTA = () => {
  return (
    <section className="py-20 relative overflow-hidden texture-noise bg-background">
      {/* Industrial background with gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, hsl(var(--background)) 0%, hsl(222, 47%, 8%) 100%)'
        }}
      />

      {/* Blueprint grid */}
      <div className="absolute inset-0 bg-grid-industrial opacity-20" />

      {/* Animated orbs */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-64 h-64 bg-primary blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-secondary blur-3xl animate-pulse-soft" style={{ animationDelay: "1s" }} />
      </div>

      {/* SVG Circuit lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1920 300" preserveAspectRatio="xMidYMid slice">
        <path
          d="M0 150 L400 150 L450 100 L600 100 L650 150 L1000 150"
          stroke="hsl(var(--primary))"
          strokeWidth="1"
          fill="none"
          opacity="0.2"
          className="animate-draw-line"
          strokeDasharray="2000"
        />
        <path
          d="M920 150 L1200 150 L1250 200 L1400 200 L1450 150 L1920 150"
          stroke="hsl(var(--secondary))"
          strokeWidth="1"
          fill="none"
          opacity="0.2"
          className="animate-draw-line"
          strokeDasharray="2000"
          style={{ animationDelay: "0.5s" }}
        />
        <circle cx="450" cy="100" r="4" fill="hsl(var(--primary))" opacity="0.3" />
        <circle cx="1250" cy="200" r="4" fill="hsl(var(--secondary))" opacity="0.3" />
      </svg>

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection animation="scale" className="max-w-4xl mx-auto">
          {/* Content card with technical styling */}
          <div
            className="text-center p-10 md:p-14 bg-card/50 backdrop-blur-sm border border-border/30 relative"
            style={{ clipPath: "polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px)" }}
          >
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-[34px] h-[34px] bg-gradient-to-br from-primary/30 to-transparent" />
            <div className="absolute bottom-0 right-0 w-[34px] h-[34px] bg-gradient-to-tl from-secondary/30 to-transparent" />

            <span className="text-primary font-mono text-sm uppercase tracking-widest">
              &lt;Próximo Paso /&gt;
            </span>

            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
              ¿Listo para tu <span className="text-gradient-dual title-underline">Próximo Proyecto</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Contáctanos hoy y obtén una cotización personalizada sin compromiso.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* WhatsApp */}
              <a
                href="https://wa.me/56978617592?text=Hola,%20me%20interesa%20solicitar%20información%20sobre%20sus%20servicios"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-primary-foreground font-semibold text-lg px-8 h-14 w-full sm:w-auto transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]"
                  style={{ clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)" }}
                >
                  <MessageCircle className="mr-2 h-5 w-5 group-hover:animate-pulse" />
                  WhatsApp
                </Button>
              </a>

              {/* Phone - Utility style */}
              <a href="tel:+56978617592" className="cta-utility hidden sm:flex">
                <div className="cta-utility-icon">
                  <Phone className="h-5 w-5" />
                </div>
                <span className="cta-utility-text">+56 9 7861 7592</span>
              </a>

              {/* Contact form */}
              <Link to="/contacto" className="group">
                <Button
                  size="lg"
                  className="btn-electric font-semibold text-lg px-8 h-14 w-full sm:w-auto gap-2"
                >
                  <Zap className="h-5 w-5" />
                  Solicitar Presupuesto
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
};
