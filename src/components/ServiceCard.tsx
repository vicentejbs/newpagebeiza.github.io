import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  items?: string[];
  theme?: "electric" | "copper" | "neutral";
  variant?: "default" | "protagonist" | "technical" | "compact";
  className?: string;
}

export const ServiceCard = ({
  icon: Icon,
  title,
  description,
  items = [],
  theme = "neutral",
  variant = "default",
  className,
}: ServiceCardProps) => {
  const themeConfig = {
    electric: {
      iconBg: "bg-primary/10 group-hover:bg-primary/20",
      iconColor: "text-primary",
      borderHover: "hover:border-primary/50",
      glow: "group-hover:shadow-glow-electric-sm",
      accent: "bg-primary",
      accentLine: "border-l-primary",
    },
    copper: {
      iconBg: "bg-secondary/10 group-hover:bg-secondary/20",
      iconColor: "text-secondary",
      borderHover: "hover:border-secondary/50",
      glow: "group-hover:shadow-glow-copper-sm",
      accent: "bg-secondary",
      accentLine: "border-l-secondary",
    },
    neutral: {
      iconBg: "bg-muted group-hover:bg-muted/80",
      iconColor: "text-foreground",
      borderHover: "hover:border-foreground/30",
      glow: "",
      accent: "bg-foreground",
      accentLine: "border-l-foreground/50",
    },
  };

  const config = themeConfig[theme];

  // Protagonist variant - larger, more impactful
  if (variant === "protagonist") {
    return (
      <div
        className={cn(
          "group relative overflow-hidden",
          "bg-card/80 backdrop-blur-sm p-8",
          "border border-border/30",
          "transition-all duration-500 ease-out",
          "hover:-translate-y-2",
          config.borderHover,
          config.glow,
          className
        )}
        style={{
          clipPath: "polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%)"
        }}
      >
        {/* Chaflán corner accent */}
        <div
          className={cn(
            "absolute top-0 right-0 w-[42px] h-[42px]",
            theme === "electric"
              ? "bg-gradient-to-bl from-primary/30 to-transparent"
              : theme === "copper"
                ? "bg-gradient-to-bl from-secondary/30 to-transparent"
                : "bg-gradient-to-bl from-foreground/10 to-transparent"
          )}
        />

        {/* Top Accent Line */}
        <div
          className={cn(
            "absolute top-0 left-0 h-1 w-full",
            "transform origin-left scale-x-0 group-hover:scale-x-100",
            "transition-transform duration-700 ease-out",
            config.accent
          )}
        />

        {/* Icon Container - larger for protagonist */}
        <div
          className={cn(
            "inline-flex items-center justify-center",
            "w-16 h-16 rounded-sm mb-6",
            "transition-all duration-300",
            config.iconBg
          )}
        >
          <Icon className={cn("h-8 w-8 transition-transform duration-300 group-hover:scale-110", config.iconColor)} />
        </div>

        {/* Title */}
        <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-foreground transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-base text-muted-foreground mb-6 leading-relaxed">
          {description}
        </p>

        {/* Items List - with line connectors */}
        {items.length > 0 && (
          <ul className="space-y-3 border-l-2 border-border/30 pl-4">
            {items.map((item, index) => (
              <li
                key={index}
                className={cn(
                  "relative flex items-center gap-3 text-sm",
                  "text-muted-foreground group-hover:text-foreground/90 transition-colors"
                )}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {/* Connector dot */}
                <span className={cn(
                  "absolute -left-[21px] w-2.5 h-2.5 rounded-full flex-shrink-0 border-2 bg-card",
                  theme === "electric" ? "border-primary" : theme === "copper" ? "border-secondary" : "border-foreground/50"
                )} />
                {item}
              </li>
            ))}
          </ul>
        )}

        {/* Background glow effect */}
        <div
          className={cn(
            "absolute bottom-0 right-0 w-48 h-48",
            "opacity-0 group-hover:opacity-100",
            "transition-opacity duration-700",
            "pointer-events-none",
            theme === "electric" && "bg-gradient-to-tl from-primary/15 to-transparent",
            theme === "copper" && "bg-gradient-to-tl from-secondary/15 to-transparent"
          )}
        />
      </div>
    );
  }

  // Technical variant - with chaflán and code label
  if (variant === "technical") {
    return (
      <div
        className={cn(
          "card-technical group p-6",
          theme === "copper" && "card-technical-copper",
          className
        )}
      >
        {/* Code label */}
        <span className="absolute top-2 right-8 font-mono text-[10px] text-muted-foreground/40 uppercase tracking-wider">
          {theme === "electric" ? "ELEC" : theme === "copper" ? "GAS" : "SVC"}
        </span>

        {/* Icon Container */}
        <div
          className={cn(
            "inline-flex items-center justify-center",
            "w-12 h-12 rounded-sm mb-4",
            "transition-all duration-300",
            config.iconBg
          )}
        >
          <Icon className={cn("h-6 w-6 transition-transform duration-300 group-hover:scale-110", config.iconColor)} />
        </div>

        {/* Title */}
        <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-foreground transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>

        {/* Items List */}
        {items.length > 0 && (
          <ul className="space-y-2">
            {items.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", config.accent)} />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  // Compact variant - minimal, for dense layouts
  if (variant === "compact") {
    return (
      <div
        className={cn(
          "group relative p-4",
          "border-l-4",
          config.accentLine,
          "bg-card/30 hover:bg-card/50",
          "transition-all duration-300",
          className
        )}
      >
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className={cn(
            "flex-shrink-0 p-2 rounded-sm",
            "transition-all duration-300",
            config.iconBg
          )}>
            <Icon className={cn("h-5 w-5", config.iconColor)} />
          </div>

          <div className="flex-1 min-w-0">
            {/* Title */}
            <h3 className="font-heading font-semibold text-foreground text-sm mb-1">
              {title}
            </h3>
            {/* Description */}
            <p className="text-xs text-muted-foreground line-clamp-2">
              {description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Default variant (original style, slightly refined)
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-sm",
        "bg-card border border-border/50 p-6",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1",
        config.borderHover,
        config.glow,
        className
      )}
    >
      {/* Top Accent Line */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-0.5",
          "transform origin-left scale-x-0 group-hover:scale-x-100",
          "transition-transform duration-500 ease-out",
          config.accent
        )}
      />

      {/* Icon Container */}
      <div
        className={cn(
          "inline-flex items-center justify-center",
          "w-12 h-12 rounded-sm mb-4",
          "transition-all duration-300",
          config.iconBg
        )}
      >
        <Icon className={cn("h-6 w-6 transition-transform duration-300 group-hover:scale-110", config.iconColor)} />
      </div>

      {/* Title */}
      <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-foreground transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
        {description}
      </p>

      {/* Items List */}
      {items.length > 0 && (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={index}
              className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", config.accent)} />
              {item}
            </li>
          ))}
        </ul>
      )}

      {/* Hover Gradient Overlay */}
      <div
        className={cn(
          "absolute bottom-0 right-0 w-32 h-32",
          "opacity-0 group-hover:opacity-100",
          "transition-opacity duration-500",
          "pointer-events-none",
          theme === "electric" && "bg-gradient-to-tl from-primary/10 to-transparent",
          theme === "copper" && "bg-gradient-to-tl from-secondary/10 to-transparent"
        )}
      />
    </div>
  );
};
