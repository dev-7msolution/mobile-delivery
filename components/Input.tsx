import { View, Text, TextInput, TouchableOpacity, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface InputProps extends TextInputProps {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
  onTogglePassword?: () => void;
  showPassword?: boolean;
}

export function Input({
  label,
  icon,
  isPassword = false,
  onTogglePassword,
  showPassword = false,
  ...rest
}: InputProps) {
  return (
    <View className="mb-4">
      <Text className="text-gray-700 mb-2 font-medium">{label}</Text>
      <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3">
        <Ionicons name={icon} size={20} color="#6b7280" />
        <TextInput className="flex-1 ml-3 text-gray-800" {...rest} />
        {isPassword && onTogglePassword && (
          <TouchableOpacity onPress={onTogglePassword}>
            <Ionicons
              name={showPassword ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color="#6b7280"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
