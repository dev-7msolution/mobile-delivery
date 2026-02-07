import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
  rating: number;
  onPress?: () => void;
  onAddToCart?: () => void;
}

export function ProductCard({
  name,
  price,
  image,
  rating,
  onPress,
  onAddToCart,
}: ProductCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-2xl p-4 mb-4 flex-row shadow-sm"
    >
      <View className="w-20 h-20 bg-gray-100 rounded-xl items-center justify-center mr-4">
        <Text className="text-4xl">{image}</Text>
      </View>
      <View className="flex-1 justify-center">
        <Text className="font-bold text-gray-800 text-lg">{name}</Text>
        <View className="flex-row items-center mt-1">
          <Ionicons name="star" size={16} color="#facc15" />
          <Text className="text-gray-600 ml-1">{rating}</Text>
        </View>
        <Text className="text-primary-600 font-bold text-lg mt-1">{price}</Text>
      </View>
      <TouchableOpacity
        onPress={onAddToCart}
        className="bg-primary-500 w-10 h-10 rounded-full items-center justify-center self-center"
      >
        <Ionicons name="add" size={24} color="white" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}
