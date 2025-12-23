import { Layout } from "@/components/Layout";
import { ContactCTA } from "@/components/ContactCTA";
import { SectionDivider } from "@/components/SectionDivider";
import { BentoItem } from "@/components/BentoGrid";
import { Users, Target, Award, Linkedin, Mail, Calendar, Zap, Flame } from "lucide-react";
import { AnimatedSection } from "@/hooks/useScrollAnimation";
import fotoDiego from "@/assets/foto-diego.jpg";
import fotoEnrique from "@/assets/foto-enrique.jpg";
import fotoVicente from "@/assets/foto-vicente-new.jpg";
import heroNosotros from "@/assets/hero-nosotros-new.png";
import secLogo from "@/assets/sec-logo.png";

const team = [
  {
    name: "Enrique Beiza Huencho",
    role: "Autorizado SEC Gas Clase 2 | Electricidad Clase D",
    description: "Técnico Superior en Gas con más de 20 años de experiencia. Autorizado SEC Gas Clase 2 y Electricidad Clase D. Especialista en proyectos de media y baja presión en gas natural y GLP. Experto en mediciones de monóxido, tramitación de sellos verdes y certificaciones TC5/TC6 ante la SEC. Docente capacitador en INACAP y Profesor de Normativa SEC.",
    email: "ebeizah@beizaybeiza.cl",
    linkedin: "https://linkedin.com/in/enrique-beiza-17b1786a",
    image: fotoEnrique,
    theme: "copper" as const,
    code: "SEC-G2",
  },
  {
    name: "Diego Beiza Silva",
    role: "Ingeniero Eléctrico | Eléctrico SEC A",
    description: "Profesional técnico-práctico especializado en supervisión y mantenimiento de sistemas eléctricos de media y alta tensión. Experiencia en sectores minero, energético y construcción. Coordinación operativa en tiempo real mediante SCADA, gestión de proyectos electromecánicos.",
    email: "diegobeizas@beizaybeiza.cl",
    linkedin: "https://linkedin.com/in/diego-beiza-008b27183",
    image: fotoDiego,
    theme: "electric" as const,
    code: "SEC-A",
  },
  {
    name: "Vicente Beiza Silva",
    role: "Soporte Técnico y Marketing Digital",
    description: "Estudiante de Ingeniería Civil Telemática en UTFSM. Apoyo en operaciones técnicas y desarrollo digital de la empresa. Experiencia en Python, JavaScript, SQL y sistemas de comunicación. Responsable de la presencia digital y marketing.",
    email: "vicentebeizas@beizaybeiza.cl",
    linkedin: "https://linkedin.com/in/vicentebeizas",
    image: fotoVicente,
    theme: "neutral" as const,
    code: "DEV",
  },
];

const values = [
  {
    icon: Target,
    title: "Nuestra Misión",
    description: "Brindar soluciones integrales en instalaciones eléctricas y de gas, garantizando seguridad, calidad y cumplimiento normativo en cada proyecto.",
    theme: "electric" as const,
    code: "01",
  },
  {
    icon: Users,
    title: "Nuestra Visión",
    description: "Ser reconocidos como líderes en servicios eléctricos y de gas en Chile, destacando por nuestra excelencia técnica y atención personalizada.",
    theme: "copper" as const,
    code: "02",
  },
  {
    icon: Award,
    title: "Nuestros Valores",
    description: "Responsabilidad, honestidad, compromiso con la calidad y seguridad. Trabajamos con la filosofía de \"hacerlo bien a la primera\".",
    theme: "electric" as const,
    code: "03",
  },
];

const trajectory = [
  {
    year: "2010",
    title: "Inicio y Compromiso",
    desc: "Enrique Beiza inicia su camino como TÉCNICO NIVEL SUPERIOR EN INSTALACIONES DE GAS, marcando el comienzo de un compromiso familiar.",
    theme: "copper" as const,
  },
  {
    year: "2019",
    title: "Consolidación Profesional",
    desc: "Diego Beiza se titula y comienza a ejercer su carrera. La empresa se consolida uniendo experiencia técnica e ingeniería moderna.",
    theme: "electric" as const,
  },
  {
    year: "HOY",
    title: "Crecimiento Continuo",
    desc: "Un camino lleno de proyectos realizados con la mejor determinación. Seguimos creciendo para entregar el mejor servicio.",
    theme: "electric" as const,
  }
];

