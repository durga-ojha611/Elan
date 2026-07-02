"use client";

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type { Product } from '@/hooks/useProducts';
import { Heart } from 'lucide-react';
import { useAddToWishlist, useRemoveFromWishlist, useGetWishlist } from '@/hooks/useWishlist';
import { useAuthStore } from '@/store/useAuthStore';

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const primaryImage = product.images?.find((img) => img.isPrimary)?.url || product.images?.[0]?.url;
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  // Get first available SKU ID
  const firstSkuId = product.skus?.[0]?._id;

  // Wishlist state
  const { data: wishlist } = useGetWishlist();
  const { mutate: addToWishlist, isPending: isAdding } = useAddToWishlist();
  const { mutate: removeFromWishlist, isPending: isRemoving } = useRemoveFromWishlist();

  const isWishlisted = wishlist?.items?.some((item) => item.productId === product._id) ?? false;
  const isLoadingWishlist = isAdding || isRemoving;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (!firstSkuId) return;

    if (isWishlisted) {
      const wishlistItem = wishlist?.items?.find((item) => item.productId === product._id);
      if (wishlistItem?.skuId) {
        removeFromWishlist(wishlistItem.skuId);
      }
    } else {
      addToWishlist({ skuId: firstSkuId });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative flex flex-col w-full bg-surface border border-border/50 hover:border-accent transition-colors duration-300"
    >
      <Link href={`/products/${product.slug}`} className="relative aspect-[3/4] w-full overflow-hidden bg-background">
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-foreground/30 font-sans text-sm">
            No Image Available
          </div>
        )}

        {/* Hover overlay for View Details CTA */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div
            className="w-full bg-primary text-primary-foreground py-3 uppercase tracking-widest text-xs font-semibold flex items-center justify-center gap-2 transition-transform duration-300 translate-y-4 group-hover:translate-y-0"
          >
            View Details
          </div>
        </div>

        {/* Heart / Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          disabled={isLoadingWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-md
                     opacity-0 group-hover:opacity-100 transition-all duration-300
                     hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isWishlisted ? 'liked' : 'unliked'}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Heart
                size={18}
                className={isWishlisted
                  ? 'fill-rose-500 text-rose-500'
                  : 'fill-transparent text-rose-400'}
              />
            </motion.div>
          </AnimatePresence>
        </button>
      </Link>

      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-serif text-lg text-foreground uppercase tracking-wide truncate">
          {product.name}
        </h3>
        <p className="font-sans text-foreground/70 text-sm">${product.basePrice.toFixed(2)}</p>
      </div>
    </motion.div>
  );
}
