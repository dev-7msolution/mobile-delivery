import { useEffect, useState } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '@/store/store';

export default function Index() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();
  const [isNavigationReady, setIsNavigationReady] = useState(false);

  useEffect(() => {
    // Aguarda o layout estar montado antes de navegar
    const timeout = setTimeout(() => {
      setIsNavigationReady(true);
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!isNavigationReady) return;

    // Redireciona para login ou home baseado no estado de autenticação
    if (isAuthenticated) {
      router.replace('/home');
    } else {
      router.replace('/login');
    }
  }, [isAuthenticated, isNavigationReady]);

  return (
    <View className="flex-1 bg-primary-500 items-center justify-center">
      <ActivityIndicator size="large" color="white" />
    </View>
  );
}
