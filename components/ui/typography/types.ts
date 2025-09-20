import { theme } from "@/theme"
import type React from "react"
import type { TextStyle } from "react-native"


export type TypographyVariant =
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "body1"
    | "body2"
    | "caption"
    | "overline"
    | "button"
    | "link"

export type TypographyWeight = keyof typeof theme.typography.fontWeight
export type TypographyColor =
    | "primary"
    | "secondary"
    | "tertiary"
    | "inverse"
    | "success"
    | "error"
    | "warning"
    | "info"
export type TypographyAlign = "left" | "center" | "right" | "justify"

export interface TypographyProps {
    variant?: TypographyVariant
    weight?: TypographyWeight
    color?: TypographyColor
    align?: TypographyAlign
    children: React.ReactNode
    style?: TextStyle
    numberOfLines?: number
    ellipsizeMode?: "head" | "middle" | "tail" | "clip"
    onPress?: () => void
    disabled?: boolean
    underline?: boolean
    strikethrough?: boolean
    uppercase?: boolean
    lowercase?: boolean
    capitalize?: boolean
}

export interface TypographyVariantStyle {
    fontSize: number
    lineHeight: number
    fontWeight: TypographyWeight
    letterSpacing?: number
}
