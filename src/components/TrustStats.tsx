import { useEffect, useRef, useState } from "react";
import { Award, CheckCircle2, ShieldCheck, ThumbsUp, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatItem {
    value: string;
    numericValue?: number;
    suffix?: string;
    label: string;
    sublabel?: string;
    icon: React.ElementType;
    theme: "electric" | "copper";
    isProtagonist?: boolean;
}

const stats: StatItem[] = [
    {
        value: "20+",
        numericValue: 20,
        suffix: "+",
        label: "Años",
        sublabel: "de Experiencia",
        icon: Award,
        theme: "electric",
        isProtagonist: true,
    },
    {
        value: "500+",
        numericValue: 500,
        suffix: "+",
        label: "Proyectos",
        sublabel: "Completados",
        icon: CheckCircle2,
        theme: "copper",
    },
    {
        value: "SEC",
        label: "Instaladores",
        sublabel: "Certificados",
        icon: ShieldCheck,
        theme: "electric",
    },
    {
        value: "100%",
        numericValue: 100,
        suffix: "%",
        label: "Garantía",
        sublabel: "en Instalaciones",
        icon: ThumbsUp,
        theme: "copper",
    },
];

// Animated counter hook
const useCountUp = (end: number, duration: number = 2000, start: boolean = false) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!start) return;

        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOutQuart * end));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, start]);

    return count;
};

interface StatItemComponentProps {
    stat: StatItem;
    index: number;
    isVisible: boolean;
}

const StatItemComponent = ({ stat, index, isVisible }: StatItemComponentProps) => {
    const Icon = stat.icon;
    const count = useCountUp(stat.numericValue || 0, 2000, isVisible);

    const displayValue = stat.numericValue
        ? `${count}${stat.suffix || ""}`
        : stat.value;

    // Protagonist styling (first item, larger)
    if (stat.isProtagonist) {
        return (
            <div
                className={cn(
                    "relative flex flex-col items-center justify-center",
                    "p-8 md:p-10 flex-[2] min-w-[200px]",
                    "bg-gradient-to-br from-primary/10 via-primary/5 to-transparent",
                    "border-r-2 border-primary/30"
                )}
                style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(20px)",
                    transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
                }}
            >
                {/* Icon with glow */}
                <div className="mb-4 p-3 bg-primary/20 rounded-sm relative">
                    <Icon className="h-8 w-8 text-primary" />
                    <div className="absolute inset-0 bg-primary/20 blur-xl animate-pulse-soft" />
                </div>

                {/* Value */}
                <div className="text-5xl md:text-6xl font-bold text-gradient-electric font-heading mb-2">
                    {displayValue}
                </div>

                {/* Labels */}
                <p className="text-lg font-semibold text-foreground">{stat.label}</p>
                <p className="text-sm text-muted-foreground">{stat.sublabel}</p>

                {/* Decorative corner */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/40" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/40" />
            </div>
        );
    }

    // Secondary items (callout style)
    return (
        <div
            className={cn(
                "flex-1 p-6 text-center relative group",
                "border-r border-border/20 last:border-r-0",
                "transition-all duration-300 hover:bg-card/30"
            )}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${0.2 + index * 0.1}s`
            }}
        >
            {/* Icon */}
            <div className={cn(
                "mx-auto mb-3 p-2 w-fit rounded-sm transition-colors duration-300",
                stat.theme === "electric"
                    ? "bg-primary/10 group-hover:bg-primary/20"
                    : "bg-secondary/10 group-hover:bg-secondary/20"
            )}>
                <Icon className={cn(
                    "h-5 w-5 transition-transform duration-300 group-hover:scale-110",
                    stat.theme === "electric" ? "text-primary" : "text-secondary"
                )} />
            </div>

            {/* Value */}
            <div className={cn(
                "text-2xl md:text-3xl font-bold font-heading mb-1",
                stat.theme === "electric" ? "text-gradient-electric" : "text-gradient-copper"
            )}>
                {displayValue}
            </div>

            {/* Labels */}
            <p className="text-sm font-medium text-foreground">{stat.label}</p>
            <p className="text-xs text-muted-foreground">{stat.sublabel}</p>

            {/* Bottom accent line */}
            <div className={cn(
                "absolute bottom-0 left-1/2 -translate-x-1/2",
                "h-0.5 w-0 group-hover:w-1/2 transition-all duration-500",
                stat.theme === "electric" ? "bg-primary" : "bg-secondary"
            )} />
        </div>
    );
};

export const TrustStats = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-8 md:py-12 bg-background relative overflow-hidden"
        >
            {/* Blueprint micro-grid pattern */}
            <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                        <pattern id="micro-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#micro-grid)" />
                </svg>
            </div>

            {/* Gradient orbs */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 blur-3xl rounded-full" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/10 blur-3xl rounded-full" />

            <div className="container mx-auto px-4 relative z-10">
                {/* Main stat band container */}
                <div className={cn(
                    "flex flex-col md:flex-row items-stretch",
                    "bg-card/30 backdrop-blur-sm",
                    "border border-border/20 rounded-sm",
                    "overflow-hidden",
                    "shadow-lg shadow-black/5"
                )}>
                    {/* Gradient bottom line */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-border/30 to-secondary" />

                    {stats.map((stat, index) => (
                        <StatItemComponent
                            key={stat.label}
                            stat={stat}
                            index={index}
                            isVisible={isVisible}
                        />
                    ))}
                </div>

                {/* Technical label */}
                <div className="mt-4 text-center">
                    <span className="text-xs font-mono text-muted-foreground/50 uppercase tracking-widest">
                        {"<"} Métricas de Confianza {"/>"}
                    </span>
                </div>
            </div>
        </section>
    );
};
