// spacing.ts

export const Spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
    xxxxl: 80,
} as const

export const BorderRadius = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
} as const

export const FontSize = {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    xxxxl: 40,
    display: 48,
} as const

export const FontWeight = {
    light: "300" as const,
    normal: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
    extrabold: "800" as const,
    black: "900" as const,
} as const

export const LineHeight = {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    xxl: 40,
    xxxl: 48,
} as const

export const ZIndex = {
    background: -1,
    base: 0,
    dropdown: 10,
    sticky: 100,
    overlay: 200,
    modal: 1000,
    toast: 1100,
    tooltip: 1200,
} as const

export const Elevation = {
    none: 0,
    sm: 2,
    md: 4,
    lg: 8,
    xl: 16,
} as const

export const Opacity = {
    disabled: 0.4,
    overlay: 0.5,
    high: 0.8,
    full: 1,
} as const

export const Duration = {
    instant: 0,
    fast: 150,
    normal: 300,
    slow: 500,
    slower: 800,
} as const

export const IconSize = {
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
} as const

export const Breakpoints = {
    mobile: 0,
    tablet: 768,
    desktop: 1024,
    largeDesktop: 1440,
} as const
