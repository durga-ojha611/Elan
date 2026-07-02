"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Product3DViewer } from './Product3DViewer';

interface ProductImage {
  url: string;
  altText: string;
  isPrimary: boolean;
}

interface ProductGalleryProps {
  images: ProductImage[];
  modelUrl?: string;
}

export function ProductGallery({ images, modelUrl }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [show3D, setShow3D] = useState(false);

  const mainImage = images[selectedIndex]?.url;

  return (
    <div className="flex flex-col gap-4">
      {/* Main Display Area */}
      <div className="aspect-[3/4] relative bg-surface/50 border border-border/50 flex items-center justify-center overflow-hidden">
        {show3D && modelUrl ? (
          <Product3DViewer modelUrl={modelUrl} />
        ) : mainImage ? (
          <Image 
            src={mainImage} 
            alt="Product image" 
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="text-foreground/30 font-sans text-sm uppercase tracking-widest">No Image</div>
        )}
      </div>

      {/* Thumbnails */}
      {(images.length > 1 || modelUrl) && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => { setSelectedIndex(idx); setShow3D(false); }}
              className={`relative overflow-hidden shrink-0 w-20 h-28 border transition-colors ${
                !show3D && selectedIndex === idx ? 'border-primary' : 'border-border/50 hover:border-accent'
              }`}
            >
              <Image src={img.url} alt="Thumbnail" fill sizes="80px" className="object-cover" />
            </button>
          ))}
          {modelUrl && (
            <button
              onClick={() => setShow3D(true)}
              className={`shrink-0 w-20 h-28 border flex items-center justify-center transition-colors ${
                show3D ? 'border-primary bg-primary/10' : 'border-border/50 hover:border-accent'
              }`}
            >
              <span className="font-sans text-[10px] uppercase tracking-widest text-foreground/70">3D View</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
