"use client";

import { useGetProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/product/ProductCard';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

const categories = [
  { slug: 'apparel', label: 'Apparels' },
  { slug: 'makeup', label: 'Makeup' },
  { slug: 'shoes', label: 'Shoes' },
  { slug: 'bags', label: 'Bags' },
  { slug: 'accessories', label: 'Accessories' },
];

function ProductGrid() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category') || undefined;
  const [sort, setSort] = useState('');

  const { data: products, isLoading, error } = useGetProducts(category);

  const categoryLabel = categories.find(c => c.slug === category)?.label || 'All Products';

  const sortedProducts = [...(products || [])].sort((a, b) => {
    if (sort === 'price-asc') return a.basePrice - b.basePrice;
    if (sort === 'price-desc') return b.basePrice - a.basePrice;
    return 0;
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Page Header */}
      <div className="flex items-end justify-between border-b border-border/50 pb-8">
        <div>
          <h1 className="font-serif text-4xl md:text-5xl uppercase tracking-widest text-foreground">
            {categoryLabel}
          </h1>
          <div className="w-12 h-[1px] bg-primary mt-3" />
        </div>
        <div className="flex items-center gap-4">
          <SlidersHorizontal size={16} className="text-foreground/50" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-surface border border-border/50 text-foreground font-sans text-xs uppercase tracking-widest px-4 py-2 outline-none focus:border-primary transition-colors"
          >
            <option value="">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category nav tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        <Link
          href="/products"
          className={`font-sans text-xs uppercase tracking-widest px-4 py-2 border transition-colors ${
            !category
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border/50 text-foreground/60 hover:border-primary hover:text-primary'
          }`}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/products?category=${cat.slug}`}
            className={`font-sans text-xs uppercase tracking-widest px-4 py-2 border transition-colors ${
              category === cat.slug
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border/50 text-foreground/60 hover:border-primary hover:text-primary'
            }`}
          >
            {cat.label}
          </Link>
        ))}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-surface/60 animate-pulse" />
          ))}
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="py-24 text-center font-sans text-primary text-sm">
          Unable to load collection. Please try again.
        </div>
      )}

      {/* Products Grid */}
      {!isLoading && !error && (
        <>
          <p className="font-sans text-xs text-foreground/50 uppercase tracking-widest">
            {sortedProducts.length} products
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedProducts.map((product, index) => (
              <ProductCard key={product._id} product={product} index={index} />
            ))}
            {sortedProducts.length === 0 && (
              <div className="col-span-full py-24 text-center font-serif text-foreground/40 text-xl uppercase tracking-widest">
                No products found.
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen px-6 md:px-12 py-12 max-w-[1400px] mx-auto">
      <Suspense fallback={
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-surface/60 animate-pulse" />
          ))}
        </div>
      }>
        <ProductGrid />
      </Suspense>
    </div>
  );
}
