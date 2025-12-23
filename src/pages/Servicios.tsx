import { Layout } from "@/components/Layout";
import { ContactCTA } from "@/components/ContactCTA";
import { SectionDivider } from "@/components/SectionDivider";
import { ServiceCard } from "@/components/ServiceCard";
import { BentoItem } from "@/components/BentoGrid";
import { AnimatedSection } from "@/hooks/useScrollAnimation";
import {
  Zap,
  Flame,
  ShieldCheck,
  Wrench,
  FileCheck,
  Users,
  Lightbulb,
  Settings,
  Battery,
  Sun
} from "lucide-react";
import heroServicios from "@/assets/hero-servicios.png";

const electricServices = [
  {
    icon: Zap,
    title: "Instalaciones Eléctricas",
    description: "Diseño e instalación de sistemas eléctricos completos para proyectos residenciales, comerciales e industriales.",
    items: ["Tableros eléctricos", "Canalizaciones", "Iluminación", "Enchufes y circuitos"],
    theme: "electric" as const,
  },
  {
    icon: Settings,
    title: "Media y Alta Tensión",
    description: "Supervisión y ejecución de proyectos en sistemas de media y alta tensión.",
    items: ["Subestaciones", "Líneas de transmisión", "Sistemas SCADA", "Control y comando"],
    theme: "electric" as const,
  },
  {
    icon: ShieldCheck,
    title: "Puesta a Tierra",
    description: "Instalación y medición de sistemas de puesta a tierra según normativa.",
    items: ["Diseño de mallas", "Mediciones", "Certificaciones", "Mantención"],
    theme: "electric" as const,
  },
  {
    icon: Sun,
    title: "Energía Solar",
    description: "Instalación de sistemas fotovoltaicos para autoconsumo y reducción de costos energéticos.",
    items: ["Paneles solares", "Inversores", "Baterías", "Net billing"],
    theme: "electric" as const,
  },
];

const gasServices = [
  {
    icon: Flame,
    title: "Proyectos de Gas",
    description: "Diseño y ejecución de redes de gas natural y GLP según Decreto 66/2007.",
    items: ["Gas natural", "GLP", "Soldadura plata", "Pruebas de hermeticidad"],
    theme: "copper" as const,
  },
  {
    icon: Battery,
    title: "Mediciones de Monóxido",
    description: "Mediciones de monóxido corregido en ductos secundarios para garantizar seguridad.",
    items: ["Ductos secundarios", "Informes técnicos", "Correcciones", "Certificaciones"],
    theme: "copper" as const,
  },
  {
    icon: Lightbulb,
    title: "Sellos Verdes",
    description: "Tramitación de sellos verdes en edificios y casas ante la SEC.",
    items: ["Edificios", "Casas", "Certificación SEC", "Documentación"],
    theme: "copper" as const,
  },
];

const certificationServices = [
  {
    icon: FileCheck,
    title: "Certificados TE1/TE4",
    description: "Tramitación completa de certificados de instalación eléctrica ante la SEC.",
    items: ["TE1 domiciliario", "TE4 industrial", "Regularizaciones", "Ampliaciones"],
    theme: "electric" as const,
  },
  {
    icon: Users,
    title: "Ingreso TC5/TC6",
    description: "Tramitación de certificados TC5 y TC6 ante la Superintendencia de Electricidad y Combustibles.",
    items: ["Instalaciones de gas", "Documentación SEC", "Seguimiento", "Aprobación"],
    theme: "copper" as const,
  },
  {
    icon: Wrench,
    title: "Auditorías y Diagnóstico",
    description: "Evaluación técnica de instalaciones existentes y detección de fallas.",
    items: ["Detección de fallas", "Informes técnicos", "Recomendaciones", "Planes de mejora"],
    theme: "neutral" as const,
  },
];

