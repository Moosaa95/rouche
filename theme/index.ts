import { colors } from './color';
import { borderRadius, spacing } from './spacing';
import { typography } from './typography';


export const theme = {
    colors,
    typography,
    spacing,
    borderRadius,
} as const;

export type Theme = typeof theme;