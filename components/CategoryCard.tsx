import { Text, TouchableOpacity } from 'react-native';

interface CategoryCardProps {
  name: string;
  icon: string;
  color: string;
  onPress?: () => void;
}

export function CategoryCard({ name, icon, color, onPress }: CategoryCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`${color} w-[48%] rounded-2xl p-4 mb-4 items-center shadow`}
    >
      <Text className="text-5xl mb-2">{icon}</Text>
      <Text className="text-white font-bold">{name}</Text>
    </TouchableOpacity>
  );
}
