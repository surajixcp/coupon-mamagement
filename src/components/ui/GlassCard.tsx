import React from 'react';
import { View, ViewProps } from 'react-native';
import { BlurView } from 'expo-blur';
import clsx from 'clsx';

interface GlassCardProps extends ViewProps {
  intensity?: number;
  className?: string;
  variant?: 'light' | 'dark';
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  intensity = 20, 
  className, 
  variant = 'light',
  ...props 
}) => {
  return (
    <View
      className={clsx(
        "rounded-3xl overflow-hidden border border-white/60 shadow-sm",
        variant === 'light' ? 'bg-white/70' : 'bg-black/40',
        className
      )}
      {...props}
    >
      {/* Fallback for Android where BlurView might be heavy or needs distinct config */}
      <View className="p-5">
        {children}
      </View>
    </View>
  );
};
