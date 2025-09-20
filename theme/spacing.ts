import { moderateScale, scale, scaleHeight } from "./scaling";



const BASE_UNIT = 4;
const RADIUS_BASE_UNIT = 4;

export const spacing = {
    /** xs - 4 */
    xs: scale(BASE_UNIT * 1),   // 4
    /** sm - 8 */
    sm: scale(BASE_UNIT * 2),   // 8
    /** md - 16 */
    md: scale(BASE_UNIT * 4),   // 16
    /** lg - 24 */
    lg: scale(BASE_UNIT * 6),   // 24
    /** xl - 32 */
    xl: scale(BASE_UNIT * 8),   // 32
    /** 2xl - 48 */
    "2xl": scale(BASE_UNIT * 12), // 48
    /** 3xl - 64 */
    "3xl": scale(BASE_UNIT * 16), // 64
} as const;


export const borderRadius = {
    none: 0,
    sm: moderateScale(RADIUS_BASE_UNIT * 1),   // 4
    md: moderateScale(RADIUS_BASE_UNIT * 2),   // 8
    lg: moderateScale(RADIUS_BASE_UNIT * 3),   // 12
    xl: moderateScale(RADIUS_BASE_UNIT * 4),   // 16
    "2xl": moderateScale(RADIUS_BASE_UNIT * 6), // 24
    full: 9999, // perfect circle
} as const;


export const heights = {
    button: scale(BASE_UNIT * 12),   // 48
    input: scale(BASE_UNIT * 12),    // 48
    header: scaleHeight(BASE_UNIT * 15), // 60
    tabBar: scaleHeight(BASE_UNIT * 20), // 80
} as const;




// export const spacing = {
//     /** xs - 4 */
//     xs: scale(4),
//     /** sm - 8 */
//     sm: scale(8),
//     /** md - 16 */
//     md: scale(16),
//     /** lg - 24 */
//     lg: scale(24),
//     /** xl - 32 */
//     xl: scale(32),
//     /** 2xl - 48 */
//     '2xl': scale(48),
//     /** 3xl - 64 */
//     '3xl': scale(64),
// } as const;


// export const borderRadius = {
//     /** none - 0 */
//     none: 0,
//     /** sm - 4 */
//     sm: moderateScale(4),
//     /** md - 8 */
//     md: moderateScale(8),
//     /** lg - 12 */
//     lg: moderateScale(12),
//     /** xl - 16 */
//     xl: moderateScale(16),
//     /** full - 9999 */
//     full: 9999,
// } as const;


// export const heights = {
//     /** button - 48 */
//     button: scale(48),
//     /** input - 48 */
//     input: scale(48),
//     /** header - 60 */
//     header: scaleHeight(60),
//     /** tabBar - 80 */
//     tabBar: scaleHeight(80),
// } as const;