import { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, Zap, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Review {
    id: number;
    name: string;
    role: string;
    projectType: "residencial" | "comercial" | "industrial";
    rating: number;
    text: string;
    date: string;
}

const reviews: Review[] = [
    {
        id: 1,
        name: "Carlos Mendoza",
        role: "Gerente de Operaciones",
        projectType: "industrial",
        rating: 5,
        text: "Excelente trabajo en la instalación eléctrica de nuestra planta. El equipo de Beiza y Beiza demostró profesionalismo y cumplió con todos los estándares SEC. Muy recomendados.",
        date: "Noviembre 2024",
    },
    {
        id: 2,
        name: "María José Contreras",
        role: "Propietaria",
        projectType: "residencial",
        rating: 5,
        text: "Regularizaron toda la instalación eléctrica de mi casa en tiempo récord. El tramite del TE1 fue rápido y sin complicaciones. Muy agradecida por su profesionalismo.",
        date: "Octubre 2024",
    },
    {
        id: 3,
        name: "Roberto Fuentes",
        role: "Administrador de Edificio",
        projectType: "comercial",
        rating: 5,
        text: "Contratamos a Ingeniería Beiza y Beiza para la mantención de nuestros tableros eléctricos. Servicio impecable, puntual y con excelente comunicación durante todo el proceso.",
        date: "Septiembre 2024",
    },
    {
        id: 4,
        name: "Patricia Soto",
        role: "Dueña de Restaurant",
        projectType: "comercial",
        rating: 5,
        text: "Instalaron el sistema de gas de nuestro local comercial. Obtuvimos el sello verde sin problemas. El equipo fue muy profesional y cumplió todos los plazos acordados.",
        date: "Agosto 2024",
    },
];

const projectTypeLabels = {
    residencial: { label: "Proyecto Residencial", theme: "electric", icon: Zap },
    comercial: { label: "Proyecto Comercial", theme: "copper", icon: Flame },
    industrial: { label: "Proyecto Industrial", theme: "electric", icon: Zap },
};

export const CustomerReviews = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % reviews.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [isAutoPlaying]);

    const goToNext = () => {
        setIsAutoPlaying(false);
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
    };

    const goToPrev = () => {
        setIsAutoPlaying(false);
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    };

    const currentReview = reviews[currentIndex];
    const projectInfo = projectTypeLabels[currentReview.projectType];
    const ProjectIcon = projectInfo.icon;

    return (
        <section
            ref={sectionRef}
            className="py-24 bg-background relative overflow-hidden texture-noise"
        >
            {/* Background circuit pattern */}
            <div className="absolute inset-0 bg-circuit-pattern opacity-5" />

            {/* Gradient orbs */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/5 blur-3xl rounded-full" />

            {/* Connecting circuit line decoration */}
            <svg
                className="absolute left-0 right-0 top-16 h-32 w-full opacity-20 overflow-visible pointer-events-none"
                viewBox="0 0 1200 100"
                preserveAspectRatio="none"
            >
                <path
                    d="M0 50 H400 L420 30 H500 L520 50 H700 L720 70 H800 L820 50 H1200"
                    stroke="hsl(var(--primary))"
                    strokeWidth="1.5"
                    fill="none"
                    className={cn(
                        "transition-all duration-1000",
                        isVisible ? "opacity-100" : "opacity-0"
                    )}
                    style={{
                        strokeDasharray: 2000,
                        strokeDashoffset: isVisible ? 0 : 2000,
                        transition: "stroke-dashoffset 2s ease-out"
                    }}
                />
                {/* Connection nodes */}
                <circle cx="420" cy="30" r="4" fill="hsl(var(--primary))" />
                <circle cx="520" cy="50" r="4" fill="hsl(var(--primary))" />
                <circle cx="720" cy="70" r="4" fill="hsl(var(--secondary))" />
                <circle cx="820" cy="50" r="4" fill="hsl(var(--secondary))" />
            </svg>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header with circuit line connector */}
                <div className="text-center max-w-2xl mx-auto mb-16 relative">
                    <span className="text-primary font-mono text-sm uppercase tracking-wider">
                        &lt;Testimonios /&gt;
                    </span>
                    <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
                        Lo Que Dicen{" "}
                        <span className="text-gradient-electric title-underline">Nuestros Clientes</span>
                    </h2>
                    <p className="text-muted-foreground">
                        La satisfacción de nuestros clientes es nuestra mejor carta de presentación
                    </p>
                </div>

                {/* Review Card - with enhanced styling */}
                <div className="max-w-4xl mx-auto">
                    <div
                        className={cn(
                            "relative",
                            "bg-card/50 backdrop-blur-sm",
                            "border border-border/30",
                            "p-8 md:p-12",
                            "transition-all duration-500"
                        )}
                        style={{
                            clipPath: "polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 30px 100%, 0 calc(100% - 30px))"
                        }}
                    >
                        {/* Corner accents */}
                        <div className="absolute top-0 right-0 w-[42px] h-[42px] bg-gradient-to-bl from-primary/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 w-[42px] h-[42px] bg-gradient-to-tr from-secondary/20 to-transparent" />

                        {/* Quote Icon - positioned as accent */}
                        <div className="absolute -top-6 left-8">
                            <div className="w-12 h-12 bg-primary flex items-center justify-center"
                                style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)" }}>
                                <Quote className="h-6 w-6 text-primary-foreground" />
                            </div>
                        </div>

                        {/* Stars with animation */}
                        <div className="flex items-center gap-1 mb-6 mt-4">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={cn(
                                        "h-5 w-5 transition-all duration-300",
                                        i < currentReview.rating
                                            ? "text-yellow-400 fill-yellow-400"
                                            : "text-muted-foreground/30"
                                    )}
                                    style={{
                                        animationDelay: `${i * 100}ms`,
                                        transform: isVisible ? "scale(1)" : "scale(0)",
                                        transition: `transform 0.3s ease ${i * 0.1}s`
                                    }}
                                />
                            ))}
                        </div>

                        {/* Review Text */}
                        <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8 min-h-[100px]">
                            "{currentReview.text}"
                        </blockquote>

                        {/* Reviewer Info */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div className="callout-line py-1">
                                <p className="font-heading font-bold text-foreground text-lg">
                                    {currentReview.name}
                                </p>
                                <p className="text-muted-foreground text-sm">
                                    {currentReview.role}
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                {/* Project Type Badge - with icon */}
                                <span
                                    className={cn(
                                        "inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono uppercase tracking-wider",
                                        projectInfo.theme === "electric"
                                            ? "bg-primary/10 text-primary border border-primary/20"
                                            : "bg-secondary/10 text-secondary border border-secondary/20"
                                    )}
                                    style={{ clipPath: "polygon(6px 0, 100% 0, 100% 100%, 0 100%, 0 6px)" }}
                                >
                                    <ProjectIcon className="h-3 w-3" />
                                    {projectInfo.label}
                                </span>
                                <span className="text-muted-foreground text-sm">
                                    {currentReview.date}
                                </span>
                            </div>
                        </div>

                        {/* Bottom gradient line */}
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-transparent to-secondary" />
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-8">
                        {/* Dots with progress indicator */}
                        <div className="flex items-center gap-3">
                            {reviews.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setIsAutoPlaying(false);
                                        setCurrentIndex(index);
                                    }}
                                    className={cn(
                                        "relative h-2 rounded-full transition-all duration-300 overflow-hidden",
                                        index === currentIndex
                                            ? "w-10 bg-card border border-primary/50"
                                            : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                                    )}
                                    aria-label={`Go to review ${index + 1}`}
                                >
                                    {index === currentIndex && isAutoPlaying && (
                                        <div
                                            className="absolute inset-0 bg-primary origin-left"
                                            style={{
                                                animation: "progress 5s linear forwards"
                                            }}
                                        />
                                    )}
                                    {index === currentIndex && !isAutoPlaying && (
                                        <div className="absolute inset-0 bg-primary" />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Arrows with technical styling */}
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={goToPrev}
                                className="border-border hover:border-primary hover:text-primary"
                                style={{ clipPath: "polygon(4px 0, 100% 0, 100% 100%, 0 100%, 0 4px)" }}
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={goToNext}
                                className="border-border hover:border-primary hover:text-primary"
                                style={{ clipPath: "polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 0 100%)" }}
                            >
                                <ChevronRight className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Review count indicator */}
                <div className="text-center mt-8">
                    <span className="font-mono text-xs text-muted-foreground/50 uppercase tracking-widest">
                        {currentIndex + 1} / {reviews.length}
                    </span>
                </div>
            </div>

            {/* CSS for progress animation */}
            <style>{`
                @keyframes progress {
                    from { transform: scaleX(0); }
                    to { transform: scaleX(1); }
                }
            `}</style>
        </section>
    );
};
