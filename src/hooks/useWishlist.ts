import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Cart } from './useCart';
import { useAuthStore } from '@/store/useAuthStore';

export interface WishlistItem {
  _id: string;
  skuId: string;
  productId: string;
  priceAtSave: number;
  productName: string;
  image: string;
  size?: string;
  color?: string;
}

export interface Wishlist {
  _id: string;
  userId: string;
  items: WishlistItem[];
}

// Fetch the Wishlist (only when authenticated — guards against 401 for guest users)
export const useGetWishlist = () => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return useQuery({
    queryKey: ['wishlist'],
    queryFn: async () => {
      const { data } = await api.get<{ status: string; data: { wishlist: Wishlist } }>('/wishlist');
      return data.data.wishlist;
    },
    enabled: isAuthenticated,
    staleTime: 30_000,
    retry: false,
  });
};

// Add to Wishlist
export const useAddToWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ skuId }: { skuId: string }) => {
      const { data } = await api.post<{ status: string; data: { wishlist: Wishlist } }>('/wishlist/items', { skuId });
      return data.data.wishlist;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['wishlist'], data);
    },
    onError: (err: unknown) => {
      console.error('Failed to add to wishlist:', err);
    },
  });
};

// Remove from Wishlist
export const useRemoveFromWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (skuId: string) => {
      const { data } = await api.delete<{ status: string; data: { wishlist: Wishlist } }>(`/wishlist/items/${skuId}`);
      return data.data.wishlist;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['wishlist'], data);
    },
    onError: (err: unknown) => {
      console.error('Failed to remove from wishlist:', err);
    },
  });
};

// Move from Wishlist to Cart
export const useMoveToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ skuId, quantity = 1 }: { skuId: string; quantity?: number }) => {
      const { data } = await api.post<{ status: string; data: { cart: Cart } }>(
        `/wishlist/items/${skuId}/move-to-cart`,
        { quantity }
      );
      return data.data.cart;
    },
    onSuccess: (cartData) => {
      queryClient.setQueryData(['cart'], cartData);
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
    onError: (err: unknown) => {
      console.error('Failed to move to cart:', err);
    },
  });
};