const SobreNosotros = () => {
  return (
    <Layout>
      {/* Hero - Premium Industrial */}
      <section className="py-20 relative overflow-hidden texture-noise">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-top bg-no-repeat"
          style={{ backgroundImage: `url(${heroNosotros})` }}
        />
        {/* Dark Industrial Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/75 to-background/60" />

        {/* Blueprint Grid */}
        <div className="absolute inset-0 bg-grid-industrial opacity-20" />

        {/* Animated SVG Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1920 600" preserveAspectRatio="xMidYMid slice">
          <path
            d="M0 300 Q400 250, 800 300 T 1600 250 T 2400 300"
            stroke="hsl(var(--secondary))"
            strokeWidth="1"
            fill="none"
            opacity="0.2"
            className="animate-draw-line"
            strokeDasharray="2000"
          />
          <circle cx="800" cy="300" r="4" fill="hsl(var(--secondary))" opacity="0.3" />
        </svg>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            {/* Technical label */}
            <span className="text-secondary font-mono text-sm uppercase tracking-widest">
              &lt;Sobre Nosotros /&gt;
            </span>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 leading-tight">
              Una Empresa <span className="text-gradient-copper title-underline">Familiar</span> con Valores Sólidos
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              <strong className="text-foreground">Ingeniería Beiza y Beiza</strong> nace de la unión de experiencia,
              conocimiento técnico y compromiso familiar. Más de 20 años sirviendo a la Región Metropolitana.
            </p>

            {/* Quick stats as callouts */}
            <div className="flex flex-wrap gap-6 mt-10">
              <div className="callout-line-copper py-2">
                <span className="text-foreground font-semibold">20+ años</span>
                <span className="text-muted-foreground text-sm ml-2">de experiencia</span>
              </div>
              <div className="callout-line py-2">
                <span className="text-foreground font-semibold">SEC Clase A</span>
                <span className="text-muted-foreground text-sm ml-2">certificación</span>
              </div>
              <div className="callout-line-copper py-2">
                <span className="text-foreground font-semibold">Familia</span>
                <span className="text-muted-foreground text-sm ml-2">empresa familiar</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="curve" theme="copper" />

      {/* Historia Section - Split layout */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-industrial opacity-10" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-left" duration={0.7}>
              <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Historia /&gt;</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                Visión y Pasión por la <span className="text-gradient-electric">Excelencia</span>
              </h2>

              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p className="callout-line py-3">
                  Ingeniería Beiza y Beiza nace de la visión de dos ingenieros apasionados por entregar
                  soluciones técnicas de alta calidad en el ámbito eléctrico y de gas.
                </p>
                <p className="callout-line-copper py-3">
                  Desde nuestros inicios, hemos trabajado incansablemente para convertirnos en un
                  referente de confianza y profesionalismo en la Región Metropolitana.
                </p>
                <p className="callout-line py-3">
                  Nuestro compromiso con la seguridad, el cumplimiento normativo y la satisfacción
                  del cliente nos ha permitido crecer y consolidarnos como líderes en el sector.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale" delay={0.2}>
              <div
                className="relative h-[400px] group"
                style={{ clipPath: "polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 0 100%)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div
                      className="w-20 h-20 bg-secondary/20 flex items-center justify-center mx-auto mb-6"
                      style={{ clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)" }}
                    >
                      <Calendar className="h-10 w-10 text-secondary" />
                    </div>
                    <span className="font-heading font-bold text-6xl text-gradient-copper">20+</span>
                    <p className="text-muted-foreground font-medium mt-2 mb-8">Años de Trayectoria</p>
                    <img
                      src={secLogo}
                      alt="Autorizado SEC"
                      className="h-16 w-auto mx-auto bg-card/80 p-2 backdrop-blur-sm border border-border/30"
                    />
                  </div>
                </div>
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-[56px] h-[56px] bg-gradient-to-bl from-secondary/40 to-transparent" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <SectionDivider variant="diagonal" theme="electric" flip />

      {/* Trayectoria Timeline - Premium Style */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Circuit pattern */}
        <div className="absolute inset-0 bg-circuit-pattern opacity-5" />

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-up" className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Trayectoria /&gt;</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
              Una Historia de <span className="text-gradient-dual">Esfuerzo</span> y Crecimiento
            </h2>
          </AnimatedSection>

          {/* Timeline with technical styling */}
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line with gradient */}
            <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary md:-translate-x-1/2" />

            <div className="space-y-16">
              {trajectory.map((milestone, index) => (
                <AnimatedSection
                  key={milestone.year}
                  animation="fade-up"
                  delay={index * 0.2}
                  className={`relative flex items-center md:justify-between gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Content - with technical card style */}
                  <div className={`flex-1 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div
                      className={`p-6 bg-card border transition-all duration-300 hover:-translate-y-1 group ${milestone.theme === "electric"
                        ? "border-primary/30 hover:border-primary/60"
                        : "border-secondary/30 hover:border-secondary/60"
                        }`}
                      style={{
                        clipPath: index % 2 === 0
                          ? "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)"
                          : "polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 20px)"
                      }}
                    >
                      <span className={`text-4xl font-bold font-heading block mb-2 ${milestone.theme === "electric" ? "text-gradient-electric" : "text-gradient-copper"
                        }`}>
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-bold text-foreground mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.desc}</p>
                    </div>
                  </div>

                  {/* Node with icon */}
                  <div className={`absolute left-[20px] md:left-1/2 w-8 h-8 md:-translate-x-1/2 z-10 flex items-center justify-center ${milestone.theme === "electric" ? "bg-primary" : "bg-secondary"
                    }`}
                    style={{ clipPath: "polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)" }}
                  >
                    {milestone.theme === "electric"
                      ? <Zap className="h-4 w-4 text-primary-foreground" />
                      : <Flame className="h-4 w-4 text-secondary-foreground" />
                    }
                  </div>

                  {/* Empty Space for alignment */}
                  <div className="hidden md:block flex-1" />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="blueprint" theme="copper" />

      {/* Valores Section - Mixed containers */}
      <section className="py-24 bg-card relative overflow-hidden texture-noise">
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-up" className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Esencia /&gt;</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4">
              Lo Que Nos <span className="text-gradient-electric title-underline">Define</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((item, index) => (
              <AnimatedSection key={item.title} animation="scale" delay={index * 0.15}>
                {/* Alternate between card styles */}
                {index === 0 ? (
                  // First: Technical card with chaflán
                  <div className="card-technical p-8 h-full group">
                    <span className="absolute top-2 right-8 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-wider">
                      {item.code}
                    </span>
                    <div className={`w-14 h-14 ${item.theme === 'copper' ? 'bg-secondary/20' : 'bg-primary/10'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                      style={{ clipPath: "polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)" }}>
                      <item.icon className={`h-7 w-7 ${item.theme === 'copper' ? 'text-secondary' : 'text-primary'}`} />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                ) : index === 2 ? (
                  // Last: Ficha blueprint style
                  <div className="ficha-blueprint h-full group" data-code={item.code}>
                    <div className={`w-14 h-14 ${item.theme === 'copper' ? 'bg-secondary/20' : 'bg-primary/10'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className={`h-7 w-7 ${item.theme === 'copper' ? 'text-secondary' : 'text-primary'}`} />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-4">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                ) : (
                  // Middle: BentoItem
                  <BentoItem theme={item.theme} className="p-8 h-full">
                    <div className={`w-14 h-14 ${item.theme === 'copper' ? 'bg-secondary/20' : 'bg-primary/10'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className={`h-7 w-7 ${item.theme === 'copper' ? 'text-secondary' : 'text-primary'}`} />
                    </div>
                    <span className="font-mono text-4xl font-bold text-secondary/20 block mb-2">{item.code}</span>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-4">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </BentoItem>
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" theme="electric" />

      {/* Team Section - Industrial Premium */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Kinetic text */}
        <div className="absolute top-10 left-0 w-full overflow-hidden pointer-events-none select-none opacity-30">
          <span className="kinetic-text">
            EQUIPO • PROFESIONALES • CERTIFICADOS SEC • EXPERIENCIA • EQUIPO • PROFESIONALES • CERTIFICADOS SEC •
          </span>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-up" className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Equipo /&gt;</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
              Conoce a Nuestros <span className="text-gradient-dual">Profesionales</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Un equipo familiar con la experiencia y certificaciones para garantizar trabajos de la más alta calidad.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <AnimatedSection key={member.name} animation="scale" delay={index * 0.15}>
                <div
                  className={`p-8 bg-card border h-full flex flex-col items-center group transition-all duration-500 hover:-translate-y-2 ${member.theme === "electric"
                    ? "border-primary/30 hover:border-primary/60 hover:shadow-glow-electric-sm"
                    : member.theme === "copper"
                      ? "border-secondary/30 hover:border-secondary/60 hover:shadow-glow-copper-sm"
                      : "border-border/50 hover:border-border"
                    }`}
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))"
                  }}
                >
                  {/* Code label */}
                  <span className="absolute top-3 right-10 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-wider">
                    {member.code}
                  </span>

                  {/* Photo with technical frame */}
                  <div
                    className={`w-36 h-36 overflow-hidden mb-6 border-4 group-hover:scale-105 transition-all duration-300 shadow-xl ${member.theme === "electric"
                      ? "border-primary/20 group-hover:border-primary"
                      : member.theme === "copper"
                        ? "border-secondary/20 group-hover:border-secondary"
                        : "border-border/50 group-hover:border-border"
                      }`}
                    style={{ clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)" }}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className={`font-heading text-xl font-bold text-center mb-1 transition-colors duration-300 ${member.theme === "electric"
                    ? "group-hover:text-primary"
                    : member.theme === "copper"
                      ? "group-hover:text-secondary"
                      : "group-hover:text-foreground"
                    }`}>
                    {member.name}
                  </h3>
                  <p className={`text-sm text-center font-bold mb-4 uppercase tracking-wide ${member.theme === "electric" ? "text-primary" : member.theme === "copper" ? "text-secondary" : "text-muted-foreground"
                    }`}>
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm mb-6 text-center leading-relaxed flex-grow">
                    {member.description}
                  </p>

                  {/* Contact buttons with technical style */}
                  <div className="flex justify-center gap-3 mt-auto">
                    <a
                      href={`mailto:${member.email}`}
                      className={`flex items-center gap-2 px-4 py-2 transition-all duration-300 ${member.theme === "electric"
                        ? "bg-primary/10 hover:bg-primary text-foreground hover:text-primary-foreground"
                        : member.theme === "copper"
                          ? "bg-secondary/10 hover:bg-secondary text-foreground hover:text-secondary-foreground"
                          : "bg-muted hover:bg-primary text-foreground hover:text-primary-foreground"
                        }`}
                      style={{ clipPath: "polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)" }}
                    >
                      <Mail className="h-4 w-4" />
                      <span className="text-sm font-medium">Email</span>
                    </a>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 px-4 py-2 transition-all duration-300 ${member.theme === "electric"
                        ? "bg-primary/10 hover:bg-primary text-foreground hover:text-primary-foreground"
                        : member.theme === "copper"
                          ? "bg-secondary/10 hover:bg-secondary text-foreground hover:text-secondary-foreground"
                          : "bg-muted hover:bg-primary text-foreground hover:text-primary-foreground"
                        }`}
                      style={{ clipPath: "polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))" }}
                    >
                      <Linkedin className="h-4 w-4" />
                      <span className="text-sm font-medium">LinkedIn</span>
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </Layout>
  );
};

export default SobreNosotros;
