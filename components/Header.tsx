import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HeaderProps {
  userName: string;
  onLogout: () => void;
}

export function Header({ userName, onLogout }: HeaderProps) {
  return (
    <View className="bg-primary-500 pt-12 pb-6 px-6 rounded-b-3xl shadow-lg">
      <View className="flex-row justify-between items-center mb-4">
        <View>
          <Text className="text-white/80 text-sm">Olá,</Text>
          <Text className="text-white font-bold text-2xl">{userName}</Text>
        </View>
        <TouchableOpacity onPress={onLogout} className="bg-white/20 p-3 rounded-full">
          <Ionicons name="log-out-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