const Servicios = () => {
  return (
    <Layout>
      {/* Hero - Premium Industrial */}
      <section className="py-20 relative overflow-hidden texture-noise">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroServicios})` }}
        />
        {/* Dark Industrial Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/75 to-background/60" />

        {/* Blueprint Grid */}
        <div className="absolute inset-0 bg-grid-industrial opacity-20" />

        {/* Animated SVG Lines - Electric theme */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1920 600" preserveAspectRatio="xMidYMid slice">
          <path
            d="M0 200 L300 200 L350 150 L600 150 L650 200 L1000 200"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
            className="animate-draw-line"
            strokeDasharray="2000"
          />
          <circle cx="350" cy="150" r="4" fill="hsl(var(--primary))" opacity="0.5" />
          <circle cx="650" cy="200" r="4" fill="hsl(var(--primary))" opacity="0.5" />
        </svg>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <span className="text-primary font-mono text-sm uppercase tracking-widest">
              &lt;Servicios /&gt;
            </span>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 leading-tight">
              Soluciones <span className="text-gradient-electric title-underline">Integrales</span> en Electricidad y Gas
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Ofrecemos una amplia gama de servicios técnicos especializados,
              desde instalaciones residenciales hasta proyectos industriales complejos.
              <span className="block mt-2 text-foreground font-medium">Todos certificados y según normativa SEC vigente.</span>
            </p>
          </div>
        </div>
      </section>

      <SectionDivider variant="curve" theme="electric" />

      {/* Electric Services - Bento Layout */}
      <section className="py-24 bg-card relative overflow-hidden">
        {/* Blueprint pattern */}
        <div className="absolute inset-0 bg-grid-industrial opacity-10" />

        {/* Kinetic text */}
        <div className="absolute top-8 left-0 w-full overflow-hidden pointer-events-none select-none opacity-20">
          <span className="kinetic-text text-primary/20">
            ELECTRICIDAD • SEC • ALTA TENSIÓN • INSTALACIONES • ELECTRICIDAD • SEC • ALTA TENSIÓN •
          </span>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="slide-left" className="mb-12">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 bg-primary/20 flex items-center justify-center"
                style={{ clipPath: "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)" }}
              >
                <Zap className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                  Servicios <span className="text-gradient-electric">Eléctricos</span>
                </h2>
                <p className="text-muted-foreground text-sm">Instalaciones certificadas SEC para todo tipo de proyectos</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Mixed layout grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Protagonist - First service larger */}
            <AnimatedSection animation="fade-up" delay={0} className="md:col-span-2 lg:row-span-2">
              <ServiceCard
                icon={electricServices[0].icon}
                title={electricServices[0].title}
                description={electricServices[0].description}
                items={electricServices[0].items}
                theme={electricServices[0].theme}
                variant="protagonist"
                className="h-full"
              />
            </AnimatedSection>

            {/* Other services */}
            {electricServices.slice(1).map((service, index) => (
              <AnimatedSection key={service.title} animation="fade-up" delay={(index + 1) * 0.1}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  items={service.items}
                  theme={service.theme}
                  variant={index === 0 ? "technical" : "default"}
                  className="h-full"
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" theme="copper" />

      {/* Gas Services - Fluid Layout */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Circuit pattern for gas - more organic */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 1920 800" preserveAspectRatio="xMidYMid slice">
            <path
              d="M0 400 C200 350, 400 450, 600 400 S 1000 350, 1200 400 S 1600 450, 1920 400"
              stroke="hsl(var(--secondary))"
              strokeWidth="2"
              fill="none"
              opacity="0.5"
            />
          </svg>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="slide-right" className="mb-12">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 bg-secondary/20 flex items-center justify-center rounded-sm"
              >
                <Flame className="h-7 w-7 text-secondary" />
              </div>
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                  Servicios de <span className="text-gradient-copper">Gas</span>
                </h2>
                <p className="text-muted-foreground text-sm">Proyectos de gas natural y GLP según normativa vigente</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Horizontal band layout for gas - more fluid */}
          <div className="grid md:grid-cols-3 gap-6">
            {gasServices.map((service, index) => (
              <AnimatedSection key={service.title} animation="scale" delay={index * 0.15}>
                {index === 0 ? (
                  // First as ficha style
                  <div className="ficha-blueprint ficha-blueprint-copper h-full p-6" data-code="GAS">
                    <service.icon className="h-8 w-8 text-secondary mb-4" />
                    <h3 className="font-heading text-xl font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <BentoItem theme="copper" className="p-6 h-full">
                    <div className="w-12 h-12 bg-secondary/20 flex items-center justify-center mb-4 rounded-sm">
                      <service.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>
                    <ul className="space-y-2">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </BentoItem>
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="blueprint" theme="electric" />

      {/* Certification Services - Technical Grid */}
      <section className="py-24 bg-card relative overflow-hidden texture-noise">
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="slide-left" className="mb-12">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 bg-primary/20 flex items-center justify-center"
                style={{ clipPath: "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)" }}
              >
                <FileCheck className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                  Certificaciones y <span className="text-gradient-dual">Auditorías</span>
                </h2>
                <p className="text-muted-foreground text-sm">Tramitación de certificados SEC y auditorías técnicas profesionales</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Technical cards with codes */}
          <div className="grid md:grid-cols-3 gap-6">
            {certificationServices.map((service, index) => (
              <AnimatedSection key={service.title} animation="fade-up" delay={index * 0.1}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  items={service.items}
                  theme={service.theme}
                  variant="technical"
                  className="h-full"
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="diagonal" theme="copper" flip />

      {/* CTA Band */}
      <section className="py-16 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Cotización /&gt;</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
              ¿Necesitas un <span className="text-gradient-electric">Presupuesto</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Contáctanos para una evaluación gratuita de tu proyecto. Respondemos en menos de 24 horas.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/contacto"
                className="btn-electric px-8 py-3 inline-flex items-center gap-2 font-semibold"
              >
                <Zap className="h-5 w-5" />
                Solicitar Presupuesto
              </a>
              <a
                href="tel:+56978617592"
                className="cta-utility inline-flex"
              >
                <div className="cta-utility-icon">
                  <Flame className="h-5 w-5" />
                </div>
                <span className="cta-utility-text">+56 9 7861 7592</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <ContactCTA />
    </Layout>
  );
};

export default Servicios;
