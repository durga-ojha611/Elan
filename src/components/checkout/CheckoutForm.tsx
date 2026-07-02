"use client";

import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Lock, CreditCard } from 'lucide-react';
import { useGetCart } from '@/hooks/useCart';
import api from '@/lib/api';

export function CheckoutForm() {
  const { data: cart } = useGetCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError(null);

    // Generate the mandated Idempotency-Key (UUID) to prevent duplicate charges
    const idempotencyKey = uuidv4();

    try {
      // Simulate backend checkout request using the idempotency key
      // In reality, this would hit /api/checkout to get the Stripe clientSecret,
      // and then call stripe.confirmCardPayment().
      console.log('Initiating checkout with Idempotency-Key:', idempotencyKey);
      
      // Simulated delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert('Order placed successfully! Idempotency Key: ' + idempotencyKey);
      
    } catch (err) {
      const error = err as Error;
      setError(error.message || 'Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto flex flex-col gap-8">
      <div className="flex items-center gap-2 text-foreground/70 justify-center mb-4 border-b border-border/50 pb-8">
        <Lock size={16} />
        <span className="font-sans text-xs uppercase tracking-widest">Secure Encrypted Checkout</span>
      </div>

      {error && (
        <div className="p-4 bg-primary/10 border border-primary/20 text-primary font-sans text-sm">
          {error}
        </div>
      )}

      {/* Styled placeholder for Stripe Elements */}
      <div className="flex flex-col gap-4">
        <h3 className="font-serif text-xl uppercase text-foreground">Payment Details</h3>
        
        <div className="flex flex-col gap-4 p-6 bg-surface border border-border/50">
          
          <div className="flex items-center justify-between border border-border/50 p-4">
            <input 
              type="text" 
              placeholder="Card Number" 
              className="bg-transparent border-none outline-none font-sans text-sm w-full"
              required
            />
            <CreditCard size={20} className="text-foreground/40" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-border/50 p-4">
              <input 
                type="text" 
                placeholder="MM / YY" 
                className="bg-transparent border-none outline-none font-sans text-sm w-full"
                required
              />
            </div>
            <div className="border border-border/50 p-4">
              <input 
                type="text" 
                placeholder="CVC" 
                className="bg-transparent border-none outline-none font-sans text-sm w-full"
                required
              />
            </div>
          </div>

        </div>
        <p className="font-sans text-[10px] text-foreground/50 uppercase tracking-widest">
          This is a styled placeholder ready for the official Stripe Elements integration.
        </p>
      </div>

      <button 
        type="submit"
        disabled={isProcessing || !cart || cart.items.length === 0}
        className="w-full py-5 bg-primary text-primary-foreground uppercase tracking-widest text-sm font-semibold flex items-center justify-center hover:bg-primary/90 transition-colors duration-300 disabled:opacity-70 mt-4"
      >
        {isProcessing ? 'Processing Payment...' : `Pay $${cart?.total?.toFixed(2) ?? '0.00'}`}
      </button>

    </form>
  );
}
