import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type NavItem = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
};

interface BottomNavigationProps {
  activeTab?: string;
  onTabPress?: (tabId: string) => void;
}

const navItems: NavItem[] = [
  { id: 'home', icon: 'home', label: 'Home' },
  { id: 'cart', icon: 'cart-outline', label: 'Carrinho' },
  { id: 'favorites', icon: 'heart-outline', label: 'Favoritos' },
  { id: 'profile', icon: 'person-outline', label: 'Perfil' },
];

export function BottomNavigation({ activeTab = 'home', onTabPress }: BottomNavigationProps) {
  return (
    <View className="bg-white border-t border-gray-200 px-6 py-4">
      <View className="flex-row justify-around">
        {navItems.map((item) => {
          const isActive = item.id === activeTab;
          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => onTabPress?.(item.id)}
              className="items-center"
            >
              <Ionicons
                name={isActive && item.id === 'home' ? 'home' : item.icon}
                size={28}
                color={isActive ? '#f97316' : '#9ca3af'}
              />
              <Text
                className={`text-xs mt-1 ${isActive ? 'text-primary-500' : 'text-gray-400'}`}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
