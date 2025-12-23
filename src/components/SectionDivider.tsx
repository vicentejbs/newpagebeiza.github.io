import { cn } from "@/lib/utils";

interface SectionDividerProps {
    variant?: "curve" | "diagonal" | "blueprint" | "wave";
    theme?: "electric" | "copper" | "neutral";
    flip?: boolean;
    className?: string;
}

export const SectionDivider = ({
    variant = "curve",
    theme = "electric",
    flip = false,
    className,
}: SectionDividerProps) => {
    const themeColors = {
        electric: {
            primary: "hsl(var(--primary))",
            secondary: "hsl(var(--primary) / 0.3)",
            fill: "hsl(var(--background))",
        },
        copper: {
            primary: "hsl(var(--secondary))",
            secondary: "hsl(var(--secondary) / 0.3)",
            fill: "hsl(var(--background))",
        },
        neutral: {
            primary: "hsl(var(--border))",
            secondary: "hsl(var(--border) / 0.3)",
            fill: "hsl(var(--background))",
        },
    };

    const colors = themeColors[theme];

    const variants = {
        curve: (
            <svg
                viewBox="0 0 1440 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={cn("w-full h-16 md:h-24", flip && "rotate-180")}
                preserveAspectRatio="none"
            >
                <path
                    d="M0 100V60C240 20 480 0 720 0C960 0 1200 20 1440 60V100H0Z"
                    fill={colors.fill}
                />
                <path
                    d="M0 60C240 20 480 0 720 0C960 0 1200 20 1440 60"
                    stroke={colors.primary}
                    strokeWidth="2"
                    fill="none"
                    className="animate-draw-line"
                    style={{ strokeDasharray: 2000, strokeDashoffset: 0 }}
                />
                {/* Decorative dots */}
                <circle cx="360" cy="30" r="4" fill={colors.primary} opacity="0.6" />
                <circle cx="720" cy="5" r="6" fill={colors.primary} opacity="0.8" />
                <circle cx="1080" cy="30" r="4" fill={colors.primary} opacity="0.6" />
            </svg>
        ),

        diagonal: (
            <svg
                viewBox="0 0 1440 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={cn("w-full h-12 md:h-20", flip && "rotate-180")}
                preserveAspectRatio="none"
            >
                <polygon points="0,80 1440,0 1440,80" fill={colors.fill} />
                <line
                    x1="0"
                    y1="80"
                    x2="1440"
                    y2="0"
                    stroke={colors.primary}
                    strokeWidth="2"
                />
                {/* Technical marks */}
                <line
                    x1="200"
                    y1="69"
                    x2="200"
                    y2="59"
                    stroke={colors.secondary}
                    strokeWidth="1"
                />
                <line
                    x1="400"
                    y1="58"
                    x2="400"
                    y2="48"
                    stroke={colors.secondary}
                    strokeWidth="1"
                />
                <line
                    x1="600"
                    y1="47"
                    x2="600"
                    y2="37"
                    stroke={colors.secondary}
                    strokeWidth="1"
                />
                <line
                    x1="800"
                    y1="36"
                    x2="800"
                    y2="26"
                    stroke={colors.secondary}
                    strokeWidth="1"
                />
                <line
                    x1="1000"
                    y1="25"
                    x2="1000"
                    y2="15"
                    stroke={colors.secondary}
                    strokeWidth="1"
                />
                <line
                    x1="1200"
                    y1="14"
                    x2="1200"
                    y2="4"
                    stroke={colors.secondary}
                    strokeWidth="1"
                />
            </svg>
        ),

        blueprint: (
            <svg
                viewBox="0 0 1440 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={cn("w-full h-10 md:h-16", flip && "rotate-180")}
                preserveAspectRatio="none"
            >
                <rect width="1440" height="60" fill={colors.fill} />
                {/* Main horizontal line */}
                <line
                    x1="0"
                    y1="30"
                    x2="1440"
                    y2="30"
                    stroke={colors.primary}
                    strokeWidth="1"
                    opacity="0.5"
                />
                {/* Tick marks */}
                {[...Array(15)].map((_, i) => (
                    <g key={i}>
                        <line
                            x1={96 * (i + 1)}
                            y1="20"
                            x2={96 * (i + 1)}
                            y2="40"
                            stroke={colors.secondary}
                            strokeWidth="1"
                        />
                        {i % 3 === 0 && (
                            <circle
                                cx={96 * (i + 1)}
                                cy="30"
                                r="3"
                                fill={colors.primary}
                                opacity="0.6"
                            />
                        )}
                    </g>
                ))}
                {/* Corner brackets */}
                <path
                    d="M20 10 L10 10 L10 20"
                    stroke={colors.primary}
                    strokeWidth="2"
                    fill="none"
                />
                <path
                    d="M1420 10 L1430 10 L1430 20"
                    stroke={colors.primary}
                    strokeWidth="2"
                    fill="none"
                />
                <path
                    d="M20 50 L10 50 L10 40"
                    stroke={colors.primary}
                    strokeWidth="2"
                    fill="none"
                />
                <path
                    d="M1420 50 L1430 50 L1430 40"
                    stroke={colors.primary}
                    strokeWidth="2"
                    fill="none"
                />
            </svg>
        ),

        wave: (
            <svg
                viewBox="0 0 1440 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={cn("w-full h-12 md:h-20", flip && "rotate-180")}
                preserveAspectRatio="none"
            >
                <path
                    d="M0 80V40C180 60 360 20 540 40C720 60 900 20 1080 40C1260 60 1440 20 1440 40V80H0Z"
                    fill={colors.fill}
                />
                <path
                    d="M0 40C180 60 360 20 540 40C720 60 900 20 1080 40C1260 60 1440 20 1440 40"
                    stroke={colors.primary}
                    strokeWidth="2"
                    fill="none"
                />
                {/* Flow indicators for gas/fluid theme */}
                <circle cx="270" cy="50" r="3" fill={colors.primary} opacity="0.4">
                    <animate
                        attributeName="cx"
                        values="270;810;1350;270"
                        dur="8s"
                        repeatCount="indefinite"
                    />
                </circle>
                <circle cx="540" cy="40" r="2" fill={colors.primary} opacity="0.3">
                    <animate
                        attributeName="cx"
                        values="540;1080;180;540"
                        dur="10s"
                        repeatCount="indefinite"
                    />
                </circle>
            </svg>
        ),
    };

    return (
        <div
            className={cn(
                "w-full overflow-hidden -my-px relative select-none pointer-events-none",
                className
            )}
            aria-hidden="true"
        >
            {variants[variant]}
        </div>
    );
};
