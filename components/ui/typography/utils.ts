import { theme } from "@/theme"
import type { TextStyle } from "react-native"
import { TypographyWeight } from "./types"


export const getFontFamily = (weight: TypographyWeight): string => {
    switch (weight) {
        case "bold":
            return theme.typography.fontFamily.nunito.bold || ""
        case "medium":
        case "semibold":
            return theme.typography.fontFamily.nunito.semiBold || ""
        default:
            return theme.typography.fontFamily.nunito.regular || ""
    }
}

export const getTextTransform = (
    uppercase?: boolean,
    lowercase?: boolean,
    capitalize?: boolean,
): TextStyle["textTransform"] => {
    if (uppercase) return "uppercase"
    if (lowercase) return "lowercase"
    if (capitalize) return "capitalize"
    return "none"
}

export const getTextDecorationLine = (
    underline?: boolean,
    strikethrough?: boolean,
): TextStyle["textDecorationLine"] => {
    if (underline && strikethrough) return "underline line-through"
    if (underline) return "underline"
    if (strikethrough) return "line-through"
    return "none"
}
