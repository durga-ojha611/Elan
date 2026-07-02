import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import Link from 'next/link';

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-20 px-8 flex flex-col items-center">
      <Link href="/" className="font-serif text-3xl tracking-widest uppercase font-bold mb-16 hover:text-primary transition-colors">
        ELAN
      </Link>
      
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left Side: Order Summary (Simplified for now) */}
        <div className="flex flex-col gap-6">
          <h2 className="font-serif text-2xl uppercase tracking-widest border-b border-border/50 pb-4">
            Order Summary
          </h2>
          <p className="font-sans text-sm text-foreground/70">
            Please review your items in the cart drawer before proceeding. 
            All transactions are secure and encrypted.
          </p>
          <div className="p-6 bg-surface border border-border/50 mt-4">
             <p className="font-serif text-sm uppercase text-center text-foreground/50">
               Complimentary Shipping Applied
             </p>
          </div>
        </div>

        {/* Right Side: Payment Form */}
        <div>
          <CheckoutForm />
        </div>

      </div>
    </div>
  );
}
