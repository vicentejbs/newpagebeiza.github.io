import { Layout } from "@/components/Layout";
import { ContactCTA } from "@/components/ContactCTA";
import { SectionDivider } from "@/components/SectionDivider";
import { BentoItem } from "@/components/BentoGrid";
import { AnimatedSection } from "@/hooks/useScrollAnimation";
import { Heart, Users, Leaf, GraduationCap, Recycle, Briefcase, Zap, Flame } from "lucide-react";
import heroRse from "@/assets/hero-rse.png";
import rseCompromiso from "@/assets/rse-compromiso.png";

const initiatives = [
  {
    icon: Heart,
    title: "Apoyo a la Comunidad",
    description: "Participamos activamente en proyectos sociales de nuestra comunidad, brindando servicios y asesoría técnica.",
    theme: "copper" as const,
    code: "RSE-01",
  },
  {
    icon: GraduationCap,
    title: "Educación y Capacitación",
    description: "Realizamos talleres gratuitos sobre seguridad eléctrica y uso responsable del gas para la comunidad.",
    theme: "electric" as const,
    code: "RSE-02",
  },
  {
    icon: Leaf,
    title: "Sostenibilidad Ambiental",
    description: "Promovemos el uso de tecnologías eficientes y materiales sustentables en todos nuestros proyectos.",
    theme: "copper" as const,
    code: "RSE-03",
  },
  {
    icon: Heart,
    title: "Trabajo Voluntario",
    description: "Nuestro equipo dedica horas de trabajo voluntario a instituciones sin fines de lucro.",
    theme: "electric" as const,
    code: "RSE-04",
  },
  {
    icon: Recycle,
    title: "Gestión de Residuos",
    description: "Implementamos sistemas de reciclaje y disposición responsable de materiales en todas nuestras obras.",
    theme: "copper" as const,
    code: "RSE-05",
  },
  {
    icon: Users,
    title: "Desarrollo de Nuestro Equipo",
    description: "Invertimos en la capacitación continua y bienestar de nuestros colaboradores.",
    theme: "electric" as const,
    code: "RSE-06",
  },
];

const impactStats = [
  { value: "50+", label: "Talleres Comunitarios", theme: "electric" as const },
  { value: "100+", label: "Horas de Voluntariado", theme: "copper" as const },
  { value: "30%", label: "Reducción de Residuos", theme: "electric" as const },
  { value: "25+", label: "Familias Beneficiadas", theme: "copper" as const },
];

