import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps, View, StyleSheet, Animated } from 'react-native';
import { colors, shadows } from '../../theme/colors';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  loading,
  variant = 'primary',
  style,
  disabled,
  icon,
  ...props
}) => {
  // Use scale animation for press effect
  const scale = new Animated.Value(1);

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 20,
      bounciness: 4,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 4,
    }).start();
  };

  const getBackgroundColor = () => {
    switch (variant) {
      case 'primary': return colors.primary;
      case 'secondary': return colors.white;
      case 'glass': return 'rgba(255, 255, 255, 0.2)';
      default: return 'transparent';
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'outline': return colors.textSecondary;
      default: return colors.textPrimary;
    }
  };

  return (
    <Animated.View style={[{ transform: [{ scale }] }]}>
      <TouchableOpacity
        style={[
          styles.container,
          { backgroundColor: getBackgroundColor() },
          variant === 'outline' && { borderWidth: 1, borderColor: colors.glassBorder },
          variant === 'primary' && shadows.glow, // Add glow to primary button
          disabled && { opacity: 0.6 },
          style
        ]}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <ActivityIndicator color={colors.textPrimary} />
        ) : (
          <View style={styles.content}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
  }
});