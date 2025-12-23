import { Layout } from "@/components/Layout";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactCTA } from "@/components/ContactCTA";
import { ProjectGallery } from "@/components/ProjectGallery";
import { BentoGrid, BentoItem } from "@/components/BentoGrid";
import { TrustStats } from "@/components/TrustStats";
import { CustomerReviews } from "@/components/CustomerReviews";
import { TrustBadges } from "@/components/TrustBadges";
import { SectionDivider } from "@/components/SectionDivider";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/hooks/useScrollAnimation";
import {
  Zap,
  Flame,
  ShieldCheck,
  Wrench,
  FileCheck,
  Users,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Clock,
  Award
} from "lucide-react";

import trabajoTablero from "@/assets/trabajo-tablero.jpg";
import trabajoMedidor from "@/assets/trabajo-medidor.jpg";
import trabajoTecnico from "@/assets/trabajo-tecnico.jpg";

const services = [
  {
    icon: Zap,
    title: "Instalaciones Eléctricas",
    description: "Diseño, instalación y mantenimiento de sistemas eléctricos para todo tipo de proyectos.",
    items: ["Residencial y comercial", "Industrial y minería", "Subestaciones"],
    theme: "electric" as const,
  },
  {
    icon: Flame,
    title: "Proyectos de Gas",
    description: "Instalaciones de gas natural y GLP según normativa vigente.",
    items: ["Redes de gas", "Mediciones de monóxido", "Sellos verdes"],
    theme: "copper" as const,
  },
  {
    icon: FileCheck,
    title: "Certificaciones SEC",
    description: "Tramitación completa de certificados ante la Superintendencia.",
    items: ["Certificados TE1/TE4", "Ingreso de TC5/TC6", "Regularizaciones"],
    theme: "electric" as const,
  },
  {
    icon: ShieldCheck,
    title: "Auditorías Técnicas",
    description: "Evaluación completa de instalaciones existentes y detección de fallas.",
    items: ["Diagnóstico de fallas", "Informes técnicos", "Recomendaciones"],
    theme: "neutral" as const,
  },
  {
    icon: Wrench,
    title: "Mantenimiento",
    description: "Servicios de mantenimiento preventivo y correctivo para sistemas eléctricos y de gas.",
    items: ["Preventivo programado", "Correctivo urgente", "Puesta a tierra"],
    theme: "copper" as const,
  },
  {
    icon: Users,
    title: "Supervisión de Obras",
    description: "Coordinación y supervisión técnica de proyectos electromecánicos.",
    items: ["Control de calidad", "Gestión de equipos", "Cumplimiento normativo"],
    theme: "electric" as const,
  },
];

const whyUsItems = [
  { icon: Award, number: "01", title: "Experiencia", desc: "Más de 20 años en el rubro eléctrico y de gas", theme: "electric" as const },
  { icon: ShieldCheck, number: "02", title: "Garantía", desc: "Garantizamos todas nuestras instalaciones", theme: "copper" as const },
  { icon: FileCheck, number: "03", title: "Seguridad", desc: "Cumplimiento estricto de normativas SEC", theme: "electric" as const },
  { icon: Clock, number: "04", title: "Servicio", desc: "Atención personalizada y post venta ágil", theme: "copper" as const },
];

const features = [
  "Técnicos certificados por la SEC",
  "Garantía en todas nuestras instalaciones",
  "Atención personalizada y presupuestos sin compromiso",
  "Cobertura en toda la Región Metropolitana",
];

