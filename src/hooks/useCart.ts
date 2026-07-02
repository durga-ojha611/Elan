import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';

// ─── Types matching actual backend response ───────────────────────────────────
export interface CartItem {
  skuId: string;
  productId: string;
  productName: string;
  image?: string;
  size?: string;
  color?: string;
  quantity: number;
  priceAtAdd: number;
  livePrice: number;
  availableQty: number;
}

export interface Cart {
  _id: string;
  userId?: string;
  sessionId?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  appliedCouponCode?: string;
  warnings?: { skuId: string; type: string; message: string }[];
}

// ─── Fetch Cart ───────────────────────────────────────────────────────────────
export const useGetCart = () => {
  return useQuery({
    queryKey: ['cart'],
    queryFn: async () => {
      const { data } = await api.get<{ status: string; data: { cart: Cart } }>('/cart');
      return data.data.cart;
    },
    staleTime: 30_000,
  });
};

// ─── Add to Cart ──────────────────────────────────────────────────────────────
export const useAddToCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { skuId: string; quantity: number }) => {
      const { data } = await api.post<{ status: string; data: { cart: Cart } }>('/cart/items', payload);
      return data.data.cart;
    },
    onSuccess: (cart) => {
      queryClient.setQueryData(['cart'], cart);
    },
  });
};

// ─── Update Quantity  (PATCH /cart/items/:skuId) ──────────────────────────────
export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ skuId, quantity }: { skuId: string; quantity: number }) => {
      const { data } = await api.patch<{ status: string; data: { cart: Cart } }>(`/cart/items/${skuId}`, { quantity });
      return data.data.cart;
    },
    onSuccess: (cart) => {
      queryClient.setQueryData(['cart'], cart);
    },
  });
};

// ─── Remove Item  (DELETE /cart/items/:skuId) ─────────────────────────────────
export const useRemoveCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (skuId: string) => {
      const { data } = await api.delete<{ status: string; data: { cart: Cart } }>(`/cart/items/${skuId}`);
      return data.data.cart;
    },
    onSuccess: (cart) => {
      queryClient.setQueryData(['cart'], cart);
    },
  });
};

// ─── Clear Cart ───────────────────────────────────────────────────────────────
export const useClearCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await api.delete('/cart');
    },
    onSuccess: () => {
      queryClient.setQueryData(['cart'], null);
    },
  });
};
