import { ShieldCheck, Award, Clock, CheckCircle2, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import secLogo from "@/assets/sec-logo.png";

interface Badge {
    icon?: React.ElementType;
    image?: string;
    title: string;
    subtitle: string;
    theme: "electric" | "copper" | "neutral";
    code?: string;
}

const badges: Badge[] = [
    {
        image: secLogo,
        title: "Autorizado SEC",
        subtitle: "Superintendencia de Electricidad y Combustibles",
        theme: "electric",
        code: "SEC-A",
    },
    {
        icon: Award,
        title: "Instalador Clase A",
        subtitle: "Certificación Eléctrica",
        theme: "electric",
        code: "CL-A",
    },
    {
        icon: Clock,
        title: "20+ Años",
        subtitle: "De Experiencia",
        theme: "copper",
        code: "EXP",
    },
    {
        icon: CheckCircle2,
        title: "Garantía Total",
        subtitle: "En Todas las Instalaciones",
        theme: "copper",
        code: "GAR",
    },
];

export const TrustBadges = () => {
    return (
        <section className="py-8 bg-card relative overflow-hidden">
            {/* Subtle gradient line at top */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            {/* Blueprint micro-pattern */}
            <div className="absolute inset-0 opacity-5">
                <svg className="w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <defs>
                        <pattern id="trust-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.3" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#trust-grid)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Main band with varied items */}
                <div className="flex flex-wrap items-stretch justify-center gap-0 divide-x divide-border/20">
                    {badges.map((badge, index) => (
                        <div
                            key={badge.title}
                            className={cn(
                                "flex items-center gap-4 px-6 md:px-8 py-4 group",
                                "transition-all duration-300",
                                "hover:bg-card/80",
                                // First item gets special treatment
                                index === 0 && "bg-gradient-to-r from-primary/5 to-transparent border-r-primary/30"
                            )}
                        >
                            {/* Code label - technical style */}
                            {badge.code && (
                                <span className="absolute top-1 right-2 font-mono text-[8px] text-muted-foreground/30 uppercase tracking-wider hidden group-hover:block">
                                    {badge.code}
                                </span>
                            )}

                            {/* Icon or Image */}
                            {badge.image ? (
                                <div className="relative">
                                    <img
                                        src={badge.image}
                                        alt={badge.title}
                                        className="h-12 w-auto object-contain grayscale-[20%] group-hover:grayscale-0 transition-all duration-300"
                                    />
                                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 blur-xl transition-all duration-300" />
                                </div>
                            ) : (
                                badge.icon && (
                                    <div
                                        className={cn(
                                            "w-12 h-12 flex items-center justify-center",
                                            "transition-all duration-300",
                                            badge.theme === "electric"
                                                ? "bg-primary/10 group-hover:bg-primary/20"
                                                : badge.theme === "copper"
                                                    ? "bg-secondary/10 group-hover:bg-secondary/20"
                                                    : "bg-muted group-hover:bg-muted/80"
                                        )}
                                        style={{
                                            clipPath: "polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)"
                                        }}
                                    >
                                        <badge.icon
                                            className={cn(
                                                "h-6 w-6 transition-transform duration-300 group-hover:scale-110",
                                                badge.theme === "electric"
                                                    ? "text-primary"
                                                    : badge.theme === "copper"
                                                        ? "text-secondary"
                                                        : "text-foreground"
                                            )}
                                        />
                                    </div>
                                )
                            )}

                            {/* Text with callout style */}
                            <div className="text-left relative">
                                {/* Subtle left line on hover */}
                                <div className={cn(
                                    "absolute -left-3 top-0 bottom-0 w-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                                    badge.theme === "electric" ? "bg-primary" : "bg-secondary"
                                )} />

                                <p
                                    className={cn(
                                        "font-heading font-semibold text-sm transition-colors duration-300",
                                        badge.theme === "electric"
                                            ? "text-foreground group-hover:text-primary"
                                            : badge.theme === "copper"
                                                ? "text-foreground group-hover:text-secondary"
                                                : "text-foreground"
                                    )}
                                >
                                    {badge.title}
                                </p>
                                <p className="text-muted-foreground text-xs">
                                    {badge.subtitle}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom accent */}
                <div className="mt-4 flex justify-center">
                    <div className="flex items-center gap-2 text-muted-foreground/40">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent to-primary/30" />
                        <Zap className="h-3 w-3 text-primary/40" />
                        <span className="font-mono text-[10px] uppercase tracking-widest">Certificaciones</span>
                        <Zap className="h-3 w-3 text-secondary/40" />
                        <div className="w-8 h-px bg-gradient-to-l from-transparent to-secondary/30" />
                    </div>
                </div>
            </div>

            {/* Subtle gradient line at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        </section>
    );
};
