import {useId} from "react";

export type ExampleCover = "afterglow" | "low-tide" | "northbound" | "neon-rain" | "paper-lanterns";

export const EXAMPLE_COVER_HUES: Record<ExampleCover, number> = {
    afterglow: 350,
    "low-tide": 235,
    northbound: 170,
    "neon-rain": 320,
    "paper-lanterns": 55,
};

const COVER_DRAWINGS: Record<ExampleCover, (props: {idPrefix: string}) => React.ReactNode> = {
    afterglow: AfterglowDrawing,
    "low-tide": LowTideDrawing,
    northbound: NorthboundDrawing,
    "neon-rain": NeonRainDrawing,
    "paper-lanterns": PaperLanternsDrawing,
};

// Drawn art, so marketing pages need no licensed covers
export default function ExampleCoverArt({cover, className}: {cover: ExampleCover; className?: string}) {
    // useId returns characters that break url(#id) references
    const idPrefix = `cover${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
    const Drawing = COVER_DRAWINGS[cover];

    return (
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
            <Drawing idPrefix={idPrefix} />
            <filter id={`${idPrefix}-grain`}>
                <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" stitchTiles="stitch" />
                <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0" />
            </filter>
            <rect
                width="100"
                height="100"
                filter={`url(#${idPrefix}-grain)`}
                opacity="0.22"
                style={{mixBlendMode: "overlay"}}
            />
        </svg>
    );
}

const SUN_STRIPES = [
    {y: 45, height: 0.8},
    {y: 49, height: 1.2},
    {y: 52.5, height: 1.6},
    {y: 56, height: 2},
    {y: 59.5, height: 2.4},
];
const GRID_ROWS_Y = [64, 66.5, 70, 75, 82, 92];
const GRID_COLUMNS_X = [-70, -40, -10, 20, 50, 80, 110, 140, 170];

function AfterglowDrawing({idPrefix}: {idPrefix: string}) {
    return (
        <>
            <defs>
                <linearGradient id={`${idPrefix}-sky`} x2="0" y2="1">
                    <stop offset="0" stopColor="oklch(0.2 0.08 295)" />
                    <stop offset="0.45" stopColor="oklch(0.38 0.17 335)" />
                    <stop offset="0.62" stopColor="oklch(0.66 0.19 25)" />
                </linearGradient>
                <linearGradient id={`${idPrefix}-sun`} x2="0" y2="1">
                    <stop offset="0" stopColor="oklch(0.94 0.14 95)" />
                    <stop offset="1" stopColor="oklch(0.66 0.25 355)" />
                </linearGradient>
                <radialGradient id={`${idPrefix}-glow`}>
                    <stop offset="0" stopColor="oklch(0.75 0.2 10 / 0.6)" />
                    <stop offset="1" stopColor="oklch(0.75 0.2 10 / 0)" />
                </radialGradient>
                <mask id={`${idPrefix}-stripes`}>
                    <rect width="100" height="100" fill="white" />
                    {SUN_STRIPES.map(stripe => (
                        <rect key={stripe.y} y={stripe.y} width="100" height={stripe.height} fill="black" />
                    ))}
                </mask>
            </defs>
            <rect width="100" height="100" fill={`url(#${idPrefix}-sky)`} />
            <circle cx="50" cy="50" r="40" fill={`url(#${idPrefix}-glow)`} />
            <circle cx="50" cy="47" r="22" fill={`url(#${idPrefix}-sun)`} mask={`url(#${idPrefix}-stripes)`} />
            <rect y="62" width="100" height="38" fill="oklch(0.15 0.06 300)" />
            <g stroke="oklch(0.72 0.22 345 / 0.75)" strokeWidth="0.5">
                {GRID_ROWS_Y.map(y => (
                    <line key={y} x1="0" y1={y} x2="100" y2={y} />
                ))}
                {GRID_COLUMNS_X.map(x => (
                    <line key={x} x1="50" y1="62" x2={x} y2="100" />
                ))}
            </g>
        </>
    );
}

