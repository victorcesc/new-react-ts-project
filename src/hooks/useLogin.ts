import { useMutation } from '@tanstack/react-query';
import { authApi, type LoginCredentials, type LoginResponse } from '../lib/api';

export const useLogin = () => {
  return useMutation<LoginResponse, Error, LoginCredentials>({
    mutationFn: authApi.login,
    onSuccess: (data: LoginResponse) => {
      // Handle successful login (e.g., store token, redirect)
      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken || '');
      }
      console.log('Login successful:', data);
    },
    onError: (error) => {
      // Handle error (e.g., show error message)
      console.error('Login error:', error.message);
    },
  });
};
