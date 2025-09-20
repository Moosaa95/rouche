
import { theme } from "@/theme";
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScreenContainerProps } from "./types";
import { getSafeAreaEdges, getStatusBarHeight, shouldUseSafeArea } from "./utils";
import { MAIN_LAYOUT_HORIZONTAL_PADDING } from "@/constants/layout";

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
    children,
    style,
    contentStyle,
    backgroundColor,
    statusBarStyle,
    statusBarBackgroundColor,
    paddingHorizontal = true,
    paddingTop = false,
    paddingBottom = false,
    safeArea = true,
    edges,
    scrollable = false,
    keyboardAware = false,
    stickyFooter = false,
    testID,
}) => {


    const Container = shouldUseSafeArea(safeArea, edges) ? SafeAreaView : View
    const safeAreaEdges = getSafeAreaEdges(edges);
    // const ContentWrapper = scrollable ? ScrollView : View; // Replace with ScrollView if needed

    const innerContentStyles = [
        // styles.contentBase,
        paddingHorizontal && styles.paddingHorizontal,
        paddingTop && styles.paddingTop,
        paddingBottom && !stickyFooter && styles.paddingBottom,
        // keyboardAware && styles.keyboardAvoid,
        Platform.OS === "android" && !safeArea && styles.androidStatusBar,
        contentStyle
    ]

    const renderContent = () => {
        console.log("stickyFooter", stickyFooter);
        console.log("scrollable", scrollable);
        console.log("innerContentStyles", innerContentStyles);
        console.log("testid", testID);
        if (scrollable) {
            return (
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={[
                        styles.scrollContent,
                        innerContentStyles,
                        stickyFooter && styles.scrollWithStickyFooter
                    ]}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    bounces={true}
                    automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'}
                >
                    {children}
                </ScrollView>
            )
        }
        return <View
            style={[
                styles.nonScrollContent,
                innerContentStyles
            ]}
        >
            {children}
        </View>
    }

    const content = (
        <>
            <StatusBar
                barStyle={statusBarStyle || "dark-content"}
                backgroundColor={statusBarBackgroundColor || backgroundColor || theme.colors.background.primary}
                translucent={Platform.OS === "android"}
            />

            <Container
                style={[
                    styles.container,
                    { backgroundColor: backgroundColor || theme.colors.background.primary },
                    style,
                ]}
                edges={safeArea ? safeAreaEdges : []}
                testID={testID}
            >
                {renderContent()}
            </Container>
        </>
    )

    if (keyboardAware) {
        return (
            <KeyboardAvoidingView
                style={styles.keyboardAvoidingView}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : getStatusBarHeight()}
            >
                {content}
            </KeyboardAvoidingView>
        )
    }

    // const renderWithKeyboard = () => {
    //     if (!keyboardAware) return renderContent();

    //     return (
    //         <KeyboardAvoidingView
    //             style={styles.keyboardAvoid}
    //             behavior={Platform.OS === "ios" ? "padding" : "height"}
    //             keyboardVerticalOffset={getStatusBarHeight()}
    //         >
    //             {renderContent()}
    //         </KeyboardAvoidingView>
    //     )
    // }

    // return (
    //     <>
    //         <StatusBar
    //             barStyle={statusBarStyle || "dark-content"}
    //             backgroundColor={statusBarBackgroundColor || backgroundColor || theme.colors.background.primary}
    //             translucent={Platform.OS === "android"}
    //         />
    //         <Container
    //             style={[
    //                 styles.container,
    //                 { backgroundColor: backgroundColor || theme.colors.background.primary },
    //                 style
    //             ]}
    //             edges={safeArea ? safeAreaEdges : []}
    //             testID={testID}
    //         >
    //             {renderWithKeyboard()}
    //         </Container>
    //     </>
    // )

};


const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    keyboardAvoidingView: {
        flex: 1,

    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1, // This allows content to expand but also be scrollable
    },
    nonScrollContent: {
        flex: 1,
    },

    // contentBase: {
    //     //later
    // },
    // scrollContentWrapper: {
    //     flex: 1,
    // },
    // nonScrollContentWrapper: {
    //     flex: 1,
    // },
    paddingHorizontal: {
        paddingHorizontal: MAIN_LAYOUT_HORIZONTAL_PADDING,
    },
    paddingTop: {
        paddingTop: theme.spacing.lg,
    },
    paddingBottom: {
        paddingBottom: theme.spacing.lg,
    },
    androidStatusBar: {
        paddingTop: getStatusBarHeight(),
    },
    // keyboardAvoid: {
    //     flex: 1,
    // },
    // flexGrow: {
    //     flexGrow: 1,
    // },
    scrollWithStickyFooter: {
        // flexGrow: 1,
        paddingBottom: 0,
    },
})