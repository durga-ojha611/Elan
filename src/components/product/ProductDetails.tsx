"use client";

import { useState } from 'react';
import type { Product } from '@/hooks/useProducts';
import { useAddToCart } from '@/hooks/useCart';
import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';

export function ProductDetails({ product }: { product: Product }) {
  const router = useRouter();
  type SKU = NonNullable<Product['skus']>[number];
  const skus = product.skus || [];
  const initialSku = skus.length > 0 ? (skus.find(s => s.isActive && s.stockQty > 0) || skus[0]) : null;

  const [selectedSku, setSelectedSku] = useState<SKU | null>(initialSku);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>(initialSku?.colorHex || '#000000');

  // Reset state when product prop changes without using useEffect
  const [prevProduct, setPrevProduct] = useState(product);
  if (product !== prevProduct) {
    setPrevProduct(product);
    const active = skus.find(s => s.isActive && s.stockQty > 0) || skus[0] || null;
    setSelectedSku(active);
    setSelectedColor(active?.colorHex || '#000000');
    setQuantity(1);
  }

  const { mutate: addToCart, isPending: isAddingToCart } = useAddToCart();
  const { openCart } = useCartStore();

  const handleAddToCart = () => {
    if (!selectedSku) return;
    addToCart(
      { skuId: selectedSku._id, quantity },
      { onSuccess: () => openCart() }
    );
  };

  const handleBuyNow = () => {
    if (!selectedSku) return;
    addToCart(
      { skuId: selectedSku._id, quantity },
      { onSuccess: () => router.push('/checkout') }
    );
  };

  const incrementQty = () => {
    if (selectedSku && quantity < selectedSku.stockQty) {
      setQuantity(q => q + 1);
    }
  };

  const decrementQty = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  // Mock colors for wireframe completeness if none exist in SKU
  const colors = skus.filter(s => s.colorHex).map(s => s.colorHex);
  const displayColors = colors.length > 0 ? Array.from(new Set(colors)) : ['#000000', '#D2B48C', '#808080'];
  const sizes = Array.from(new Set(skus.map(s => s.size))).filter(Boolean);

  return (
    <div className="flex flex-col h-full">
      
      {/* Title, Rating, Price */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl md:text-5xl text-foreground uppercase tracking-widest mb-4">
          {product.name}
        </h1>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`text-sm ${star <= Math.round(product.averageRating ?? 0) ? 'text-primary' : 'text-foreground/20'}`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="font-sans text-xs text-foreground/50">({product.reviewCount ?? 0} reviews)</span>
        </div>

        <p className="font-sans text-2xl font-light text-foreground mb-8">
          ${selectedSku ? (selectedSku.price * quantity).toFixed(2) : (product.basePrice * quantity).toFixed(2)}
        </p>
      </div>

      <div className="w-full h-px bg-border/50 mb-8" />

      {/* Color Selector */}
      <div className="mb-8">
        <h3 className="font-sans text-xs uppercase tracking-widest text-foreground/50 mb-4">Color</h3>
        <div className="flex gap-4">
          {displayColors.map((color, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedColor(color as string)}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                selectedColor === color ? 'border-primary scale-110' : 'border-transparent hover:scale-110'
              }`}
              style={{ backgroundColor: color as string, outline: selectedColor === color ? '1px solid currentColor' : '1px solid #ccc', outlineOffset: '2px' }}
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
      </div>

      {/* Size Selector */}
      {sizes.length > 0 && sizes[0] !== 'One Size' && (
        <div className="mb-8">
          <h3 className="font-sans text-xs uppercase tracking-widest text-foreground/50 mb-4">Size</h3>
          <div className="flex flex-wrap gap-3">
            {skus.map((sku) => (
              <button
                key={sku._id}
                onClick={() => {
                  setSelectedSku(sku);
                  setQuantity(1);
                }}
                disabled={sku.stockQty <= 0}
                className={`w-12 h-10 border flex items-center justify-center font-sans text-xs uppercase tracking-widest transition-colors duration-300 ${
                  selectedSku?._id === sku._id 
                    ? 'border-primary bg-primary text-primary-foreground' 
                    : sku.stockQty <= 0 
                      ? 'border-border/20 text-foreground/20 cursor-not-allowed line-through' 
                      : 'border-border/50 text-foreground hover:border-accent'
                }`}
              >
                {sku.size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity Selector */}
      <div className="mb-8">
        <div className="inline-flex items-center border border-border/50">
          <button 
            onClick={decrementQty}
            className="w-10 h-10 flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors"
            disabled={quantity <= 1}
          >
            -
          </button>
          <span className="w-12 text-center font-sans text-sm">{quantity}</span>
          <button 
            onClick={incrementQty}
            className="w-10 h-10 flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors"
            disabled={!selectedSku || quantity >= selectedSku.stockQty}
          >
            +
          </button>
        </div>
        {selectedSku && selectedSku.stockQty <= 10 && selectedSku.stockQty > 0 && (
          <p className="font-sans text-xs text-primary uppercase tracking-widest mt-3">
            Only {selectedSku.stockQty} left in stock
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-4 mb-10 max-w-sm">
        <button 
          className="w-full py-4 border border-border/50 text-foreground uppercase tracking-widest text-sm font-semibold hover:border-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isAddingToCart || !selectedSku || selectedSku.stockQty <= 0}
          onClick={handleAddToCart}
        >
          {isAddingToCart ? 'Adding to Cart...' : selectedSku && selectedSku.stockQty <= 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>

        <button
          className="w-full py-4 border border-transparent bg-primary text-primary-foreground uppercase tracking-widest text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isAddingToCart || !selectedSku || selectedSku.stockQty <= 0}
          onClick={handleBuyNow}
        >
          Buy Now
        </button>
      </div>

      <div className="w-full h-px bg-border/50 mb-8" />

      {/* Delivery & Return Info */}
      <div className="space-y-4">
        <div>
          <p className="font-sans text-sm text-foreground/80 mb-1">
            <span className="font-semibold text-foreground mr-2">Delivery estimate:</span> 
            3-5 Business Days
          </p>
          <p className="font-sans text-xs text-foreground/50 uppercase tracking-widest">Complimentary global shipping on orders over $500.</p>
        </div>
        <div>
          <p className="font-sans text-sm text-foreground/80 mb-1">
            <span className="font-semibold text-foreground mr-2">Return policy:</span> 
            30-day complimentary returns.
          </p>
          <p className="font-sans text-xs text-foreground/50 uppercase tracking-widest">Items must be in original condition.</p>
        </div>
      </div>

    </div>
  );
}
