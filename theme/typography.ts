import { Platform } from 'react-native';
import { responsiveFontSize } from './scaling';


export const typography = {

    // fontFamily: {
    //     regular: Platform.select({
    //         ios: 'System',
    //         android: 'Roboto',
    //     }),
    //     medium: Platform.select({
    //         ios: 'System',
    //         android: 'Roboto-Medium',
    //     }),
    //     bold: Platform.select({
    //         ios: 'System',
    //         android: 'Roboto-Bold',
    //     }),
    // },
    fontFamily: {
        // Nunito font family mappings
        nunito: {
            black: "Nunito-Black",
            blackItalic: "Nunito-BlackItalic",
            bold: "Nunito-Bold",
            boldItalic: "Nunito-BoldItalic",
            extraBold: "Nunito-ExtraBold",
            extraBoldItalic: "Nunito-ExtraBoldItalic",
            extraLight: "Nunito-ExtraLight",
            extraLightItalic: "Nunito-ExtraLightItalic",
            italic: "Nunito-Italic",
            light: "Nunito-Light",
            lightItalic: "Nunito-LightItalic",
            medium: "Nunito-Medium",
            mediumItalic: "Nunito-MediumItalic",
            regular: "Nunito-Regular",
            semiBold: "Nunito-SemiBold",
            semiBoldItalic: "Nunito-SemiBoldItalic",
        },
        // SpaceMono font family mapping
        spaceMono: {
            regular: "SpaceMono-Regular",
        },
        // Default system font fallback (optional, but good practice)
        system: Platform.select({
            ios: "System",
            android: "Roboto",
        }),
    },
    fontSize: {
        xs: responsiveFontSize(12),
        sm: responsiveFontSize(14),
        base: responsiveFontSize(16),
        lg: responsiveFontSize(18),
        xl: responsiveFontSize(20),
        '2xl': responsiveFontSize(24),
        '3xl': responsiveFontSize(30),
        '4xl': responsiveFontSize(36),
    },
    lineHeight: {
        xs: responsiveFontSize(16),
        sm: responsiveFontSize(20),
        base: responsiveFontSize(24),
        lg: responsiveFontSize(28),
        xl: responsiveFontSize(28),
        '2xl': responsiveFontSize(32),
        '3xl': responsiveFontSize(36),
        '4xl': responsiveFontSize(40),
    },
    fontWeight: {
        normal: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
    },
} as const;