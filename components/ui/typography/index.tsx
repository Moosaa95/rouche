import { theme } from "@/theme"
import React from "react"
import { StyleSheet, Text, TouchableOpacity } from "react-native"
import { TYPOGRAPHY_COLORS, TYPOGRAPHY_VARIANTS } from "./constants"
import { TypographyProps } from "./types"
import { getFontFamily, getTextDecorationLine, getTextTransform } from "./utils"


export const Typography = ({
    variant = "body1",
    weight,
    color = "primary",
    align = "left",
    children,
    style,
    numberOfLines,
    ellipsizeMode = "tail",
    onPress,
    disabled = false,
    underline = false,
    strikethrough = false,
    uppercase = false,
    lowercase = false,
    capitalize = false,
    ...props
}: TypographyProps) => {
    const variantStyle = TYPOGRAPHY_VARIANTS[variant]
    const finalWeight = weight || variantStyle.fontWeight

    const textStyle = [
        styles.base,
        {
            fontSize: variantStyle.fontSize,
            lineHeight: variantStyle.lineHeight,
            fontWeight: theme.typography.fontWeight[finalWeight],
            fontFamily: getFontFamily(finalWeight),
            color: TYPOGRAPHY_COLORS[color],
            textAlign: align,
            letterSpacing: variantStyle.letterSpacing || 0,
            textTransform: getTextTransform(uppercase, lowercase, capitalize),
            textDecorationLine: getTextDecorationLine(underline, strikethrough),
        },
        disabled && styles.disabled,
        onPress && styles.pressable,
        style,
    ]

    if (onPress) {
        return (
            <TouchableOpacity onPress={onPress} disabled={disabled} activeOpacity={0.7}>
                <Text style={textStyle} numberOfLines={numberOfLines} ellipsizeMode={ellipsizeMode} {...props}>
                    {children}
                </Text>
            </TouchableOpacity>
        )
    }

    return (
        <Text style={textStyle} numberOfLines={numberOfLines} ellipsizeMode={ellipsizeMode} {...props}>
            {children}
        </Text>
    )
}

const styles = StyleSheet.create({
    base: {
        includeFontPadding: false,
        textAlignVertical: "center",
    },
    disabled: {
        opacity: 0.5,
    },
    pressable: {

    },
})

// Export convenience components for common use cases
export const Heading1: React.FC<Omit<TypographyProps, "variant">> = (props) => <Typography variant="h1" {...props} />

export const Heading2: React.FC<Omit<TypographyProps, "variant">> = (props) => <Typography variant="h2" {...props} />

export const Heading3: React.FC<Omit<TypographyProps, "variant">> = (props) => <Typography variant="h3" {...props} />

export const Heading4: React.FC<Omit<TypographyProps, "variant">> = (props) => <Typography variant="h4" {...props} />

export const Heading5: React.FC<Omit<TypographyProps, "variant">> = (props) => <Typography variant="h5" {...props} />

export const Heading6: React.FC<Omit<TypographyProps, "variant">> = (props) => <Typography variant="h6" {...props} />

export const BodyText: React.FC<Omit<TypographyProps, "variant">> = (props) => <Typography variant="body1" {...props} />

export const SmallText: React.FC<Omit<TypographyProps, "variant">> = (props) => (
    <Typography variant="body2" {...props} />
)

export const Caption: React.FC<Omit<TypographyProps, "variant">> = (props) => (
    <Typography variant="caption" {...props} />
)

export const Overline: React.FC<Omit<TypographyProps, "variant">> = (props) => (
    <Typography variant="overline" {...props} />
)

export const ButtonText: React.FC<Omit<TypographyProps, "variant">> = (props) => (
    <Typography variant="button" {...props} />
)

export const LinkText: React.FC<Omit<TypographyProps, "variant">> = (props) => (
    <Typography variant="link" color="info" underline {...props} />
)