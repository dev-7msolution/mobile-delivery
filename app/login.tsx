import { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useAuthStore } from '@/store/store';
import { Ionicons } from '@expo/vector-icons';
import { Input, ErrorMessage } from '@/components';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading, error } = useAuthStore();
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    try {
      await login({ email, password });
      router.replace('/');
    } catch (err) {
      Alert.alert('Erro', 'Email ou senha incorretos');
    }
  };

  return (
    <View className="flex-1 bg-gradient-to-br">
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Background com gradiente simulado */}
      <View className="absolute inset-0 bg-primary-500" />
      
      <View className="flex-1 justify-center px-6">
        {/* Logo/Ícone */}
        <View className="items-center mb-12">
          <View className="w-24 h-24 bg-white rounded-full items-center justify-center shadow-lg mb-4">
            <Ionicons name="fast-food" size={48} color="#f97316" />
          </View>
          <Text className="text-4xl font-bold text-white mb-2">FoodApp</Text>
          <Text className="text-white/80 text-lg">Mate sua fome agora! 🔥</Text>
        </View>

        {/* Card de Login */}
        <View className="bg-white rounded-3xl p-6 shadow-2xl">
          <Text className="text-2xl font-bold text-gray-800 mb-6">Entrar</Text>

          {/* Input de Email */}
          <Input
            label="Email"
            icon="mail-outline"
            placeholder="seu@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!isLoading}
          />

          {/* Input de Senha */}
          <Input
            label="Senha"
            icon="lock-closed-outline"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            isPassword
            secureTextEntry={!showPassword}
            showPassword={showPassword}
            onTogglePassword={() => setShowPassword(!showPassword)}
            editable={!isLoading}
          />

          {/* Erro */}
          <ErrorMessage message={error || ''} />

          {/* Botão de Login */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={isLoading}
            className={`bg-primary-500 rounded-xl py-4 items-center shadow-lg ${
              isLoading ? 'opacity-70' : ''
            }`}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-lg">Entrar</Text>
            )}
          </TouchableOpacity>

          {/* Link Esqueci a Senha */}
          <TouchableOpacity className="mt-4 items-center">
            <Text className="text-primary-600 font-medium">Esqueci minha senha</Text>
          </TouchableOpacity>
        </View>

        {/* Criar Conta */}
        <View className="flex-row justify-center mt-8">
          <Text className="text-white">Não tem uma conta? </Text>
          <TouchableOpacity>
            <Text className="text-white font-bold">Criar conta</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