const ResponsabilidadSocial = () => {
  return (
    <Layout>
      {/* Hero - Premium Industrial */}
      <section className="py-20 relative overflow-hidden texture-noise">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroRse})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/75 to-background/60" />
        <div className="absolute inset-0 bg-grid-industrial opacity-20" />

        {/* SVG organic lines for RSE */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1920 600" preserveAspectRatio="xMidYMid slice">
          <path
            d="M0 350 C300 300, 600 400, 900 350 S 1200 300, 1500 350 S 1800 400, 1920 350"
            stroke="hsl(var(--secondary))"
            strokeWidth="1.5"
            fill="none"
            opacity="0.2"
            className="animate-draw-line"
            strokeDasharray="2000"
          />
        </svg>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-secondary font-mono text-sm uppercase tracking-widest">
            &lt;Responsabilidad Social /&gt;
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
            Comprometidos con <span className="text-gradient-copper title-underline">Nuestro Entorno</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Más allá de la ingeniería, trabajamos por un futuro más sustentable y una comunidad más segura.
          </p>
        </div>
      </section>

      <SectionDivider variant="wave" theme="copper" />

      {/* Compromiso Section */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-industrial opacity-10" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-left" duration={0.7}>
              <span className="text-secondary font-mono text-sm uppercase tracking-wider">&lt;Propósito /&gt;</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                Ingeniería con <span className="text-gradient-copper">Sentido Social</span>
              </h2>

              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p className="callout-line-copper py-3">
                  En Ingeniería Beiza y Beiza, entendemos que nuestro éxito empresarial está intrínsecamente
                  ligado al bienestar de nuestra comunidad y el cuidado del medio ambiente.
                </p>
                <p className="callout-line py-3">
                  Nuestra política de RSE se basa en acciones concretas que generan un impacto positivo,
                  desde la educación en seguridad energética hasta prácticas sostenibles en cada instalación.
                </p>
                <p className="callout-line-copper py-3">
                  Creemos en el valor de compartir nuestro conocimiento técnico para prevenir accidentes
                  y mejorar la calidad de vida de las personas.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale" delay={0.2}>
              <div
                className="relative h-[500px] overflow-hidden group"
                style={{ clipPath: "polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 40px 100%, 0 calc(100% - 40px))" }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                <img
                  src={rseCompromiso}
                  alt="Compromiso Social"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                {/* Quote overlay */}
                <div className="absolute bottom-8 left-8 right-8 z-20">
                  <div
                    className="bg-card/80 backdrop-blur-md border border-secondary/30 p-6"
                    style={{ clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)" }}
                  >
                    <p className="text-foreground font-medium italic">
                      "La seguridad no es solo nuestro trabajo, es nuestro aporte a la comunidad."
                    </p>
                  </div>
                </div>
                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-[56px] h-[56px] bg-gradient-to-bl from-secondary/40 to-transparent" />
                <div className="absolute bottom-0 left-0 w-[56px] h-[56px] bg-gradient-to-tr from-primary/40 to-transparent" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <SectionDivider variant="blueprint" theme="electric" />

      {/* Initiatives Grid - Mixed containers */}
      <section className="py-24 bg-background relative overflow-hidden texture-noise">
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-up" className="text-center mb-16">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Pilares /&gt;</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
              Pilares de Nuestra <span className="text-gradient-dual">Gestión</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Nuestras acciones se centran en áreas clave donde podemos generar el mayor valor social y ambiental.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {initiatives.map((item, index) => (
              <AnimatedSection key={item.title} animation="fade-up" delay={index * 0.1}>
                {/* Alternate container styles */}
                {index === 0 ? (
                  // First: Technical card
                  <div className="card-technical card-technical-copper p-8 h-full group">
                    <span className="absolute top-2 right-8 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-wider">
                      {item.code}
                    </span>
                    <div className={`w-14 h-14 ${item.theme === 'copper' ? 'bg-secondary/20' : 'bg-primary/10'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className={`h-7 w-7 ${item.theme === 'copper' ? 'text-secondary' : 'text-primary'}`} />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                ) : index === 2 ? (
                  // Third: Ficha style
                  <div className="ficha-blueprint h-full p-6" data-code={item.code}>
                    <div className={`w-14 h-14 ${item.theme === 'copper' ? 'bg-secondary/20' : 'bg-primary/10'} flex items-center justify-center mb-6`}>
                      <item.icon className={`h-7 w-7 ${item.theme === 'copper' ? 'text-secondary' : 'text-primary'}`} />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                ) : index === 5 ? (
                  // Last: Ficha copper
                  <div className="ficha-blueprint ficha-blueprint-copper h-full p-6" data-code={item.code}>
                    <div className={`w-14 h-14 ${item.theme === 'copper' ? 'bg-secondary/20' : 'bg-primary/10'} flex items-center justify-center mb-6`}>
                      <item.icon className={`h-7 w-7 ${item.theme === 'copper' ? 'text-secondary' : 'text-primary'}`} />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                ) : (
                  // Others: BentoItem
                  <BentoItem theme={item.theme} className="p-8 h-full">
                    <div className={`w-14 h-14 ${item.theme === 'copper' ? 'bg-secondary/20' : 'bg-primary/10'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className={`h-7 w-7 ${item.theme === 'copper' ? 'text-secondary' : 'text-primary'}`} />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </BentoItem>
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="curve" theme="copper" />

      {/* Impact Stats - Asymmetric band */}
      <section className="py-20 bg-card relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-grid-industrial opacity-10" />

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-up" className="text-center mb-12">
            <span className="text-secondary font-mono text-sm uppercase tracking-wider">&lt;Impacto /&gt;</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4">
              Nuestro <span className="text-gradient-copper">Impacto</span>
            </h2>
          </AnimatedSection>

          <div className="stat-band rounded-sm overflow-hidden max-w-4xl mx-auto">
            {/* Protagonist stat */}
            <div className="stat-band-protagonist flex flex-col items-center justify-center bg-gradient-to-br from-secondary/10 to-transparent border-r-2 border-secondary/30">
              <div className="mb-2 p-2 bg-secondary/20 rounded-sm">
                <Heart className="h-6 w-6 text-secondary" />
              </div>
              <p className="text-4xl md:text-5xl font-bold text-gradient-copper font-heading">
                {impactStats[3].value}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-medium uppercase tracking-wider">
                {impactStats[3].label}
              </p>
            </div>

            {/* Secondary stats */}
            {impactStats.slice(0, 3).map((stat, index) => (
              <div key={stat.label} className="stat-band-item">
                <div className={`flex items-center justify-center gap-2 mb-2 ${stat.theme === 'electric' ? 'text-primary' : 'text-secondary'
                  }`}>
                  {stat.theme === 'electric' ? <Zap className="h-5 w-5" /> : <Flame className="h-5 w-5" />}
                </div>
                <p className={`text-2xl md:text-3xl font-bold font-heading ${stat.theme === 'electric' ? 'text-gradient-electric' : 'text-gradient-copper'
                  }`}>
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </Layout>
  );
};

export default ResponsabilidadSocial;
