import { Layout } from "@/components/Layout";
import { ContactCTA } from "@/components/ContactCTA";
import { SectionDivider } from "@/components/SectionDivider";
import { AnimatedSection } from "@/hooks/useScrollAnimation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, MessageCircle, Send, Clock, Zap, Flame } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroContacto from "@/assets/hero-contacto.png";

const contactInfo = [
  {
    icon: Phone,
    title: "Teléfono",
    value: "+56 9 7861 7592",
    subtitle: "Diego Beiza - Encargado",
    href: "tel:+56978617592",
    theme: "electric" as const,
  },
  {
    icon: Mail,
    title: "Email",
    value: "diegobeizas@beizaybeiza.cl",
    subtitle: "Respuesta en 24 horas",
    href: "mailto:diegobeizas@beizaybeiza.cl",
    theme: "electric" as const,
  },
  {
    icon: MapPin,
    title: "Cobertura",
    value: "Región Metropolitana, Chile",
    subtitle: "Visitas técnicas a domicilio",
    href: null,
    theme: "copper" as const,
  },
  {
    icon: Clock,
    title: "Horario",
    value: "Lunes a Viernes: 8:00 - 18:00",
    subtitle: "Sábados: 9:00 - 13:00",
    href: null,
    theme: "copper" as const,
  },
];

