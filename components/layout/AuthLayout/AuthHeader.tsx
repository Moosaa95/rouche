import { theme } from "@/theme"
import { Ionicons } from "@expo/vector-icons"
import type React from "react"
import { StyleSheet, TouchableOpacity, View } from "react-native"
import type { AuthHeaderProps } from "./types"

import { BodyText, Heading2 } from "@/components/ui/typography"
import { moderateScale, scaleHeight } from "@/theme/scaling"

export const AuthHeader: React.FC<AuthHeaderProps> = ({ title, subtitle, showBackButton = false, onBackPress }) => {
    return (
        <View style={styles.container}>
            {showBackButton && (
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={onBackPress}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
                </TouchableOpacity>
            )}

            <View style={[styles.titleContainer, showBackButton && styles.titleWithBack]}>
                <Heading2 color="primary" weight="bold" style={styles.title}>
                    {title}
                </Heading2>

                {subtitle && (
                    <BodyText color="secondary" style={styles.subtitle}>
                        {subtitle}
                    </BodyText>
                )}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingTop: theme.spacing.lg,
        paddingBottom: scaleHeight(32),
    },
    backButton: {
        alignSelf: "flex-start",
        marginBottom: theme.spacing.md,
        padding: theme.spacing.xs,
        marginLeft: -theme.spacing.xs,
    },
    titleContainer: {
        alignItems: "flex-start",
    },
    titleWithBack: {

    },
    title: {
        marginBottom: theme.spacing.xs,
        fontSize: moderateScale(28),
        fontWeight: "500"
    },
    subtitle: {
        lineHeight: 22,
    },
})
