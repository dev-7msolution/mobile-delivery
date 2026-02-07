import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function SearchBar() {
  return (
    <View className="px-6 -mt-4">
      <View className="flex-row items-center bg-white rounded-2xl px-4 py-3 shadow-sm">
        <Ionicons name="search" size={20} color="#9ca3af" />
        <Text className="flex-1 ml-3 text-gray-400">O que você está procurando?</Text>
      </View>
    </View>
  );
}
