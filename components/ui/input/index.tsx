import { moderateScale, scale } from "@/theme/scaling"
import { Ionicons } from "@expo/vector-icons"
import { forwardRef, useState } from "react"
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    type TextInputProps,
    type TextStyle,
    type ViewStyle,
} from "react-native"
import { theme } from "../../../theme"

interface InputProps extends TextInputProps {
    label?: string
    error?: string | null
    leftIcon?: keyof typeof Ionicons.glyphMap
    rightIcon?: keyof typeof Ionicons.glyphMap
    onRightIconPress?: () => void
    containerStyle?: ViewStyle
    inputWrapperStyle?: ViewStyle
    labelStyleContainer?: ViewStyle
    labelStyle?: TextStyle
    showPasswordToggle?: boolean
    required?: boolean
    showSuccessBorder?: boolean
    multiline?: boolean
    numberOfLines?: number
    minHeight?: number
    maxHeight?: number
    characterLimit?: number
    showCharacterCount?: boolean
}

export const Input = forwardRef<TextInput, InputProps>(
    (
        {
            label,
            error,
            leftIcon,
            rightIcon,
            onRightIconPress,
            containerStyle,
            style,
            labelStyleContainer,
            labelStyle,
            inputWrapperStyle,
            showPasswordToggle = false,
            required = false,
            showSuccessBorder = false,
            multiline = false,
            numberOfLines = 1,
            minHeight,
            maxHeight,
            characterLimit,
            showCharacterCount = false,
            secureTextEntry,
            value,
            onChangeText,
            ...props
        },
        ref,
    ) => {
        const [isPasswordVisible, setIsPasswordVisible] = useState(false)
        const [isFocused, setIsFocused] = useState(false)
        const [inputHeight, setInputHeight] = useState(multiline ? minHeight || scale(100) : scale(48))

        const togglePasswordVisibility = () => {
            setIsPasswordVisible(!isPasswordVisible)
        }

        const actualSecureTextEntry = showPasswordToggle ? !isPasswordVisible : secureTextEntry

        const actualRightIcon = showPasswordToggle ? (isPasswordVisible ? "eye-off-outline" : "eye-outline") : rightIcon

        const actualOnRightIconPress = showPasswordToggle ? togglePasswordVisibility : onRightIconPress

        const hasError = error && error.trim().length > 0
        const characterCount = value ? value.length : 0
        const isOverLimit = characterLimit ? characterCount > characterLimit : false

        const handleContentSizeChange = (event: any) => {
            if (multiline) {
                const { height } = event.nativeEvent.contentSize
                const newHeight = Math.max(minHeight || scale(100), Math.min(maxHeight || scale(200), height + scale(20)))
                setInputHeight(newHeight)
            }
        }

        const handleChangeText = (text: string) => {
            if (characterLimit && text.length > characterLimit) {
                return // Don't allow input beyond character limit
            }
            onChangeText?.(text)
        }

        const getInputWrapperHeight = () => {
            if (multiline) {
                return { minHeight: inputHeight }
            }
            return { height: scale(48) }
        }

        return (
            <View style={[styles.container, containerStyle]}>
                {label && (
                    <View style={[styles.labelContainer, labelStyleContainer]}>
                        <Text style={[styles.label, labelStyle]}>
                            {label}
                            {required && <Text style={styles.required}> *</Text>}
                        </Text>
                    </View>
                )}

                <View
                    style={[
                        styles.inputWrapper,
                        inputWrapperStyle,
                        getInputWrapperHeight(),
                        multiline && styles.multilineWrapper,
                        isFocused && styles.inputFocused,
                        hasError && styles.inputError,
                        showSuccessBorder && !hasError && isFocused && styles.inputSuccess,
                        isOverLimit && styles.inputOverLimit,
                    ]}
                >
                    {/* {leftIcon && !multiline && (
                        <Image
                            source={leftIcon}
                            style={[styles.leftIcon, { width: moderateScale(20), height: moderateScale(20) }]}
                        />
                    )} */}
                    {leftIcon && !multiline && (
                        <Ionicons
                            name={leftIcon}
                            size={moderateScale(20)}
                            color={hasError ? theme.colors.semantic.error : theme.colors.gray[400]}
                            style={styles.leftIcon}
                        />
                    )}

                    <TextInput
                        ref={ref}
                        style={[
                            styles.input,
                            multiline && styles.multilineInput,
                            leftIcon && !multiline && styles.inputWithLeftIcon,
                            (actualRightIcon || showPasswordToggle) && !multiline && styles.inputWithRightIcon,
                            style,
                        ]}
                        placeholderTextColor={theme.colors.gray[400]}
                        secureTextEntry={actualSecureTextEntry}
                        multiline={multiline}
                        numberOfLines={multiline ? numberOfLines : 1}
                        textAlignVertical={multiline ? "top" : "center"}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        onContentSizeChange={handleContentSizeChange}
                        value={value}
                        onChangeText={handleChangeText}
                        {...props}
                    />

                    {(actualRightIcon || showPasswordToggle) && !multiline && (
                        <TouchableOpacity
                            onPress={actualOnRightIconPress}
                            style={styles.rightIconContainer}
                            hitSlop={{
                                top: scale(10),
                                bottom: scale(10),
                                left: scale(10),
                                right: scale(10),
                            }}
                        >
                            <Ionicons
                                name={actualRightIcon || "eye-outline"}
                                size={moderateScale(20)}
                                color={hasError ? theme.colors.semantic.error : theme.colors.gray[400]}
                            />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Character count for multiline inputs */}
                {(showCharacterCount || characterLimit) && multiline && (
                    <View style={styles.characterCountContainer}>
                        <Text style={[styles.characterCount, isOverLimit && styles.characterCountError]}>
                            {characterCount}
                            {characterLimit ? `/${characterLimit}` : ""}
                        </Text>
                    </View>
                )}

                {hasError && (
                    <View style={styles.errorContainer}>
                        <Ionicons
                            name="alert-circle-outline"
                            size={moderateScale(16)}
                            color={theme.colors.semantic.error}
                            style={styles.errorIcon}
                        />
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}
            </View>
        )
    },
)

const styles = StyleSheet.create({
    container: {
        marginBottom: theme.spacing.md,
    },
    labelContainer: {
        flexDirection: "row",
        marginBottom: theme.spacing.sm,
        paddingLeft: scale(16),
    },
    label: {
        fontSize: moderateScale(12),
        fontWeight: theme.typography.fontWeight.medium,
        fontFamily: theme.typography.fontFamily.nunito.medium,
        color: "#1E252D",
    },
    required: {
        color: theme.colors.semantic.error,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: moderateScale(12),
        borderWidth: scale(1),
        borderColor: theme.colors.royalWhite[100],
        paddingHorizontal: theme.spacing.md,
        height: scale(48),
    },
    multilineWrapper: {
        alignItems: "flex-start",
        paddingVertical: theme.spacing.md,
        height: "auto",
    },
    inputFocused: {
        borderColor: theme.colors.royalWhite[50],
        backgroundColor: theme.colors.background.primary,
    },
    inputError: {
        borderColor: theme.colors.semantic.error,
        backgroundColor: "#FEF2F2",
    },
    inputSuccess: {
        borderColor: theme.colors.semantic.success,
        backgroundColor: "transparent",
    },
    inputOverLimit: {
        borderColor: theme.colors.semantic.warning,
        backgroundColor: "#FEF3CD",
    },
    input: {
        flex: 1,
        fontSize: theme.typography.fontSize.base,
        color: theme.colors.text.primary,
        fontFamily: theme.typography.fontFamily.nunito.regular,
    },
    multilineInput: {
        minHeight: scale(80),
        maxHeight: scale(200),
        textAlignVertical: "top",
        paddingTop: 0,
    },
    inputWithLeftIcon: {
        paddingLeft: theme.spacing.sm,
    },
    inputWithRightIcon: {
        paddingRight: theme.spacing.sm,
    },
    leftIcon: {
        marginRight: theme.spacing.md,
    },
    rightIconContainer: {
        marginLeft: theme.spacing.md,
        padding: theme.spacing.xs,
    },
    characterCountContainer: {
        alignItems: "flex-end",
        marginTop: theme.spacing.xs,
        paddingRight: scale(16),
    },
    characterCount: {
        fontSize: theme.typography.fontSize.xs,
        color: theme.colors.gray[500],
        fontFamily: theme.typography.fontFamily.nunito.regular,
    },
    characterCountError: {
        color: theme.colors.semantic.error,
    },
    errorContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: theme.spacing.xs,
    },
    errorIcon: {
        marginRight: theme.spacing.xs,
    },
    errorText: {
        flex: 1,
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.semantic.error,
        lineHeight: theme.typography.lineHeight.sm,
    },
})
