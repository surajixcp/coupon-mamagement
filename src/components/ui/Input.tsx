import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps, Animated } from 'react-native';
import { colors, shadows } from '../../theme/colors';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    rightElement?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, rightElement, style, ...props }) => {
    const [isFocused, setIsFocused] = useState(false);
    const animatedFocus = React.useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(animatedFocus, {
            toValue: isFocused ? 1 : 0,
            duration: 200,
            useNativeDriver: false, // Border color doesn't support native driver
        }).start();
    }, [isFocused]);

    const borderColor = animatedFocus.interpolate({
        inputRange: [0, 1],
        outputRange: [colors.glassBorder, colors.primary]
    });

    const backgroundColor = animatedFocus.interpolate({
        inputRange: [0, 1],
        outputRange: [colors.white, '#FFFFFF']
    });

    return (
        <View style={[styles.container, style]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <Animated.View style={[
                styles.inputContainer,
                { borderColor, backgroundColor },
                isFocused && styles.focusedContainer,
                error ? { borderColor: colors.error } : null
            ]}>
                <TextInput
                    style={styles.input}
                    placeholderTextColor={colors.textSecondary}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                />
                {rightElement && <View style={styles.rightElement}>{rightElement}</View>}
            </Animated.View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        width: '100%',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: 8,
        marginLeft: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 56,
        borderRadius: 28,
        paddingHorizontal: 16,
        borderWidth: 1,
    },
    focusedContainer: {
        ...shadows.glow,
        shadowOpacity: 0.2, // Toned down glow for input
        elevation: 4,
    },
    input: {
        flex: 1,
        height: '100%',
        fontSize: 16,
        color: colors.textPrimary,
    },
    rightElement: {
        marginLeft: 8,
    },
    errorText: {
        fontSize: 12,
        color: colors.error,
        marginTop: 4,
        marginLeft: 12,
    },
});
