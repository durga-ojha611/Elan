"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Heart, ShoppingBag, User, Briefcase, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { useGetCart } from '@/hooks/useCart';
import { useAuthStore } from '@/store/useAuthStore';

const NAV_LINKS = [
  { label: 'Apparels', slug: 'apparel' },
  { label: 'Makeup',   slug: 'makeup' },
  { label: 'Shoes',    slug: 'shoes' },
  { label: 'Bags',     slug: 'bags' },
  { label: 'Accessories', slug: 'accessories' },
];

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { toggleCart } = useCartStore();
  const { data: cart } = useGetCart();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const cartItemCount = cart?.items?.length || 0;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-border/40 shadow-sm">
      {/* Top Row: Logo, Search, Action Icons */}
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        
        {/* Logo */}
        <Link href="/" className="font-serif text-3xl tracking-widest text-foreground uppercase font-bold shrink-0">
          ELAN
        </Link>
        
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative">
          <div className="flex items-center bg-foreground/5 rounded-lg px-4 py-2.5 border border-border/20 focus-within:border-primary/50 transition-colors">
            <Search size={18} className="text-foreground/40 mr-3" />
            <input 
              type="text" 
              placeholder="Search for apparel, makeup, shoes, bags, accessories..." 
              value={searchQuery}
              onChange={handleSearch}
              className="bg-transparent border-none outline-none font-sans text-sm w-full text-foreground placeholder:text-foreground/40"
            />
          </div>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-8 shrink-0">
          <Link href={mounted && isAuthenticated ? '/profile' : '/login'} className="flex flex-col items-center hover:text-primary transition-colors gap-1 text-foreground/80">
            <User size={20} />
            <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">Profile</span>
          </Link>

          <Link href="/wishlist" className="flex flex-col items-center hover:text-primary transition-colors gap-1 text-foreground/80">
            <Heart size={20} />
            <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">Wishlist</span>
          </Link>
          
          <button 
            className="flex flex-col items-center hover:text-primary transition-colors relative gap-1 text-foreground/80 cursor-pointer"
            onClick={toggleCart}
          >
            <div className="relative">
              <ShoppingBag size={20} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-primary text-primary-foreground text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-sans font-bold">
                  {cartItemCount}
                </span>
              )}
            </div>
            <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">Cart</span>
          </button>

          <Link href="/capital-partner" className="flex flex-col items-center hover:text-primary transition-colors gap-1 text-foreground/80">
            <Briefcase size={20} />
            <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">Capital Partner</span>
          </Link>

          <Link href="/curator" className="flex flex-col items-center hover:text-primary transition-colors gap-1 text-foreground/80">
            <Sparkles size={20} />
            <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">Curator</span>
          </Link>
        </div>

      </div>

      {/* Bottom Row: Category Navigation Links */}
      <div className="border-t border-border/10 bg-white">
        <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-center gap-10">
          {NAV_LINKS.map((item) => (
            <Link 
              key={item.slug}
              href={`/products?category=${item.slug}`}
              className={`font-sans uppercase tracking-widest text-xs font-semibold transition-colors py-2 border-b-2 ${
                pathname.includes(`category=${item.slug}`) 
                  ? 'border-primary text-primary' 
                  : 'border-transparent hover:border-primary/50 hover:text-primary'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
