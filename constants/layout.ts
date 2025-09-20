import { scale, scaleHeight } from '@/theme/scaling';
import { spacing } from '@/theme/spacing';
import { Dimensions, Platform, StatusBar } from 'react-native';


export const { height, width } = Dimensions.get('window');


export const baseDP = 10;


export const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? (StatusBar.currentHeight || spacing.md) : 0;


export const MAIN_LAYOUT_HORIZONTAL_PADDING = spacing.md;


export const BOTTOM_TAB_CONTAINER_HEIGHT = scaleHeight(71);
export const HEADER_CONTAINER_HEIGHT = scaleHeight(60);


export const SAFE_AREA_PADDING = {
    top: STATUS_BAR_HEIGHT,
    bottom: Platform.OS === 'ios' ? spacing.xl : 0,
    horizontal: MAIN_LAYOUT_HORIZONTAL_PADDING,
};

// Screen dimensions
export const SCREEN_DIMENSIONS = {
    width,
    height,
    isSmallScreen: width < 375,
    isMediumScreen: width >= 375 && width < 414,
    isLargeScreen: width >= 414,
    isTablet: width >= 768,
};

export const SPACING = {
    xs: scale(baseDP * 0.4), // 4dp
    sm: scale(baseDP * 0.8), // 8dp
    md: scale(baseDP * 1.6), // 16dp
    lg: scale(baseDP * 2.4), // 24dp
    xl: scale(baseDP * 3.2), // 32dp
    xxl: scale(baseDP * 4.8), // 48dp
};
