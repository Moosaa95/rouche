import { theme } from "@/theme";
import { ScreenVariant } from "./types";

export const SCREEN_VARIANTS: Record<string, ScreenVariant> = {
    default: {
        backgroundColor: theme.colors.background.primary,
        statusBarStyle: "dark-content",
        statusBarBackgroundColor: theme.colors.background.secondary,
    },
    secondary: {
        backgroundColor: theme.colors.background.secondary,
        statusBarStyle: "dark-content",
    },
    dark: {
        backgroundColor: theme.colors.gray[900],
        statusBarStyle: "light-content",
        statusBarBackgroundColor: theme.colors.gray[900],
    },
    primary: {
        backgroundColor: theme.colors.primary[500],
        statusBarStyle: "light-content",
        statusBarBackgroundColor: theme.colors.primary[600],
    },
    transparent: {
        backgroundColor: "transparent",
        statusBarStyle: "light-content",
    },
}