import { moderateScale, scale } from '@/theme/scaling';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Animated,
    Image,
    ImageSourcePropType,
    Keyboard,
    Platform,
    StyleProp,
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';
import { theme } from '../../../theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type IconPosition = 'left' | 'right';

interface ButtonIcon {
    source: ImageSourcePropType;
    position?: IconPosition;
    size?: number;
    tintColor?: string;
    style?: StyleProp<ViewStyle>;
    imageStyle?: StyleProp<any>;
    backgroundColor?: string;
    borderRadius?: number;
    padding?: number;
    preserveOriginalColor?: boolean
}

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
    loading?: boolean;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    icon?: ButtonIcon;
    fullWidth?: boolean;
    animateOnKeyboard?: boolean;
    hapticFeedback?: boolean;
    testID?: string;
    accessibilityLabel?: string;
    loadingText?: string;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    style,
    textStyle,
    icon,
    fullWidth = false,
    animateOnKeyboard = false,
    hapticFeedback = true,
    testID,
    accessibilityLabel,
    loadingText,
}) => {
    const [keyboardHeight] = useState(new Animated.Value(0));
    const [pressAnimation] = useState(new Animated.Value(1));
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

    // Keyboard handling
    useEffect(() => {
        if (!animateOnKeyboard) return;

        const keyboardDidShowListener = Keyboard.addListener(
            Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
            (event) => {
                setIsKeyboardVisible(true);
                Animated.timing(keyboardHeight, {
                    duration: Platform.OS === 'ios' ? 250 : 200,
                    toValue: event.endCoordinates.height,
                    useNativeDriver: false,
                }).start();
            }
        );

        const keyboardDidHideListener = Keyboard.addListener(
            Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
            () => {
                setIsKeyboardVisible(false);
                Animated.timing(keyboardHeight, {
                    duration: Platform.OS === 'ios' ? 250 : 200,
                    toValue: 0,
                    useNativeDriver: false,
                }).start();
            }
        );

        return () => {
            keyboardDidHideListener?.remove();
            keyboardDidShowListener?.remove();
        };
    }, [animateOnKeyboard, keyboardHeight]);

    // Press animation
    const handlePressIn = () => {
        Animated.spring(pressAnimation, {
            toValue: 0.95,
            useNativeDriver: true,
            tension: 300,
            friction: 10,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(pressAnimation, {
            toValue: 1,
            useNativeDriver: true,
            tension: 300,
            friction: 10,
        }).start();
    };

    const handlePress = () => {
        if (hapticFeedback && Platform.OS === 'ios') {
            null
        }
        onPress();
    };

    const getIconSize = (): number => {
        if (icon?.size) return icon.size;

        switch (size) {
            case 'xs': return scale(12);
            case 'sm': return scale(14);
            case 'md': return scale(16);
            case 'lg': return scale(18);
            case 'xl': return scale(20);
            default: return scale(16);
        }
    };

    const getIconTintColor = (): string | undefined => {

        if (icon?.preserveOriginalColor) return undefined


        if (icon?.tintColor === null) return undefined


        if (icon?.tintColor) return icon.tintColor

        if (disabled) return theme.colors.text.secondary

        switch (variant) {
            case 'primary':
            case 'danger':
            case 'success':
                return theme.colors.text.inverse;
            case 'secondary':
                return theme.colors.text.primary;
            case 'outline':
                return theme.colors.primary[500];
            case 'ghost':
                return theme.colors.primary[500];
            default:
                return theme.colors.text.inverse;
        }
    };

    const buttonStyle = [
        styles.base,
        styles[variant],
        styles[size],
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
    ];

    const textStyles = [
        styles.baseText,
        styles[`${variant}Text`],
        styles[`${size}Text`],
        disabled && styles.disabledText,
        textStyle,
    ];

    const renderIcon = (position: IconPosition) => {
        if (!icon || icon.position !== position) return null;

        const iconSize = getIconSize();
        const iconTintColor = getIconTintColor();

        const iconContainerStyle = [
            styles.iconContainer,
            {
                backgroundColor: icon.backgroundColor,
                borderRadius: icon.borderRadius,
                padding: icon.padding,
            },
            position === 'left' ? styles.iconLeft : styles.iconRight,
            icon.style,
        ];

        const imageStyle = [
            styles.icon,
            {
                width: iconSize,
                height: iconSize,
                ...(iconTintColor && { tintColor: iconTintColor }),
            },
            icon.imageStyle,
        ];

        return (
            <View style={iconContainerStyle}>
                <Image
                    source={icon.source}
                    style={imageStyle}
                    resizeMode="contain"
                />
            </View>
        );
    };

    const renderContent = () => {
        if (loading) {
            return (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator
                        color={variant === 'primary' || variant === 'danger' || variant === 'success'
                            ? theme.colors.text.inverse
                            : theme.colors.primary[500]}
                        size={moderateScale(20)}
                        style={styles.loadingIndicator}
                    />
                    {loadingText && (
                        <Text style={[textStyles, styles.loadingText]}>
                            {loadingText}
                        </Text>
                    )}
                </View>
            );
        }

        return (
            <View style={styles.contentContainer}>
                {renderIcon('left')}
                <Text style={textStyles}>{title}</Text>
                {renderIcon('right')}
            </View>
        );
    };

    const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

    return (
        <Animated.View
            style={[
                animateOnKeyboard && {
                    marginBottom: keyboardHeight,
                },
            ]}
        >
            <AnimatedTouchable
                style={[
                    buttonStyle,
                    {
                        transform: [{ scale: pressAnimation }],
                    },
                ]}
                onPress={handlePress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={disabled || loading}
                activeOpacity={0.8}
                testID={testID}
                accessibilityLabel={accessibilityLabel || title}
                accessibilityRole="button"
                accessibilityState={{
                    disabled: disabled || loading,
                    busy: loading,
                }}
            >
                {renderContent()}
            </AnimatedTouchable>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    base: {
        borderRadius: theme.borderRadius.lg,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },

    // Variants
    primary: {
        backgroundColor: theme.colors.primary[1000],
    },
    secondary: {
        backgroundColor: theme.colors.gray[100],
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: scale(1),
        borderColor: theme.colors.primary[500],
    },
    ghost: {
        backgroundColor: 'transparent',
        shadowOpacity: 0,
        elevation: 0,
    },
    danger: {
        backgroundColor: theme.colors.semantic.error,
    },
    success: {
        backgroundColor: theme.colors.semantic.success,
    },

    // Sizes
    xs: {
        paddingHorizontal: theme.spacing.sm,
        height: scale(32),
        minWidth: scale(64),
    },
    sm: {
        paddingHorizontal: theme.spacing.md,
        height: scale(36),
        minWidth: scale(72),
    },
    md: {
        paddingHorizontal: theme.spacing.lg,
        height: scale(48),
        minWidth: scale(96),
    },
    lg: {
        paddingHorizontal: theme.spacing.xl,
        height: scale(56),
        minWidth: scale(112),
    },
    xl: {
        paddingHorizontal: scale(24),
        height: scale(64),
        minWidth: scale(128),
    },

    // States
    disabled: {
        opacity: 0.5,
        shadowOpacity: 0,
        elevation: 0,
    },
    fullWidth: {
        width: '100%',
    },

    // Text styles
    baseText: {
        fontFamily: theme.typography.fontFamily.nunito.medium,
        textAlign: 'center',
        includeFontPadding: false,
        textAlignVertical: 'center',
    },
    primaryText: {
        color: theme.colors.text.inverse,
    },
    secondaryText: {
        color: theme.colors.text.primary,
    },
    outlineText: {
        color: theme.colors.primary[500],
    },
    ghostText: {
        color: theme.colors.primary[500],
    },
    dangerText: {
        color: theme.colors.text.inverse,
    },
    successText: {
        color: theme.colors.text.inverse,
    },

    // Text sizes
    xsText: {
        fontSize: theme.typography.fontSize.xs,
        lineHeight: scale(16),
    },
    smText: {
        fontSize: theme.typography.fontSize.sm,
        lineHeight: scale(18),
    },
    mdText: {
        fontSize: theme.typography.fontSize.base,
        lineHeight: scale(20),
    },
    lgText: {
        fontSize: theme.typography.fontSize.lg,
        lineHeight: scale(22),
    },
    xlText: {
        fontSize: theme.typography.fontSize.xl,
        lineHeight: scale(24),
    },
    disabledText: {
        opacity: 0.7,
    },

    // Content and icon styles
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: moderateScale(8)
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingIndicator: {
        marginRight: theme.spacing.xs,
    },
    loadingText: {
        marginLeft: theme.spacing.xs,
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    icon: {
        // later
    },
    iconLeft: {
        marginRight: theme.spacing.xs,
    },
    iconRight: {
        marginLeft: theme.spacing.xs,
    },
});