const Contacto = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    servicio: "",
    mensaje: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/contact-form.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (result.success) {
        toast({
          title: "¡Mensaje enviado!",
          description: result.message || "Nos pondremos en contacto contigo pronto.",
        });
        setFormData({ nombre: "", email: "", telefono: "", servicio: "", mensaje: "" });
      } else {
        toast({
          title: "Error al enviar",
          description: result.message || "Por favor intente nuevamente.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error de conexión",
        description: "No se pudo enviar el mensaje. Por favor intente nuevamente o contáctenos por WhatsApp.",
        variant: "destructive",
      });
    }

    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Layout>
      {/* Hero - Premium Industrial */}
      <section className="py-24 relative overflow-hidden texture-noise">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroContacto})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/75 to-background/60" />
        <div className="absolute inset-0 bg-grid-industrial opacity-20" />

        {/* SVG Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1920 600" preserveAspectRatio="xMidYMid slice">
          <path
            d="M0 300 L200 300 L250 250 L400 250 L450 300 L700 300"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
            className="animate-draw-line"
            strokeDasharray="2000"
          />
          <circle cx="250" cy="250" r="4" fill="hsl(var(--primary))" opacity="0.5" />
          <circle cx="450" cy="300" r="4" fill="hsl(var(--primary))" opacity="0.5" />
        </svg>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <span className="text-primary font-mono text-sm uppercase tracking-widest">
              &lt;Contacto /&gt;
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 leading-tight">
              <span className="text-gradient-electric title-underline">Contáctanos</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Estamos listos para ayudarte con tu próximo proyecto.
              <span className="block mt-2 text-foreground font-medium">Solicita una cotización sin compromiso o agenda una visita técnica.</span>
            </p>
          </div>
        </div>
      </section>

      <SectionDivider variant="curve" theme="electric" />

      {/* Contact Section */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-industrial opacity-10" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <AnimatedSection animation="slide-left" duration={0.6}>
              <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Info /&gt;</span>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mt-2 mb-8">
                Información de <span className="text-gradient-electric">Contacto</span>
              </h2>

              <div className="space-y-4 mb-10">
                {contactInfo.map((item, index) => (
                  <AnimatedSection key={item.title} animation="fade-up" delay={index * 0.1}>
                    {item.href ? (
                      <a href={item.href} className="block">
                        <ContactInfoCard item={item} />
                      </a>
                    ) : (
                      <ContactInfoCard item={item} />
                    )}
                  </AnimatedSection>
                ))}
              </div>

              {/* WhatsApp CTA - Technical style */}
              <AnimatedSection animation="scale" delay={0.5}>
                <a
                  href="https://wa.me/56978617592?text=Hola,%20me%20interesa%20solicitar%20información%20sobre%20sus%20servicios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 text-primary-foreground font-semibold hover:bg-green-700 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] group"
                  style={{ clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)" }}
                >
                  <MessageCircle className="h-6 w-6 group-hover:animate-pulse" />
                  Escríbenos por WhatsApp
                </a>
              </AnimatedSection>
            </AnimatedSection>

            {/* Contact Form - Technical Card */}
            <AnimatedSection animation="slide-right" duration={0.6}>
              <div
                className="p-8 bg-background border border-primary/20 relative"
                style={{ clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))" }}
              >
                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-[34px] h-[34px] bg-gradient-to-bl from-primary/30 to-transparent" />
                <div className="absolute bottom-0 left-0 w-[34px] h-[34px] bg-gradient-to-tr from-secondary/30 to-transparent" />

                <span className="text-primary font-mono text-sm uppercase tracking-wider">&lt;Formulario /&gt;</span>
                <h2 className="font-heading text-2xl font-bold text-foreground mt-2 mb-2">
                  Solicita un Presupuesto
                </h2>
                <p className="text-muted-foreground mb-8">
                  Completa el formulario y nos pondremos en contacto contigo a la brevedad.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="nombre" className="text-foreground/80">Nombre completo *</Label>
                      <Input
                        id="nombre"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Tu nombre"
                        className="border-border/50 focus:border-primary bg-card/50 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground/80">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="tu@email.com"
                        className="border-border/50 focus:border-primary bg-card/50 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="telefono" className="text-foreground/80">Teléfono</Label>
                      <Input
                        id="telefono"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        placeholder="+56 9 XXXX XXXX"
                        className="border-border/50 focus:border-primary bg-card/50 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="servicio" className="text-foreground/80">Servicio de interés</Label>
                      <select
                        id="servicio"
                        name="servicio"
                        value={formData.servicio}
                        onChange={handleChange}
                        className="flex h-10 w-full border border-border/50 bg-card/50 px-3 py-2 text-sm focus:border-primary focus:outline-none transition-all duration-300"
                      >
                        <option value="">Selecciona un servicio</option>
                        <option value="electrico">Instalaciones Eléctricas</option>
                        <option value="gas">Proyectos de Gas</option>
                        <option value="certificacion">Certificaciones SEC</option>
                        <option value="mantenimiento">Mantenimiento</option>
                        <option value="auditoria">Auditoría Técnica</option>
                        <option value="otro">Otro</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensaje" className="text-foreground/80">Mensaje *</Label>
                    <Textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      required
                      placeholder="Describe tu proyecto o consulta..."
                      rows={5}
                      className="border-border/50 focus:border-primary bg-card/50 transition-all duration-300"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-electric h-12 font-semibold group"
                  >
                    {isSubmitting ? (
                      "Enviando..."
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                        Enviar Mensaje
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <SectionDivider variant="blueprint" theme="copper" />

      <ContactCTA />
    </Layout>
  );
};

// Subcomponent for contact info cards
const ContactInfoCard = ({ item }: { item: typeof contactInfo[0] }) => (
  <div
    className={`flex items-start gap-4 p-4 bg-background/60 backdrop-blur-sm border transition-all duration-300 hover:-translate-x-1 group ${item.theme === "electric"
        ? "border-primary/20 hover:border-primary/50"
        : "border-secondary/20 hover:border-secondary/50"
      }`}
    style={{
      clipPath: item.theme === "electric"
        ? "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)"
        : "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))"
    }}
  >
    <div
      className={`w-12 h-12 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300 ${item.theme === "electric" ? "bg-primary/10 group-hover:bg-primary" : "bg-secondary/10 group-hover:bg-secondary"
        }`}
    >
      <item.icon className={`h-5 w-5 transition-colors duration-300 ${item.theme === "electric"
          ? "text-primary group-hover:text-primary-foreground"
          : "text-secondary group-hover:text-secondary-foreground"
        }`} />
    </div>
    <div>
      <p className={`font-semibold transition-colors duration-300 ${item.theme === "electric" ? "group-hover:text-primary" : "group-hover:text-secondary"
        }`}>
        {item.title}
      </p>
      <p className="text-muted-foreground">{item.value}</p>
      <p className="text-sm text-muted-foreground">{item.subtitle}</p>
    </div>
  </div>
);

export default Contacto;
