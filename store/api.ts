import axios from 'axios';

const API_BASE_URL = 'https://api-fidelidade.7msolution.com.br';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token nas requisições
api.interceptors.request.use(
  (config) => {
    // Você pode adicionar o token aqui se necessário
    // const token = getToken(); // implementar função para pegar token
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros de resposta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido ou expirado
      console.log('Não autorizado - redirecionando para login');
    }
    return Promise.reject(error);
  }
);