function LowTideDrawing({idPrefix}: {idPrefix: string}) {
    return (
        <>
            <defs>
                <linearGradient id={`${idPrefix}-sky`} x2="0" y2="1">
                    <stop offset="0" stopColor="oklch(0.18 0.05 265)" />
                    <stop offset="0.6" stopColor="oklch(0.42 0.1 225)" />
                </linearGradient>
                <radialGradient id={`${idPrefix}-moon-glow`}>
                    <stop offset="0" stopColor="oklch(0.95 0.04 90 / 0.35)" />
                    <stop offset="1" stopColor="oklch(0.95 0.04 90 / 0)" />
                </radialGradient>
            </defs>
            <rect width="100" height="100" fill={`url(#${idPrefix}-sky)`} />
            <circle cx="64" cy="28" r="22" fill={`url(#${idPrefix}-moon-glow)`} />
            <circle cx="64" cy="28" r="8.5" fill="oklch(0.95 0.03 90)" />
            <path d="M0 56 C 15 50, 30 62, 50 56 S 85 50, 100 56 V100 H0Z" fill="oklch(0.52 0.11 215)" />
            <g fill="oklch(0.95 0.03 90 / 0.55)">
                <rect x="58" y="59" width="12" height="0.8" rx="0.4" />
                <rect x="60" y="62" width="8" height="0.7" rx="0.35" />
                <rect x="62" y="64.6" width="4" height="0.6" rx="0.3" />
            </g>
            <path d="M0 67 C 18 60, 32 73, 52 66 S 84 61, 100 67 V100 H0Z" fill="oklch(0.41 0.1 225)" />
            <path d="M0 77 C 14 71, 34 83, 54 76 S 86 71, 100 77 V100 H0Z" fill="oklch(0.31 0.08 235)" />
            <path d="M0 88 C 20 82, 36 93, 56 87 S 88 83, 100 88 V100 H0Z" fill="oklch(0.22 0.06 250)" />
        </>
    );
}

const PINES = [
    {x: 6, y: 80, height: 15},
    {x: 13, y: 78, height: 11},
    {x: 19, y: 79, height: 17},
    {x: 72, y: 77, height: 13},
    {x: 79, y: 78, height: 18},
    {x: 86, y: 76, height: 12},
    {x: 93, y: 75, height: 16},
];

function NorthboundDrawing({idPrefix}: {idPrefix: string}) {
    return (
        <>
            <defs>
                <linearGradient id={`${idPrefix}-sky`} x2="0" y2="1">
                    <stop offset="0" stopColor="oklch(0.32 0.07 205)" />
                    <stop offset="0.58" stopColor="oklch(0.83 0.09 75)" />
                </linearGradient>
            </defs>
            <rect width="100" height="100" fill={`url(#${idPrefix}-sky)`} />
            <circle cx="38" cy="47" r="7" fill="oklch(0.96 0.07 90)" />
            <path d="M0 56 L14 47 L26 53 L40 42 L56 52 L70 45 L84 51 L100 44 V100 H0Z" fill="oklch(0.56 0.06 190)" />
            <path d="M0 67 L12 60 L28 67 L44 57 L60 66 L76 58 L100 66 V100 H0Z" fill="oklch(0.41 0.06 178)" />
            <path d="M0 80 C 20 74, 40 82, 60 76 S 90 77, 100 73 V100 H0Z" fill="oklch(0.25 0.05 165)" />
            <g fill="oklch(0.25 0.05 165)">
                {PINES.map(pine => (
                    <path
                        key={pine.x}
                        d={`M${pine.x - 3.2} ${pine.y} L${pine.x} ${pine.y - pine.height} L${pine.x + 3.2} ${pine.y}Z`}
                    />
                ))}
            </g>
        </>
    );
}

const RAIN_STREAKS = [
    {x: 8, y: 6, length: 22, hue: 330},
    {x: 17, y: 40, length: 30, hue: 210},
    {x: 26, y: 12, length: 18, hue: 330},
    {x: 34, y: 58, length: 26, hue: 330},
    {x: 43, y: 2, length: 24, hue: 210},
    {x: 55, y: 64, length: 20, hue: 210},
    {x: 63, y: 18, length: 28, hue: 330},
    {x: 71, y: 50, length: 34, hue: 210},
    {x: 80, y: 8, length: 20, hue: 330},
    {x: 89, y: 36, length: 26, hue: 330},
    {x: 95, y: 70, length: 18, hue: 210},
];

