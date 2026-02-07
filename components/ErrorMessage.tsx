import { View, Text } from 'react-native';

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;

  return (
    <View className="bg-secondary-50 border border-secondary-200 rounded-xl p-3 mb-4">
      <Text className="text-secondary-700 text-sm">{message}</Text>
    </View>
  );
}
