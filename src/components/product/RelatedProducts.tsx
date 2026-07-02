"use client";

import { useGetProducts } from '@/hooks/useProducts';
import { ProductCard } from './ProductCard';

export function RelatedProducts({ categorySlug, currentProductId }: { categorySlug?: string, currentProductId: string }) {
  const { data: products, isLoading } = useGetProducts(categorySlug, 5); // Fetch 5 to ensure we get 4 after filtering current

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] bg-surface/60 animate-pulse rounded-lg" />
        ))}
      </div>
    );
  }

  const related = (products || [])
    .filter(p => p._id !== currentProductId)
    .slice(0, 4);

  if (related.length === 0) {
    return <p className="text-foreground/50 font-sans text-sm">No related products found.</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {related.map((product, index) => (
        <ProductCard key={product._id} product={product} index={index} />
      ))}
    </div>
  );
}
