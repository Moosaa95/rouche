import { View } from "react-native"
import { theme } from "@/theme"
import { SpacerProps } from "./types"

export const Spacer = ({ size, direction = "vertical", style }: SpacerProps) => {
    const spaceValue = theme.spacing[size]

    const spacerStyle = direction === "vertical" ? { height: spaceValue } : { width: spaceValue }

    return <View style={[spacerStyle, style]} />
}
