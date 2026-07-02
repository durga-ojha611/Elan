"use client";

import { useGetWishlist, useRemoveFromWishlist, useMoveToCart } from '@/hooks/useWishlist';
import { useAuthStore } from '@/store/useAuthStore';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Trash2, Heart, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useState, useEffect } from 'react';

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const { user } = useAuthStore();
  const { data: wishlist, isLoading, error } = useGetWishlist();
  const { mutate: removeItem, isPending: isRemoving } = useRemoveFromWishlist();
  const { mutate: moveToCart, isPending: isMoving } = useMoveToCart();
  const { openCart } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <p className="font-serif text-foreground/50 animate-pulse uppercase tracking-widest text-sm">
          Loading...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <Heart size={48} className="text-primary/40 mb-6" />
        <h1 className="font-serif text-3xl uppercase tracking-widest mb-4">Your Wishlist</h1>
        <p className="font-sans text-sm text-foreground/60 max-w-sm uppercase tracking-wider leading-relaxed mb-8">
          Please sign in to view and manage your curated collection.
        </p>
        <Link
          href="/login"
          className="bg-primary text-primary-foreground px-10 py-4 font-semibold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors"
        >
          Sign In
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <p className="font-serif text-foreground/50 animate-pulse uppercase tracking-widest text-sm">
          Loading your wishlist...
        </p>
      </div>
    );
  }

  if (error || !wishlist) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center text-primary font-sans text-sm">
        Unable to load wishlist. Please try again.
      </div>
    );
  }

  const items = wishlist.items || [];

  return (
    <div className="min-h-screen px-6 md:px-12 py-12 max-w-[1400px] mx-auto">
      <div className="mb-12">
        <h1 className="font-serif text-4xl uppercase tracking-widest text-foreground">
          My Wishlist
        </h1>
        <div className="w-12 h-[1px] bg-primary mt-3 mb-2" />
        <p className="font-sans text-xs text-foreground/50 uppercase tracking-widest">
          {items.length} Curated Items
        </p>
      </div>

      {items.length === 0 ? (
        <div className="py-24 text-center">
          <Heart size={36} className="text-foreground/20 mx-auto mb-6" />
          <p className="font-serif text-lg uppercase tracking-widest text-foreground/50 mb-8">
            Your wishlist is empty.
          </p>
          <Link
            href="/products"
            className="bg-primary text-primary-foreground px-10 py-4 font-semibold uppercase tracking-widest text-sm inline-flex items-center gap-3 hover:bg-primary/90 transition-colors"
          >
            Explore Collection
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="group relative flex flex-col bg-surface border border-border/50 hover:border-accent transition-colors duration-300"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-background">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.productName}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-foreground/30 font-sans text-sm">
                    No Image Available
                  </div>
                )}

                {/* Quick actions overlays */}
                <div className="absolute top-4 right-4 z-10">
                  <button
                    onClick={() => removeItem(item.skuId)}
                    disabled={isRemoving}
                    className="bg-surface/90 hover:bg-primary hover:text-primary-foreground p-3 transition-colors border border-border/30 disabled:opacity-50"
                    title="Remove from Wishlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif text-lg text-foreground uppercase tracking-wide truncate">
                    {item.productName}
                  </h3>
                  {item.size && (
                    <p className="font-sans text-xs text-foreground/50 uppercase tracking-widest">
                      Size: {item.size}
                    </p>
                  )}
                  {item.color && (
                    <p className="font-sans text-xs text-foreground/50 uppercase tracking-widest">
                      Color: {item.color}
                    </p>
                  )}
                  <p className="font-sans text-foreground/70 text-sm mt-1">
                    ${item.priceAtSave.toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() =>
                    moveToCart(
                      { skuId: item.skuId },
                      { onSuccess: () => openCart() }
                    )
                  }
                  disabled={isMoving}
                  className="w-full bg-primary text-primary-foreground py-3 uppercase tracking-widest text-xs font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-70"
                >
                  <ShoppingBag size={14} /> Move to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
