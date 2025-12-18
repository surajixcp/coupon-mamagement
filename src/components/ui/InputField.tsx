import React from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';
import clsx from 'clsx';

interface InputFieldProps extends TextInputProps {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export const InputField: React.FC<InputFieldProps> = ({ 
  label, 
  error, 
  className, 
  icon,
  ...props 
}) => {
  return (
    <View className="mb-4 w-full">
      <Text className="text-gray-700 font-semibold mb-2 ml-1">{label}</Text>
      <View className={clsx(
        "flex-row items-center bg-white/80 border border-white rounded-2xl px-4 h-14 shadow-sm",
        error && "border-red-400 bg-red-50"
      )}>
        {icon && <View className="mr-3">{icon}</View>}
        <TextInput
          className="flex-1 text-gray-900 text-base h-full"
          placeholderTextColor="#9CA3AF"
          {...props}
        />
      </View>
      {error && <Text className="text-red-500 text-sm mt-1 ml-1">{error}</Text>}
    </View>
  );
};
