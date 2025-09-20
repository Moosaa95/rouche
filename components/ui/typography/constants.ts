
import { theme } from "@/theme"
import { TypographyColor, TypographyVariant, TypographyVariantStyle } from "./types"


export const TYPOGRAPHY_VARIANTS: Record<TypographyVariant, TypographyVariantStyle> = {
    h1: {
        fontSize: theme.typography.fontSize["4xl"],
        lineHeight: theme.typography.lineHeight["4xl"],
        fontWeight: "bold",
        letterSpacing: -0.5,
    },
    h2: {
        fontSize: theme.typography.fontSize["3xl"],
        lineHeight: theme.typography.lineHeight["3xl"],
        fontWeight: "bold",
        letterSpacing: -0.25,
    },
    h3: {
        fontSize: theme.typography.fontSize["2xl"],
        lineHeight: theme.typography.lineHeight["2xl"],
        fontWeight: "semibold",
    },
    h4: {
        fontSize: theme.typography.fontSize.xl,
        lineHeight: theme.typography.lineHeight.xl,
        fontWeight: "semibold",
    },
    h5: {
        fontSize: theme.typography.fontSize.lg,
        lineHeight: theme.typography.lineHeight.lg,
        fontWeight: "medium",
    },
    h6: {
        fontSize: theme.typography.fontSize.base,
        lineHeight: theme.typography.lineHeight.base,
        fontWeight: "medium",
    },
    body1: {
        fontSize: theme.typography.fontSize.base,
        lineHeight: theme.typography.lineHeight.base,
        fontWeight: "normal",
    },
    body2: {
        fontSize: theme.typography.fontSize.sm,
        lineHeight: theme.typography.lineHeight.sm,
        fontWeight: "normal",
    },
    caption: {
        fontSize: theme.typography.fontSize.xs,
        lineHeight: theme.typography.lineHeight.xs,
        fontWeight: "normal",
    },
    overline: {
        fontSize: theme.typography.fontSize.xs,
        lineHeight: theme.typography.lineHeight.xs,
        fontWeight: "medium",
        letterSpacing: 1,
    },
    button: {
        fontSize: theme.typography.fontSize.base,
        lineHeight: theme.typography.lineHeight.base,
        fontWeight: "medium",
        letterSpacing: 0.5,
    },
    link: {
        fontSize: theme.typography.fontSize.sm,
        lineHeight: theme.typography.lineHeight.sm,
        fontWeight: "medium",
        letterSpacing: 0.1,
    },
}

export const TYPOGRAPHY_COLORS: Record<TypographyColor, string> = {
    primary: theme.colors.text.primary,
    secondary: theme.colors.text.secondary,
    tertiary: theme.colors.text.tertiary,
    inverse: theme.colors.text.inverse,
    success: theme.colors.semantic.success,
    error: theme.colors.semantic.error,
    warning: theme.colors.semantic.warning,
    info: theme.colors.semantic.info,
}
