"use client";

import { useGetCart, useRemoveCartItem, useUpdateCartItem, useClearCart } from '@/hooks/useCart';
import { Minus, Plus, X, ShoppingBag, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartPage() {
  const { data: cart, isLoading } = useGetCart();
  const { mutate: updateQuantity, isPending: isUpdating } = useUpdateCartItem();
  const { mutate: removeItem } = useRemoveCartItem();
  const { mutate: clearCart, isPending: isClearing } = useClearCart();

  if (isLoading) {
    return (
      <div className="min-h-screen max-w-[1200px] mx-auto px-6 py-12">
        <div className="animate-pulse space-y-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex gap-6 py-6 border-b border-border/30">
              <div className="w-28 h-36 bg-surface" />
              <div className="flex-1 space-y-3 py-2">
                <div className="h-4 bg-surface w-1/2 rounded" />
                <div className="h-3 bg-surface w-1/4 rounded" />
                <div className="h-3 bg-surface w-1/5 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 text-foreground/50 px-6">
        <ShoppingBag size={72} strokeWidth={0.8} />
        <div className="text-center">
          <h1 className="font-serif text-3xl uppercase tracking-widest text-foreground mb-3">Your Cart is Empty</h1>
          <p className="font-sans text-sm text-foreground/50 mb-8">Looks like you haven&apos;t added anything yet.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-sans text-xs uppercase tracking-widest px-10 py-4 hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft size={14} />
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl uppercase tracking-widest text-foreground">
              Shopping Cart
            </h1>
            <p className="font-sans text-xs text-foreground/50 uppercase tracking-widest mt-1">
              {cart.items.reduce((s, i) => s + i.quantity, 0)} item{cart.items.reduce((s, i) => s + i.quantity, 0) !== 1 ? 's' : ''}
            </p>
          </div>
          <Link
            href="/products"
            className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-foreground/50 hover:text-primary transition-colors"
          >
            <ArrowLeft size={14} />
            Continue Shopping
          </Link>
        </div>

        {/* Warnings */}
        {cart.warnings && cart.warnings.length > 0 && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 space-y-1">
            {cart.warnings.map((w, i) => (
              <p key={i} className="font-sans text-xs text-amber-700">{w.message}</p>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* ── Cart Items ── */}
          <div className="lg:col-span-2">
            {/* Column headers */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-border/30 mb-2">
              <div className="col-span-6">
                <span className="font-sans text-[10px] uppercase tracking-widest text-foreground/40">Product</span>
              </div>
              <div className="col-span-2 text-center">
                <span className="font-sans text-[10px] uppercase tracking-widest text-foreground/40">Price</span>
              </div>
              <div className="col-span-2 text-center">
                <span className="font-sans text-[10px] uppercase tracking-widest text-foreground/40">Qty</span>
              </div>
              <div className="col-span-2 text-right">
                <span className="font-sans text-[10px] uppercase tracking-widest text-foreground/40">Total</span>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {cart.items.map((item) => (
                <motion.div
                  key={item.skuId}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-12 gap-4 py-6 border-b border-border/30 items-center"
                >
                  {/* Image + Name */}
                  <div className="col-span-12 md:col-span-6 flex gap-4">
                    <div className="relative w-20 h-28 shrink-0 border border-border/30 overflow-hidden">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.productName}
                          fill
                          sizes="(max-width: 768px) 80px, 80px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-surface flex items-center justify-center text-[9px] text-foreground/20 uppercase">
                          No Image
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col justify-center gap-1">
                      <h3 className="font-serif text-sm uppercase tracking-wide text-foreground leading-snug">
                        {item.productName}
                      </h3>
                      <div className="flex flex-col gap-0.5">
                        {item.size && (
                          <span className="font-sans text-[10px] text-foreground/50 uppercase tracking-wider">
                            Size: {item.size}
                          </span>
                        )}
                        {item.color && (
                          <span className="font-sans text-[10px] text-foreground/50 uppercase tracking-wider">
                            Color: {item.color}
                          </span>
                        )}
                      </div>
                      {/* Mobile: price */}
                      <p className="font-sans text-sm text-foreground mt-1 md:hidden">
                        ${item.livePrice.toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeItem(item.skuId)}
                        className="flex items-center gap-1 font-sans text-[10px] uppercase tracking-widest text-foreground/30 hover:text-primary transition-colors mt-2 w-fit"
                      >
                        <X size={11} /> Remove
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="hidden md:flex col-span-2 justify-center">
                    <span className="font-sans text-sm text-foreground">${item.livePrice.toFixed(2)}</span>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-6 md:col-span-2 flex justify-start md:justify-center">
                    <div className="flex items-center border border-border/50">
                      <button
                        onClick={() => updateQuantity({ skuId: item.skuId, quantity: item.quantity - 1 })}
                        disabled={isUpdating || item.quantity <= 1}
                        className="w-8 h-8 flex items-center justify-center text-foreground/50 hover:text-primary transition-colors disabled:opacity-30"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-sans text-sm w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity({ skuId: item.skuId, quantity: item.quantity + 1 })}
                        disabled={isUpdating || item.quantity >= item.availableQty}
                        className="w-8 h-8 flex items-center justify-center text-foreground/50 hover:text-primary transition-colors disabled:opacity-30"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Line Total */}
                  <div className="col-span-6 md:col-span-2 flex justify-end">
                    <span className="font-sans text-sm font-semibold text-foreground">
                      ${(item.livePrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Clear Cart */}
            <div className="flex justify-end mt-4">
              <button
                onClick={() => clearCart()}
                disabled={isClearing}
                className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-widest text-foreground/30 hover:text-primary transition-colors"
              >
                <Trash2 size={12} />
                Clear Cart
              </button>
            </div>
          </div>

          {/* ── Order Summary ── */}
          <div className="lg:col-span-1">
            <div className="border border-border/30 p-6 sticky top-44">
              <h2 className="font-serif text-lg uppercase tracking-widest text-foreground mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="font-sans text-xs uppercase tracking-widest text-foreground/50">Subtotal</span>
                  <span className="font-sans text-sm text-foreground">${cart.subtotal.toFixed(2)}</span>
                </div>
                {cart.discount > 0 && (
                  <div className="flex justify-between">
                    <span className="font-sans text-xs uppercase tracking-widest text-primary">Discount</span>
                    <span className="font-sans text-sm text-primary">−${cart.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="font-sans text-xs uppercase tracking-widest text-foreground/50">Shipping</span>
                  <span className="font-sans text-xs text-foreground/50">Calculated at checkout</span>
                </div>
                <div className="pt-4 border-t border-border/30 flex justify-between items-baseline">
                  <span className="font-sans text-sm uppercase tracking-widest text-foreground font-semibold">Total</span>
                  <span className="font-serif text-2xl text-foreground">${cart.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Coupon input */}
              {cart.appliedCouponCode ? (
                <div className="mb-4 px-3 py-2 bg-primary/10 border border-primary/20 flex items-center justify-between">
                  <span className="font-sans text-xs text-primary uppercase tracking-widest">
                    {cart.appliedCouponCode} applied
                  </span>
                </div>
              ) : (
                <div className="mb-4 flex gap-2">
                  <input
                    placeholder="Coupon code"
                    className="flex-1 border border-border/50 px-3 py-2 font-sans text-xs bg-transparent text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-colors"
                  />
                  <button className="px-4 py-2 border border-border/50 font-sans text-xs uppercase tracking-widest text-foreground hover:border-primary transition-colors">
                    Apply
                  </button>
                </div>
              )}

              <Link
                href="/checkout"
                className="w-full bg-primary text-primary-foreground uppercase tracking-widest text-xs font-semibold py-4 flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
              >
                Proceed to Checkout
                <ArrowRight size={14} />
              </Link>

              <p className="font-sans text-[9px] uppercase text-foreground/30 text-center mt-4 tracking-widest">
                Secure &amp; encrypted checkout
              </p>

              {/* Trust icons */}
              <div className="mt-6 pt-4 border-t border-border/20 flex justify-center gap-6">
                {['Free Returns', 'Secure Pay', 'ELAN Seal'].map(t => (
                  <span key={t} className="font-sans text-[9px] uppercase tracking-wider text-foreground/30">{t}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
