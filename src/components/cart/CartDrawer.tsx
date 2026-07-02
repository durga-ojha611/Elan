"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';
import { useGetCart, useRemoveCartItem, useUpdateCartItem } from '@/hooks/useCart';
import { X, Minus, Plus, ShoppingBag, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function CartDrawer() {
  const { isOpen, closeCart } = useCartStore();
  const { data: cart, isLoading } = useGetCart();
  const { mutate: updateQuantity, isPending: isUpdating } = useUpdateCartItem();
  const { mutate: removeItem, isPending: isRemoving } = useRemoveCartItem();

  const itemCount = cart?.items?.length ?? 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-[420px] bg-background z-50 shadow-2xl flex flex-col border-l border-border/40"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border/40">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-primary" />
                <h2 className="font-serif text-xl uppercase tracking-widest text-foreground">
                  Cart
                </h2>
                {itemCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="w-8 h-8 flex items-center justify-center text-foreground/50 hover:text-primary transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {isLoading ? (
                <div className="flex flex-col gap-0">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4 px-6 py-5 border-b border-border/30 animate-pulse">
                      <div className="w-20 h-28 bg-surface shrink-0" />
                      <div className="flex-1 space-y-2 pt-1">
                        <div className="h-3 bg-surface w-3/4 rounded" />
                        <div className="h-3 bg-surface w-1/3 rounded" />
                        <div className="h-3 bg-surface w-1/4 rounded mt-4" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : !cart || cart.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-foreground/40 gap-6 py-24">
                  <ShoppingBag size={56} strokeWidth={1} />
                  <div className="text-center">
                    <p className="font-sans uppercase tracking-widest text-sm mb-2">Your cart is empty</p>
                    <p className="font-sans text-xs text-foreground/30">Add items to get started.</p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="mt-2 px-8 py-3 bg-primary text-primary-foreground font-sans text-xs uppercase tracking-widest hover:bg-primary/90 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="flex flex-col">
                  {/* Warnings */}
                  {cart.warnings && cart.warnings.length > 0 && (
                    <div className="mx-6 mt-4 mb-2 p-3 bg-primary/10 border border-primary/20 flex items-start gap-2">
                      <AlertCircle size={14} className="text-primary mt-0.5 shrink-0" />
                      <div className="space-y-1">
                        {cart.warnings.map((w, i) => (
                          <p key={i} className="font-sans text-xs text-primary">{w.message}</p>
                        ))}
                      </div>
                    </div>
                  )}

                  {cart.items.map((item) => (
                    <div key={item.skuId} className="flex gap-4 px-6 py-5 border-b border-border/30 group">
                      {/* Product Image */}
                      <div className="relative w-20 h-28 bg-surface shrink-0 overflow-hidden border border-border/30">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.productName}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[9px] text-foreground/20 uppercase tracking-wider text-center px-1">
                            No Image
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="flex flex-col flex-1 py-0.5">
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <h3 className="font-serif text-sm uppercase leading-tight text-foreground">
                            {item.productName}
                          </h3>
                          <button
                            onClick={() => removeItem(item.skuId)}
                            disabled={isRemoving}
                            className="text-foreground/30 hover:text-primary transition-colors mt-0.5 shrink-0"
                          >
                            <X size={14} />
                          </button>
                        </div>

                        {/* Size / Color */}
                        <div className="flex gap-3 mb-auto">
                          {item.size && (
                            <span className="font-sans text-[10px] text-foreground/50 uppercase tracking-wider">
                              Size: {item.size}
                            </span>
                          )}
                          {item.color && (
                            <span className="font-sans text-[10px] text-foreground/50 uppercase tracking-wider">
                              {item.color}
                            </span>
                          )}
                        </div>

                        {/* Price drift warning */}
                        {item.livePrice !== item.priceAtAdd && (
                          <p className="font-sans text-[10px] text-amber-600 mt-1">
                            Price updated: ${item.livePrice.toFixed(2)}
                          </p>
                        )}

                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity */}
                          <div className="flex items-center border border-border/50">
                            <button
                              className="w-7 h-7 flex items-center justify-center text-foreground/50 hover:text-primary transition-colors disabled:opacity-30"
                              disabled={isUpdating || item.quantity <= 1}
                              onClick={() => updateQuantity({ skuId: item.skuId, quantity: item.quantity - 1 })}
                            >
                              <Minus size={11} />
                            </button>
                            <span className="font-sans text-xs w-6 text-center">{item.quantity}</span>
                            <button
                              className="w-7 h-7 flex items-center justify-center text-foreground/50 hover:text-primary transition-colors disabled:opacity-30"
                              disabled={isUpdating || item.quantity >= item.availableQty}
                              onClick={() => updateQuantity({ skuId: item.skuId, quantity: item.quantity + 1 })}
                            >
                              <Plus size={11} />
                            </button>
                          </div>
                          {/* Line total */}
                          <span className="font-sans text-sm font-medium text-foreground">
                            ${(item.livePrice * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart && cart.items.length > 0 && (
              <div className="px-6 py-5 border-t border-border/40 bg-background">
                <div className="space-y-2 mb-5">
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-xs uppercase tracking-widest text-foreground/50">Subtotal</span>
                    <span className="font-sans text-sm text-foreground">${cart.subtotal.toFixed(2)}</span>
                  </div>
                  {cart.discount > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="font-sans text-xs uppercase tracking-widest text-primary">Discount</span>
                      <span className="font-sans text-sm text-primary">−${cart.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-2 border-t border-border/30">
                    <span className="font-sans text-xs uppercase tracking-widest text-foreground font-semibold">Total</span>
                    <span className="font-serif text-lg text-foreground">${cart.total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="w-full mb-3 border border-border/50 text-foreground uppercase tracking-widest text-xs font-semibold py-3.5 flex items-center justify-center hover:border-foreground transition-colors"
                >
                  View Cart
                </Link>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full bg-primary text-primary-foreground uppercase tracking-widest text-xs font-semibold py-3.5 flex items-center justify-center hover:bg-primary/90 transition-colors"
                >
                  Checkout
                </Link>
                <p className="font-sans text-[9px] uppercase text-foreground/30 text-center mt-3 tracking-widest">
                  Shipping &amp; taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
