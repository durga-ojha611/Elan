import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useAuthStore, User } from '@/store/useAuthStore';
import { useSessionStore } from '@/store/useSessionStore';
import { useRouter } from 'next/navigation';

interface AuthResponse {
  status: string;
  accessToken: string;
  data: {
    user: User;
  };
}

// 1. The Cart Merge Sequence
const mergeCart = async (guestSessionId: string | null) => {
  if (!guestSessionId) return;
  try {
    await api.post(
      '/cart/merge',
      {},
      {
        headers: {
          'x-guest-session-id': guestSessionId,
        },
      }
    );
  } catch (error) {
    console.error('Failed to merge cart during login', error);
  }
};

export const useLogin = () => {
  const login = useAuthStore((state) => state.login);
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: Record<string, string>) => {
      const { data } = await api.post<AuthResponse>('/auth/login', credentials);
      return data;
    },
    onSuccess: async (data) => {
      login(data.data.user, data.accessToken);
      
      // CRITICAL: The Cart Merge Sequence
      const guestSessionId = useSessionStore.getState().guestSessionId;
      await mergeCart(guestSessionId);
      
      // Clear the guest session and invalidate cart cache to fetch authenticated cart
      useSessionStore.getState().clearGuestSession();
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      
      // Redirect based on role
      if (data.data.user.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/');
      }
    },
  });
};

export const useRegister = () => {
  const login = useAuthStore((state) => state.login);
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userData: Record<string, string>) => {
      const { data } = await api.post<AuthResponse>('/auth/register', userData);
      return data;
    },
    onSuccess: async (data) => {
      login(data.data.user, data.accessToken);
      
      const guestSessionId = useSessionStore.getState().guestSessionId;
      await mergeCart(guestSessionId);
      
      useSessionStore.getState().clearGuestSession();
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      
      router.push('/');
    },
  });
};

export const useLogout = () => {
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await api.post('/auth/logout');
    },
    onSuccess: () => {
      logout();
      // Re-initialize a new guest session for the user
      useSessionStore.getState().initializeGuestSession();
      queryClient.clear();
      router.push('/login');
    },
  });
};

export const useDeleteAccount = () => {
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await api.delete('/users/me');
    },
    onSuccess: () => {
      logout();
      useSessionStore.getState().initializeGuestSession();
      queryClient.clear();
      router.push('/login');
    },
  });
};

export const useGetMyOrders = () => {
  return useQuery({
    queryKey: ['my-orders'],
    queryFn: async () => {
      const { data } = await api.get('/orders/me');
      return data.data.orders;
    },
  });
};
