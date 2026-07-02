import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

export interface Product {
  _id: string;
  name: string;
  slug: string;
  brand?: string;
  description: string;
  shortDescription?: string;
  basePrice: number;
  averageRating?: number;
  reviewCount?: number;
  attributes?: { key: string; value: string }[];
  category?: {
    name: string;
    slug: string;
  };
  variants?: unknown[];
  skus?: {
    _id: string;
    skuCode: string;
    size: string;
    color?: string;
    colorHex?: string;
    price: number;
    stockQty: number;
    isActive: boolean;
  }[];
  images: {
    url: string;
    altText: string;
    isPrimary: boolean;
  }[];
  model3DUrl?: string;
  status: 'active' | 'draft' | 'archived';
}

export const useGetProducts = (category?: string, limit?: number) => {
  return useQuery({
    queryKey: ['products', category, limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category) params.set('category', category);
      if (limit) params.set('limit', String(limit));
      const url = `/products${params.toString() ? `?${params}` : ''}`;
      const { data } = await api.get<{ status: string; data: { products: Product[] } }>(url);
      return data.data.products;
    },
  });
};

export const useGetProduct = (slug: string) => {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const { data } = await api.get<{ status: string; data: { product: Product } }>(`/products/${slug}`);
      return data.data.product;
    },
    enabled: !!slug,
  });
};
