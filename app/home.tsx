import { View, Text, ScrollView } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useAuthStore } from '@/store/store';
import { Header, SearchBar, CategoryCard, ProductCard, BottomNavigation } from '@/components';
import { api } from '@/store/api';
import { useQuery } from '@tanstack/react-query';

export default function HomeScreen() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

   const getCategories = async () => {
     try{
      const response = await api.get('/categories');
      return response.data;
     } catch (error) {
      console.error('Erro ao buscar categorias:', error);
      return [];
     }
  };
  
const categoriesQuery = useQuery({
  queryKey: ['categories'],
  queryFn: getCategories,
});

  const categories = [
    { id: 1, name: 'Pizza', icon: '🍕', color: 'bg-primary-500' },
    { id: 2, name: 'Burger', icon: '🍔', color: 'bg-secondary-500' },
    { id: 3, name: 'Sushi', icon: '🍣', color: 'bg-accent-500' },
    { id: 4, name: 'Bebidas', icon: '🥤', color: 'bg-primary-400' },
  ];

  const featuredItems = [
    {
      id: 1,
      name: 'Pizza Calabresa',
      price: 'R$ 45,90',
      image: '🍕',
      rating: 4.8,
    },
    {
      id: 2,
      name: 'X-Burger Premium',
      price: 'R$ 32,90',
      image: '🍔',
      rating: 4.9,
    },
    {
      id: 3,
      name: 'Combo Sushi',
      price: 'R$ 68,90',
      image: '🍣',
      rating: 4.7,
    },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <Header userName={user?.name || 'Usuário'} onLogout={handleLogout} />

      {/* Search Bar */}
      <SearchBar />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Categorias */}
        <View className="px-6 mt-6">
          <Text className="text-xl font-bold text-gray-800 mb-4">Categorias</Text>
          <View className="flex-row flex-wrap justify-between">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                name={category.name}
                icon={category.icon}
                color={category.color}
              />
            ))}
          </View>
        </View>

        {/* Destaques */}
        <View className="px-6 mt-4 mb-6">
          <Text className="text-xl font-bold text-gray-800 mb-4">Destaques 🔥</Text>
          {featuredItems.map((item) => (
            <ProductCard
              key={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
              rating={item.rating}
            />
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab="home" />
    </View>
  );
}
