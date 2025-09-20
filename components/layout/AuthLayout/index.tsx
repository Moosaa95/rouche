import { theme } from "@/theme";
import { scaleHeight } from "@/theme/scaling";
import { StyleSheet, View } from "react-native";
import { ScreenContainer } from "..";
import { AuthHeader } from "./AuthHeader";
import { AuthLayoutProps } from "./types";

export const AuthLayout: React.FC<AuthLayoutProps> = ({
    title,
    subtitle,
    showBackButton = false,
    onBackPress,
    children,
    stickyFooter = true,
    footerComponent,
    contentStyle,
    scrollable = false,
    keyboardAware = true,
}) => {
    return (
        <ScreenContainer
            scrollable={scrollable}
            keyboardAware={keyboardAware}
            paddingHorizontal={true}
            stickyFooter={stickyFooter}
            style={{ paddingTop: scaleHeight(40) }}
        >
            {/* Header */}
            <View style={styles.container}>
                <AuthHeader title={title} subtitle={subtitle} showBackButton={showBackButton} onBackPress={onBackPress} />
                {/* header */}
                {stickyFooter ? (
                    <>
                        <View style={styles.contentWithStickyFooter}>
                            {children}
                        </View>
                        {footerComponent && (
                            <View style={styles.stickyFooter}>
                                {footerComponent}
                            </View>
                        )}
                    </>
                ) : (
                    <>
                        {/* // <View style={[styles.content, contentStyle]}> */}
                        {children}
                        {footerComponent && (
                            <View style={styles.footerSpacing}>
                                {footerComponent}
                            </View>
                        )}
                    </>
                    // {/* </View> */}
                )}
            </View>
        </ScreenContainer>
    );
};



const styles = StyleSheet.create({
    container: {
        flex: 1,
        // justifyContent: "space-between",
    },
    content: {
    },
    footerSpacing: {
        marginTop: theme.spacing.lg,
        paddingTop: theme.spacing.lg,
    },
    contentWithStickyFooter: {
        flex: 1,
    },
    stickyFooter: {
        // paddingHorizontal: theme.spacing.lg,
        paddingTop: theme.spacing.md,
        paddingBottom: theme.spacing.lg,
        // backgroundColor: theme.colors.background.primary,
    },

})