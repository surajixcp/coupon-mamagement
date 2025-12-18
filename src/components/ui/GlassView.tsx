import React from 'react';
import { StyleSheet, View, ViewProps, Pressable, Animated } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, shadows } from '../../theme/colors';

interface GlassViewProps extends ViewProps {
    intensity?: number;
    borderRadius?: number;
    onPress?: () => void;
}

export const GlassView: React.FC<GlassViewProps> = ({
    children,
    style,
    intensity = 50,
    borderRadius = 30,
    onPress,
    ...props
}) => {
    // Animation for scale on press
    const scale = React.useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scale, {
            toValue: 0.98,
            useNativeDriver: true,
            speed: 20,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true,
            speed: 20,
        }).start();
    };

    const ContainerComponent = onPress ? Animated.createAnimatedComponent(Pressable) : View;

    return (
        <ContainerComponent
            style={[
                styles.container,
                { borderRadius, transform: onPress ? [{ scale }] : undefined },
                shadows.soft,
                style
            ]}
            onPress={onPress}
            onPressIn={onPress ? handlePressIn : undefined}
            onPressOut={onPress ? handlePressOut : undefined}
            {...props}
        >
            <BlurView
                intensity={intensity}
                tint="light"
                style={[StyleSheet.absoluteFill, { borderRadius }]}
            />
            <View style={[styles.content, { backgroundColor: 'rgba(255,255,255,0.7)' }]}>
                {children}
            </View>
        </ContainerComponent>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.glassBorder,
    },
    content: {
        flex: 1,
        padding: 20,
    }
});
