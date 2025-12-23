import { Layout } from "@/components/Layout";
import { ContactCTA } from "@/components/ContactCTA";
import { SectionDivider } from "@/components/SectionDivider";
import { BentoItem } from "@/components/BentoGrid";
import { AnimatedSection } from "@/hooks/useScrollAnimation";
import { Zap, Flame, ShieldCheck, AlertTriangle, Lightbulb, FileText, HelpCircle } from "lucide-react";
import heroAprende from "@/assets/hero-aprende.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const safetyTips = [
  {
    icon: ShieldCheck,
    title: "Nunca intervenga instalaciones usted mismo",
    description: "Las instalaciones eléctricas y de gas requieren conocimientos técnicos específicos. Intervenir sin capacitación puede poner en riesgo su vida.",
    theme: "electric" as const,
    code: "SEG-01",
  },
  {
    icon: AlertTriangle,
    title: "Ante una emergencia, corte el suministro",
    description: "Conozca la ubicación de su tablero eléctrico y llaves de paso de gas. En caso de emergencia, corte el suministro y evacúe.",
    theme: "copper" as const,
    code: "SEG-02",
  },
  {
    icon: Lightbulb,
    title: "Mantenga sus instalaciones actualizadas",
    description: "Las instalaciones antiguas pueden no cumplir con la normativa actual. Una revisión periódica previene accidentes.",
    theme: "electric" as const,
    code: "SEG-03",
  }
];

const faqCategories = [
  {
    id: "electricidad",
    title: "Electricidad",
    icon: Zap,
    theme: "electric" as const,
    questions: [
      {
        q: "¿Qué es el Certificado TE1?",
        a: "El certificado TE1 es el documento oficial emitido por la SEC que acredita que una instalación eléctrica ha sido declarada por un instalador autorizado y cumple con la normativa vigente. Es indispensable para solicitar un nuevo empalme o aumento de capacidad."
      },
      {
        q: "¿Qué es el TC5?",
        a: "El TC5 es el formulario de Declaración de Instalación Eléctrica Interior que debe presentarse ante la SEC. Es obligatorio para toda instalación eléctrica nueva o modificación significativa."
      },
      {
        q: "¿Cuándo debo regularizar mi instalación eléctrica?",
        a: "Debes regularizar cuando realizas ampliaciones en tu hogar o negocio, si tu instalación es muy antigua y no tiene planos actualizados, o si necesitas aumentar la potencia de tu empalme."
      },
      {
        q: "¿Qué diferencia hay entre las clases SEC (A, B, C, D)?",
        a: "Las clases definen el alcance de lo que un instalador puede hacer. Clase A (Ingenieros) pueden realizar cualquier instalación sin límite de potencia. En Beiza y Beiza contamos con profesionales de todas las categorías."
      },
      {
        q: "¿Cuáles son las señales de una instalación eléctrica peligrosa?",
        a: "Presta atención a: olores a quemado, enchufes calientes o manchados, interruptores que chisporrotean, luces que parpadean constantemente."
      }
    ]
  },
  {
    id: "gas",
    title: "Gas",
    icon: Flame,
    theme: "copper" as const,
    questions: [
      {
        q: "¿Qué es el TC6?",
        a: "El TC6 es la Declaración de Instalaciones Interiores de Gas. Este trámite inscribe tu instalación de gas ante la SEC, certificando que cumple con los estándares de seguridad exigidos."
      },
      {
        q: "¿Qué es el Sello Verde?",
        a: "Es un distintivo que certifica que las instalaciones de gas de un edificio o comunidad son seguras. Existen también el Sello Amarillo (observaciones leves) y el Sello Rojo (instalación peligrosa)."
      },
      {
        q: "¿Cómo detecto una fuga de gas?",
        a: "El olor a huevo podrido es el aditivo (mercaptano) que se le pone al gas. Si sientes este olor, ventila y no enciendas luces ni aparatos eléctricos."
      },
      {
        q: "¿Cada cuánto debo hacer mantención a mis artefactos de gas?",
        a: "Se recomienda una mantención anual para calefones, calderas y estufas antes de que comience el invierno."
      }
    ]
  },
  {
    id: "normativa",
    title: "Normativa SEC",
    icon: FileText,
    theme: "electric" as const,
    questions: [
      {
        q: "¿Qué es la SEC?",
        a: "La Superintendencia de Electricidad y Combustibles (SEC) es el organismo estatal encargado de vigilar que las personas cuenten con productos y servicios seguros y de calidad."
      },
      {
        q: "¿Por qué es importante contratar instaladores certificados SEC?",
        a: "Porque solo ellos han demostrado tener los conocimientos técnicos y normativos para realizar instalaciones seguras. Además, son los únicos autorizados legalmente para firmar planos."
      },
      {
        q: "¿Qué multas aplica la SEC?",
        a: "La SEC puede aplicar multas importantes a propietarios que intervengan redes sin autorización o que mantengan instalaciones peligrosas."
      },
      {
        q: "¿Dónde puedo verificar si un instalador está certificado?",
        a: "Puedes verificar la licencia de cualquier instalador directamente en el sitio web de la SEC (www.sec.cl) ingresando su RUT o nombre."
      }
    ]
  }
];

