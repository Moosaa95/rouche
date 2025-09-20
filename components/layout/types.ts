import type { ViewStyle } from "react-native"

export type StatusBarStyle = "default" | "light-content" | "dark-content"

export interface ScreenContainerProps {
    children: React.ReactNode
    style?: ViewStyle
    contentStyle?: ViewStyle
    backgroundColor?: string
    statusBarStyle?: StatusBarStyle
    statusBarBackgroundColor?: string
    paddingHorizontal?: boolean
    paddingTop?: boolean
    paddingBottom?: boolean
    safeArea?: boolean
    edges?: ("top" | "bottom" | "left" | "right")[]
    scrollable?: boolean
    keyboardAware?: boolean
    stickyFooter?: boolean
    testID?: string
}

export interface ScreenVariant {
    backgroundColor?: string
    statusBarStyle: StatusBarStyle
    statusBarBackgroundColor?: string
}