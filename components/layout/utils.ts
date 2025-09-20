
import { STATUS_BAR_HEIGHT } from "@/constants/layout";
import { Platform } from "react-native";

export const getStatusBarHeight = () => {
    // Logic to get the status bar height
    return Platform.OS === "android" ? STATUS_BAR_HEIGHT : 0;

};

export const shouldUseSafeArea = (safeArea: boolean, edges?: string[]): boolean => {
    if (!safeArea) return false
    if (!edges) return true
    return edges.length > 0;
}

export const getSafeAreaEdges = (
    edges?: ("top" | "bottom" | "left" | "right")[],
    defaultEdges: ("top" | "bottom" | "left" | "right")[] = ["top", "bottom"],
): ("top" | "bottom" | "left" | "right")[] => {
    return edges || defaultEdges
}
export const getSafeAreaStyle = (
    edges?: ("top" | "bottom" | "left" | "right")[],
    defaultEdges: ("top" | "bottom" | "left" | "right")[] = ["top", "bottom"],
): React.CSSProperties => {
    const safeAreaEdges = getSafeAreaEdges(edges, defaultEdges);
    return {
        paddingTop: safeAreaEdges.includes("top") ? getStatusBarHeight() : 0,
        paddingBottom: safeAreaEdges.includes("bottom") ? getStatusBarHeight() : 0,
    };
}
