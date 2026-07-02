"use client";

import { useState } from 'react';
import type { Product } from '@/hooks/useProducts';

export function ProductTabs({ product }: { product: Product }) {
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');

  const tabs: { id: 'description' | 'specs' | 'reviews'; label: string }[] = [
    { id: 'description', label: 'Description' },
    { id: 'specs', label: 'Specs' },
    { id: 'reviews', label: `Reviews (${product.reviewCount ?? 0})` },
  ];

  return (
    <div className="w-full border border-border/30">
      {/* Tab Headers */}
      <div className="flex items-center border-b border-border/30">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-4 font-sans text-xs uppercase tracking-widest transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-primary text-primary-foreground'
                : 'text-foreground/50 hover:text-foreground hover:bg-surface/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-8 min-h-[180px]">
        {activeTab === 'description' && (
          <p className="text-foreground/80 font-sans leading-loose text-sm max-w-3xl">
            {product.description || 'No description available.'}
          </p>
        )}

        {activeTab === 'specs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0 max-w-3xl">
            {[
              { label: 'Brand', value: product.brand || 'ELAN' },
              { label: 'SKU', value: product.skus?.[0]?.skuCode || 'N/A' },
              { label: 'Material', value: 'Premium Quality' },
              { label: 'Origin', value: 'Italy' },
              ...(product.attributes || []).map(a => ({ label: a.key, value: a.value })),
            ].map((row) => (
              <div key={row.label} className="flex justify-between py-3 border-b border-border/20">
                <span className="font-sans text-xs uppercase tracking-widest text-foreground/50">{row.label}</span>
                <span className="font-sans text-sm text-foreground">{row.value}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-8 max-w-3xl">
            {product.reviewCount === 0 ? (
              <p className="text-foreground/50 font-sans text-sm">No reviews yet. Be the first!</p>
            ) : (
              <>
                <div className="pb-8 border-b border-border/30">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex text-primary text-sm">★★★★★</div>
                    <span className="font-sans text-xs font-semibold text-foreground">Sarah M.</span>
                    <span className="font-sans text-xs text-foreground/40 ml-auto">Oct 12, 2025</span>
                  </div>
                  <p className="font-sans text-sm text-foreground/80 leading-relaxed">
                    Absolutely stunning craftsmanship. The fit is perfect and the materials feel incredibly premium. Worth every penny.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex text-primary text-sm">★★★★☆</div>
                    <span className="font-sans text-xs font-semibold text-foreground">James T.</span>
                    <span className="font-sans text-xs text-foreground/40 ml-auto">Sep 04, 2025</span>
                  </div>
                  <p className="font-sans text-sm text-foreground/80 leading-relaxed">
                    Very high quality and beautiful design. Shipping was slightly delayed but customer service was excellent.
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
