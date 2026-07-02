"use client";

import { useGetProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/product/ProductCard';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function FeaturedGrid() {
  const { data: products, isLoading } = useGetProducts(undefined, 340);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] bg-surface/60 animate-pulse rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {(products || []).map((product, index) => (
        <ProductCard key={product._id} product={product} index={index} />
      ))}
    </div>
  );
}



export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-36 md:py-48 overflow-hidden border-b border-white/10 bg-[#38140f] text-white">
        
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative font-sans text-xs uppercase tracking-[0.4em] text-white/60 mb-6"
        >
          New Collection — 2026
        </motion.span>
 
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative font-serif text-5xl md:text-8xl uppercase tracking-[0.12em] text-white mb-6 leading-none"
        >
          Dressed in
          <br />
          <span className="text-[#e6bdba]">Silence</span>
        </motion.h1>
 
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative font-sans text-sm text-white/70 max-w-md mx-auto uppercase tracking-widest leading-loose mb-12"
        >
          Luxury is not about loudness.
          It is precision, restraint, and craft.
        </motion.p>
 
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex flex-col sm:flex-row gap-4 items-center"
        >
          <Link
            href="/products"
            className="bg-primary text-primary-foreground px-10 py-4 font-semibold uppercase tracking-widest text-sm flex items-center gap-3 hover:bg-primary/90 transition-colors"
          >
            Shop All
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/products?category=apparel"
            className="border border-white/30 text-white px-10 py-4 font-semibold uppercase tracking-widest text-sm flex items-center gap-3 hover:border-white hover:text-white/90 transition-colors"
          >
            New Arrivals
          </Link>
        </motion.div>
      </section>

      {/* ── FEATURED PRODUCTS ────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="font-serif text-3xl uppercase tracking-widest text-foreground">Featured</h2>
            <div className="w-12 h-[1px] bg-primary mt-3" />
          </div>
          <Link href="/products" className="font-sans text-xs uppercase tracking-widest text-foreground/60 hover:text-primary flex items-center gap-2 transition-colors">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        <FeaturedGrid />
      </section>



      {/* ── BRAND STRIP ──────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/10 bg-[#38140f] text-white">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="font-serif text-4xl uppercase tracking-widest text-white">The ELAN Standard</h2>
          <div className="w-16 h-[1px] bg-primary" />
          <p className="font-sans text-sm text-white/70 uppercase tracking-widest leading-loose max-w-lg">
            Every thread, every stitch, every material is chosen with singular intent — perfection in silence.
          </p>
          <Link
            href="/products"
            className="mt-4 bg-primary text-primary-foreground px-12 py-4 font-semibold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors"
          >
            Explore the Full Collection
          </Link>
        </div>
      </section>

    </div>
  );
}