const Aprende = () => {
  return (
    <Layout>
      {/* Hero - Premium Industrial */}
      <section className="py-24 relative overflow-hidden texture-noise">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroAprende})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/60" />
        <div className="absolute inset-0 bg-grid-industrial opacity-20" />

        {/* SVG Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1920 600" preserveAspectRatio="xMidYMid slice">
          <path
            d="M100 300 L400 300 L450 350 L800 350 L850 300 L1200 300"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
            fill="none"
            opacity="0.25"
            className="animate-draw-line"
            strokeDasharray="2000"
          />
        </svg>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-primary font-mono text-sm uppercase tracking-widest">
            &lt;Centro de Aprendizaje /&gt;
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
            Aprende con <span className="text-gradient-dual title-underline">Beiza y Beiza</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Conoce más sobre instalaciones eléctricas, de gas y la normativa chilena.
            <span className="block mt-2 text-foreground font-medium">Información útil para mantener tu hogar seguro.</span>
          </p>
        </div>
      </section>

      {/* Safety Tips - Floating Cards with offset */}
      <section className="py-12 bg-background -mt-16 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {safetyTips.map((tip, index) => (
              <AnimatedSection key={index} animation="fade-up" delay={index * 0.1}>
                <div
                  className={`p-8 h-full relative overflow-hidden group transition-all duration-500 hover:-translate-y-2 ${tip.theme === "electric"
                      ? "bg-primary text-primary-foreground hover:shadow-glow-electric"
                      : "bg-secondary text-secondary-foreground hover:shadow-glow-copper"
                    }`}
                  style={{
                    clipPath: index === 0
                      ? "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)"
                      : index === 2
                        ? "polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 20px)"
                        : "none"
                  }}
                >
                  {/* Code label */}
                  <span className="absolute top-3 right-6 font-mono text-[10px] opacity-50 uppercase tracking-wider">
                    {tip.code}
                  </span>

                  {/* Decorative background icon */}
                  <tip.icon className="absolute -right-8 -bottom-8 w-36 h-36 opacity-10 group-hover:opacity-20 transition-opacity duration-300 transform rotate-12" />

                  <div className="relative z-10">
                    <div
                      className="w-14 h-14 bg-white/20 flex items-center justify-center mb-6"
                      style={{ clipPath: "polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)" }}
                    >
                      <tip.icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-heading font-bold text-xl mb-3 leading-tight">
                      {tip.title}
                    </h3>
                    <p className="opacity-90 text-sm leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="curve" theme="electric" />

      {/* FAQ Section - Technical styling */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-industrial opacity-10" />

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-up" className="text-center mb-16">
            <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;FAQ /&gt;</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4">
              Todo lo que Necesitas <span className="text-gradient-electric">Saber</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Hemos recopilado las preguntas más comunes sobre instalaciones eléctricas, de gas y normativa SEC.
            </p>
          </AnimatedSection>

          <div className="space-y-12 max-w-4xl mx-auto">
            {faqCategories.map((category, catIndex) => (
              <AnimatedSection key={category.id} animation="fade-up" delay={catIndex * 0.1}>
                {/* Category Header with technical styling */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`p-3 ${category.theme === 'copper' ? 'bg-secondary/20' : 'bg-primary/10'}`}
                    style={{ clipPath: "polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)" }}
                  >
                    <category.icon className={`h-6 w-6 ${category.theme === 'copper' ? 'text-secondary' : 'text-primary'}`} />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">
                    {category.title}
                  </h3>
                  <div className={`flex-1 h-px ${category.theme === 'copper' ? 'bg-secondary/20' : 'bg-primary/20'}`} />
                </div>

                {/* Accordion with technical border */}
                <div
                  className={`bg-background border overflow-hidden ${category.theme === 'copper' ? 'border-secondary/20' : 'border-primary/20'
                    }`}
                  style={{ clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)" }}
                >
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((item, index) => (
                      <AccordionItem
                        key={index}
                        value={`${category.id}-${index}`}
                        className={`border-b last:border-0 px-6 ${category.theme === 'copper' ? 'border-secondary/10' : 'border-primary/10'
                          }`}
                      >
                        <AccordionTrigger className="hover:no-underline py-5 text-left font-medium text-foreground hover:text-primary transition-colors group">
                          <span className="flex items-start gap-3">
                            <HelpCircle className={`h-5 w-5 shrink-0 mt-0.5 transition-colors ${category.theme === 'copper'
                                ? 'text-secondary/50 group-hover:text-secondary'
                                : 'text-primary/50 group-hover:text-primary'
                              }`} />
                            {item.q}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pb-6 pl-8 leading-relaxed">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" theme="copper" />

      {/* Disclaimer - Technical callout */}
      <section className="py-16 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="scale">
            <div
              className="max-w-3xl mx-auto p-8 bg-card border border-primary/20 relative"
              style={{ clipPath: "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)" }}
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-[22px] h-[22px] bg-gradient-to-br from-primary/30 to-transparent" />
              <div className="absolute bottom-0 right-0 w-[22px] h-[22px] bg-gradient-to-tl from-secondary/30 to-transparent" />

              <div className="flex items-start gap-4">
                <div className="p-2 bg-primary/10 rounded-sm flex-shrink-0">
                  <AlertTriangle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-foreground mb-2">Nota Importante</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Esta información es de carácter educativo y orientativo.
                    Para cualquier trabajo de instalación, modificación o reparación, siempre debe contratar a
                    <strong className="text-foreground"> profesionales certificados por la SEC</strong>.
                    La seguridad de su hogar es lo más importante.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <ContactCTA />
    </Layout>
  );
};

export default Aprende;
