import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoGridProps {
    children: ReactNode;
    className?: string;
    columns?: 2 | 3 | 4;
}

interface BentoItemProps {
    children: ReactNode;
    className?: string;
    variant?: "default" | "large" | "tall" | "wide" | "featured";
    theme?: "electric" | "copper" | "neutral";
    technical?: boolean;
}

export const BentoGrid = ({ children, className, columns = 4 }: BentoGridProps) => {
    const columnStyles = {
        2: "grid-cols-1 sm:grid-cols-2",
        3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    };

    return (
        <div
            className={cn(
                "grid gap-4 md:gap-6",
                columnStyles[columns],
                "auto-rows-[minmax(180px,auto)]",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoItem = ({
    children,
    className,
    variant = "default",
    theme = "neutral",
    technical = false
}: BentoItemProps) => {
    const variantStyles = {
        default: "",
        large: "sm:col-span-2 sm:row-span-2",
        tall: "sm:row-span-2",
        wide: "sm:col-span-2",
        featured: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
    };

    const themeStyles = {
        electric: "border-primary/20 hover:border-primary/50",
        copper: "border-secondary/20 hover:border-secondary/50",
        neutral: "border-border/30 hover:border-border/60",
    };

    const glowStyles = {
        electric: "hover:shadow-glow-electric-sm",
        copper: "hover:shadow-glow-copper-sm",
        neutral: "",
    };

    // Technical style with chaflán
    if (technical) {
        return (
            <div
                className={cn(
                    "relative overflow-visible p-6",
                    "bg-card/80 backdrop-blur-sm",
                    "transition-all duration-400",
                    "group",
                    variantStyles[variant],
                    glowStyles[theme],
                    className
                )}
                style={{
                    clipPath: variant === "featured" || variant === "large"
                        ? "polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%)"
                        : "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)",
                    border: "1px solid hsl(var(--border) / 0.3)"
                }}
            >
                {/* Chaflán accent */}
                <div
                    className={cn(
                        "absolute top-0 right-0 pointer-events-none",
                        variant === "featured" || variant === "large" ? "w-[42px] h-[42px]" : "w-[28px] h-[28px]",
                        theme === "electric" && "bg-gradient-to-bl from-primary/30 to-transparent",
                        theme === "copper" && "bg-gradient-to-bl from-secondary/30 to-transparent",
                        theme === "neutral" && "bg-gradient-to-bl from-foreground/10 to-transparent"
                    )}
                />

                {/* Gradient overlay on hover */}
                <div
                    className={cn(
                        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                        theme === "electric" && "bg-gradient-to-br from-primary/5 to-transparent",
                        theme === "copper" && "bg-gradient-to-br from-secondary/5 to-transparent",
                        theme === "neutral" && "bg-gradient-to-br from-foreground/5 to-transparent"
                    )}
                />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col">
                    {children}
                </div>

                {/* Bottom accent line */}
                <div
                    className={cn(
                        "absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-700",
                        theme === "electric" && "bg-primary",
                        theme === "copper" && "bg-secondary",
                        theme === "neutral" && "bg-foreground/30"
                    )}
                />
            </div>
        );
    }

    // Default rounded style
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-sm p-6",
                "bg-card border",
                "transition-all duration-300",
                "group",
                variantStyles[variant],
                themeStyles[theme],
                glowStyles[theme],
                className
            )}
        >
            {/* Gradient overlay on hover */}
            <div
                className={cn(
                    "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                    theme === "electric" && "bg-gradient-to-br from-primary/5 to-transparent",
                    theme === "copper" && "bg-gradient-to-br from-secondary/5 to-transparent",
                    theme === "neutral" && "bg-gradient-to-br from-foreground/5 to-transparent"
                )}
            />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col">
                {children}
            </div>

            {/* Corner accent */}
            <div
                className={cn(
                    "absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                    theme === "electric" && "bg-gradient-to-bl from-primary/20 to-transparent",
                    theme === "copper" && "bg-gradient-to-bl from-secondary/20 to-transparent"
                )}
            />
        </div>
    );
};

// Pre-styled variants for common use cases
export const BentoItemLarge = ({ children, theme, className, technical }: Omit<BentoItemProps, "variant">) => (
    <BentoItem variant="large" theme={theme} className={className} technical={technical}>{children}</BentoItem>
);

export const BentoItemTall = ({ children, theme, className, technical }: Omit<BentoItemProps, "variant">) => (
    <BentoItem variant="tall" theme={theme} className={className} technical={technical}>{children}</BentoItem>
);

export const BentoItemWide = ({ children, theme, className, technical }: Omit<BentoItemProps, "variant">) => (
    <BentoItem variant="wide" theme={theme} className={className} technical={technical}>{children}</BentoItem>
);

export const BentoItemFeatured = ({ children, theme, className, technical }: Omit<BentoItemProps, "variant">) => (
    <BentoItem variant="featured" theme={theme} className={className} technical={technical}>{children}</BentoItem>
);
