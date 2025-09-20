import { BOTTOM_TAB_CONTAINER_HEIGHT, HEADER_CONTAINER_HEIGHT, MAIN_LAYOUT_HORIZONTAL_PADDING, SAFE_AREA_PADDING, SPACING, STATUS_BAR_HEIGHT } from "@/constants/layout";


export const layout = {
    // Container dimensions
    headerHeight: HEADER_CONTAINER_HEIGHT,
    tabBarHeight: BOTTOM_TAB_CONTAINER_HEIGHT,
    statusBarHeight: STATUS_BAR_HEIGHT,

    // Padding and margins
    screenPadding: MAIN_LAYOUT_HORIZONTAL_PADDING,
    safeArea: SAFE_AREA_PADDING,

    // Spacing system
    spacing: SPACING,

    // Common layout values
    borderWidth: {
        thin: 1,
        medium: 2,
        thick: 3,
    },

    // Component specific heights
    button: {
        small: 36,
        medium: 48,
        large: 56,
    },

    input: {
        height: 48,
    },
} as const;