function NeonRainDrawing({idPrefix}: {idPrefix: string}) {
    return (
        <>
            <defs>
                <radialGradient id={`${idPrefix}-haze`} cy="0.55">
                    <stop offset="0" stopColor="oklch(0.4 0.17 320)" />
                    <stop offset="1" stopColor="oklch(0.13 0.04 290)" />
                </radialGradient>
                <filter id={`${idPrefix}-blur`}>
                    <feGaussianBlur stdDeviation="2.2" />
                </filter>
            </defs>
            <rect width="100" height="100" fill={`url(#${idPrefix}-haze)`} />
            <g strokeLinecap="round" strokeWidth="0.7">
                {RAIN_STREAKS.map(streak => (
                    <line
                        key={streak.x}
                        x1={streak.x}
                        y1={streak.y}
                        x2={streak.x - 3}
                        y2={streak.y + streak.length}
                        stroke={`oklch(0.8 0.15 ${streak.hue} / 0.55)`}
                    />
                ))}
            </g>
            <circle
                cx="50"
                cy="52"
                r="21"
                fill="none"
                stroke="oklch(0.72 0.25 345)"
                strokeWidth="4"
                filter={`url(#${idPrefix}-blur)`}
            />
            <circle cx="50" cy="52" r="21" fill="none" stroke="oklch(0.9 0.12 345)" strokeWidth="1.6" />
            <rect y="84" width="100" height="16" fill="oklch(0.1 0.03 290 / 0.7)" />
            <ellipse
                cx="50"
                cy="88"
                rx="16"
                ry="1.6"
                fill="oklch(0.72 0.25 345 / 0.6)"
                filter={`url(#${idPrefix}-blur)`}
            />
        </>
    );
}

const LANTERNS = [
    {x: 14, y: 26, size: 5.5},
    {x: 32, y: 32, size: 7},
    {x: 50, y: 34, size: 6},
    {x: 68, y: 31, size: 7.5},
    {x: 86, y: 24, size: 5},
];
const BOKEH = [
    {x: 20, y: 70, radius: 9, opacity: 0.35},
    {x: 46, y: 80, radius: 6, opacity: 0.3},
    {x: 74, y: 66, radius: 11, opacity: 0.28},
    {x: 88, y: 86, radius: 7, opacity: 0.32},
    {x: 8, y: 92, radius: 5, opacity: 0.25},
];

function PaperLanternsDrawing({idPrefix}: {idPrefix: string}) {
    return (
        <>
            <defs>
                <linearGradient id={`${idPrefix}-night`} x2="0" y2="1">
                    <stop offset="0" stopColor="oklch(0.2 0.05 25)" />
                    <stop offset="1" stopColor="oklch(0.33 0.09 45)" />
                </linearGradient>
                <radialGradient id={`${idPrefix}-lantern`}>
                    <stop offset="0" stopColor="oklch(0.95 0.12 90)" />
                    <stop offset="0.55" stopColor="oklch(0.78 0.18 55)" />
                    <stop offset="1" stopColor="oklch(0.6 0.2 35)" />
                </radialGradient>
                <radialGradient id={`${idPrefix}-halo`}>
                    <stop offset="0" stopColor="oklch(0.8 0.17 65 / 0.5)" />
                    <stop offset="1" stopColor="oklch(0.8 0.17 65 / 0)" />
                </radialGradient>
                <filter id={`${idPrefix}-blur`}>
                    <feGaussianBlur stdDeviation="1.8" />
                </filter>
            </defs>
            <rect width="100" height="100" fill={`url(#${idPrefix}-night)`} />
            <g fill="oklch(0.85 0.15 70)" filter={`url(#${idPrefix}-blur)`}>
                {BOKEH.map(light => (
                    <circle key={light.x} cx={light.x} cy={light.y} r={light.radius} opacity={light.opacity} />
                ))}
            </g>
            <path d="M-5 18 Q 50 44 105 16" fill="none" stroke="oklch(0.15 0.03 30)" strokeWidth="0.6" />
            {LANTERNS.map(lantern => (
                <g key={lantern.x}>
                    <circle
                        cx={lantern.x}
                        cy={lantern.y + lantern.size}
                        r={lantern.size * 2.6}
                        fill={`url(#${idPrefix}-halo)`}
                    />
                    <line
                        x1={lantern.x}
                        y1={lantern.y - 3}
                        x2={lantern.x}
                        y2={lantern.y}
                        stroke="oklch(0.15 0.03 30)"
                        strokeWidth="0.5"
                    />
                    <ellipse
                        cx={lantern.x}
                        cy={lantern.y + lantern.size}
                        rx={lantern.size * 0.85}
                        ry={lantern.size}
                        fill={`url(#${idPrefix}-lantern)`}
                    />
                </g>
            ))}
        </>
    );
}