const Index = () => {
  return (
    <Layout>
      <Hero />

      {/* Trust Statistics - Asymmetric Band */}
      <TrustStats />

      {/* Section Divider - Curve */}
      <SectionDivider variant="curve" theme="electric" />

      {/* About Section - Dark Industrial with hierarchy */}
      <section className="py-24 bg-card relative overflow-hidden texture-noise">
        {/* Blueprint pattern */}
        <div className="absolute inset-0 bg-grid-industrial opacity-20" />

        {/* Accent glows */}
        <div className="absolute top-20 right-10 w-80 h-80 bg-primary/5 blur-3xl rounded-full" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-secondary/5 blur-3xl rounded-full" />

        {/* Connecting line decoration */}
        <svg className="absolute left-1/2 top-0 h-full w-px opacity-20 overflow-visible" style={{ transform: "translateX(-50%)" }}>
          <line x1="0" y1="0" x2="0" y2="100%" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="8 8" />
        </svg>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: Text content */}
            <AnimatedSection animation="slide-left" duration={0.7}>
              <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Sobre Nosotros /&gt;</span>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 leading-tight">
                Expertos en Instalaciones{" "}
                <span className="text-gradient-electric title-underline">Eléctricas</span> y{" "}
                <span className="text-gradient-copper title-underline" style={{ animationDelay: "0.2s" }}>Gas</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                En <strong className="text-foreground">Ingeniería Beiza y Beiza</strong>, somos una empresa familiar
                con más de 20 años de experiencia en el sector. Fundada por Enrique Beiza Huencho
                y Diego Beiza Silva, ofrecemos soluciones integrales para proyectos residenciales,
                comerciales e industriales.
              </p>

              {/* Features as callouts - not boxes */}
              <ul className="space-y-4 mb-10">
                {features.map((item, index) => (
                  <AnimatedSection key={index} animation="fade-up" delay={0.1 * index} duration={0.4}>
                    <li className={`callout-line py-2 ${index % 2 === 0 ? '' : 'callout-line-copper'}`}>
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">{item}</span>
                    </li>
                  </AnimatedSection>
                ))}
              </ul>

              <Link to="/sobre-nosotros">
                <Button className="btn-electric gap-2 group">
                  <Sparkles className="h-4 w-4" />
                  Conocer Más
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </AnimatedSection>

            {/* Right: Bento Grid with hierarchy */}
            <div className="grid grid-cols-2 gap-4 lg:gap-5">
              {/* Featured/Protagonist item - Electricity */}
              <AnimatedSection animation="scale" delay={0.1} className="col-span-2">
                <BentoItem theme="electric" technical className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="p-3 bg-primary/20 rounded-sm">
                      <Zap className="h-10 w-10 text-primary animate-pulse-soft" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold text-xl mb-2 text-foreground">Electricidad</h3>
                      <p className="text-sm text-muted-foreground mb-3">Media y alta tensión, subestaciones, iluminación industrial</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-0.5 text-xs font-mono bg-primary/10 text-primary rounded-sm">TE1</span>
                        <span className="px-2 py-0.5 text-xs font-mono bg-primary/10 text-primary rounded-sm">TE4</span>
                        <span className="px-2 py-0.5 text-xs font-mono bg-primary/10 text-primary rounded-sm">SEC</span>
                      </div>
                    </div>
                  </div>
                </BentoItem>
              </AnimatedSection>

              {/* Gas - Offset style */}
              <AnimatedSection animation="scale" delay={0.2} className="mt-4">
                <BentoItem theme="copper" className="p-6 h-full">
                  <Flame className="h-8 w-8 text-secondary mb-3 animate-pulse-soft" />
                  <h3 className="font-heading font-bold text-lg mb-2 text-foreground">Gas</h3>
                  <p className="text-sm text-muted-foreground">GLP y gas natural, sellos verdes</p>
                </BentoItem>
              </AnimatedSection>

              {/* Certifications - Technical style */}
              <AnimatedSection animation="scale" delay={0.25}>
                <BentoItem theme="neutral" technical className="p-6 h-full">
                  <ShieldCheck className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-heading font-bold text-lg mb-2 text-foreground">Certificaciones</h3>
                  <p className="text-sm text-muted-foreground">TE1, TE4, TC5/TC6</p>
                </BentoItem>
              </AnimatedSection>

              {/* Maintenance - Compact */}
              <AnimatedSection animation="scale" delay={0.3} className="col-span-2">
                <div className="ficha-blueprint ficha-blueprint-copper">
                  <div className="flex items-center gap-4">
                    <Wrench className="h-6 w-6 text-secondary" />
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">Mantenimiento</h3>
                      <p className="text-sm text-muted-foreground">Preventivo y correctivo para sistemas eléctricos y de gas</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider - Diagonal */}
      <SectionDivider variant="diagonal" theme="copper" flip />

      {/* Services Section - Varied layouts */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Background decorative text */}
        <div className="absolute top-10 left-0 w-full overflow-hidden pointer-events-none select-none">
          <span className="kinetic-text">
            SERVICIOS • ELECTRICIDAD • GAS • CERTIFICACIONES • SERVICIOS • ELECTRICIDAD • GAS • CERTIFICACIONES •
          </span>
        </div>

        {/* Blueprint pattern */}
        <div className="absolute inset-0 bg-grid-industrial opacity-10" />

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Nuestros Servicios /&gt;</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
              Soluciones <span className="text-gradient-dual">Integrales</span> y Profesionales
            </h2>
            <p className="text-muted-foreground text-lg">
              Ofrecemos una amplia gama de servicios especializados para satisfacer todas sus necesidades en instalaciones eléctricas, de gas y certificaciones.
            </p>
          </AnimatedSection>

          {/* Mixed layout grid - NOT uniform cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Protagonist Card - Electrical */}
            <AnimatedSection animation="fade-up" delay={0} className="lg:col-span-2 lg:row-span-2">
              <ServiceCard
                icon={services[0].icon}
                title={services[0].title}
                description={services[0].description}
                items={services[0].items}
                theme={services[0].theme}
                variant="protagonist"
                className="h-full"
              />
            </AnimatedSection>

            {/* Gas - Technical variant */}
            <AnimatedSection animation="fade-up" delay={0.1}>
              <ServiceCard
                icon={services[1].icon}
                title={services[1].title}
                description={services[1].description}
                items={services[1].items}
                theme={services[1].theme}
                variant="technical"
                className="h-full"
              />
            </AnimatedSection>

            {/* Certifications - Default */}
            <AnimatedSection animation="fade-up" delay={0.15}>
              <ServiceCard
                icon={services[2].icon}
                title={services[2].title}
                description={services[2].description}
                items={services[2].items}
                theme={services[2].theme}
                className="h-full"
              />
            </AnimatedSection>

            {/* Audits - Compact in ficha style */}
            <AnimatedSection animation="fade-up" delay={0.2}>
              <ServiceCard
                icon={services[3].icon}
                title={services[3].title}
                description={services[3].description}
                items={services[3].items}
                theme={services[3].theme}
                variant="technical"
                className="h-full"
              />
            </AnimatedSection>

            {/* Maintenance - Default */}
            <AnimatedSection animation="fade-up" delay={0.25}>
              <ServiceCard
                icon={services[4].icon}
                title={services[4].title}
                description={services[4].description}
                items={services[4].items}
                theme={services[4].theme}
                className="h-full"
              />
            </AnimatedSection>

            {/* Supervision - Technical */}
            <AnimatedSection animation="fade-up" delay={0.3}>
              <ServiceCard
                icon={services[5].icon}
                title={services[5].title}
                description={services[5].description}
                items={services[5].items}
                theme={services[5].theme}
                variant="technical"
                className="h-full"
              />
            </AnimatedSection>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link to="/servicios">
              <Button variant="outline" size="lg" className="border-border hover:border-primary gap-2 group">
                Ver Todos los Servicios
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section Divider - Blueprint */}
      <SectionDivider variant="blueprint" theme="electric" />

      {/* Image Gallery Section */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-up" className="mb-12">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Portafolio /&gt;</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
              Proyectos Destacados
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Large Image - Technical style */}
            <AnimatedSection animation="scale" delay={0.1} className="md:col-span-2 md:row-span-2">
              <div
                className="group relative overflow-hidden h-full"
                style={{ clipPath: "polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 0 100%)" }}
              >
                <img
                  src={trabajoTablero}
                  alt="Instalaciones Eléctricas"
                  className="w-full h-full object-cover min-h-[400px] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-primary font-mono text-xs">01</span>
                  <h3 className="font-heading text-xl font-bold text-foreground">Tablero Industrial</h3>
                </div>
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-[56px] h-[56px] bg-gradient-to-bl from-primary/40 to-transparent" />
              </div>
            </AnimatedSection>

            {/* Smaller Images */}
            <AnimatedSection animation="scale" delay={0.2} className="group relative overflow-hidden rounded-sm">
              <img
                src={trabajoMedidor}
                alt="Medidores"
                className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-secondary font-mono text-xs">02</span>
                <h3 className="font-heading text-lg font-bold text-foreground">Medidores</h3>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale" delay={0.3} className="group relative overflow-hidden rounded-sm">
              <img
                src={trabajoTecnico}
                alt="Trabajo Técnico"
                className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-primary font-mono text-xs">03</span>
                <h3 className="font-heading text-lg font-bold text-foreground">Equipo en Campo</h3>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Section Divider - Wave (for gas/fluid feel) */}
      <SectionDivider variant="wave" theme="copper" />

      {/* Why Us Section - Industrial Style with varied containers */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Circuit pattern */}
        <div className="absolute inset-0 bg-circuit-pattern opacity-10" />

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-up" className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;¿Por Qué Elegirnos? /&gt;</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
              Lo Hacemos Bien a la <span className="text-gradient-electric">Primera</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Nuestra filosofía de trabajo garantiza calidad, seguridad y cumplimiento normativo en cada proyecto.
            </p>
          </AnimatedSection>

          {/* Mixed layout - NOT 4 identical cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUsItems.map((item, index) => (
              <AnimatedSection key={item.number} animation="scale" delay={index * 0.1}>
                {/* Alternate between technical and ficha styles */}
                {index === 0 ? (
                  // First item - Protagonist style
                  <div className="card-technical p-8 text-center h-full group">
                    <item.icon className="h-10 w-10 mx-auto mb-4 text-primary" />
                    <span className="font-mono text-5xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                      {item.number}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-foreground mt-2 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                ) : index === 3 ? (
                  // Last item - Ficha style
                  <div className="ficha-blueprint ficha-blueprint-copper h-full flex flex-col justify-center" data-code={item.number}>
                    <item.icon className="h-8 w-8 mb-4 text-secondary" />
                    <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                ) : (
                  // Middle items - Default BentoItem
                  <BentoItem theme={item.theme} className="p-8 text-center h-full">
                    <item.icon className={`h-8 w-8 mx-auto mb-4 ${item.theme === "electric" ? "text-primary" : "text-secondary"}`} />
                    <span className={`font-mono text-4xl font-bold ${item.theme === "electric" ? "text-primary/20" : "text-secondary/20"}`}>
                      {item.number}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-foreground mt-2 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </BentoItem>
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <ProjectGallery />

      {/* Section Divider */}
      <SectionDivider variant="diagonal" theme="electric" />

      {/* Customer Reviews */}
      <CustomerReviews />

      {/* Trust Badges Strip */}
      <TrustBadges />

      <ContactCTA />
    </Layout>
  );
};

export default Index;
