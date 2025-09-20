import type { ViewStyle } from "react-native"
import type { theme } from "@/theme"

export interface SpacerProps {
    size: keyof typeof theme.spacing

    direction?: "vertical" | "horizontal"
    style?: ViewStyle | ViewStyle[]
}
