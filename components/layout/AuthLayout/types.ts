import { ViewStyle } from "react-native";

export interface AuthLayoutProps {
    title: string;
    subtitle?: string;
    showBackButton?: boolean;
    onBackPress?: () => void;
    children: React.ReactNode;
    stickyFooter?: boolean;
    footerComponent?: React.ReactNode;


    //styling
    contentStyle?: ViewStyle;
    scrollable?: boolean;
    keyboardAware?: boolean;
    variant?: "primary" | "secondary" | "outline" | "ghost";
}


export interface AuthHeaderProps {
    title: string
    subtitle?: string
    showBackButton?: boolean
    onBackPress?: () => void
}