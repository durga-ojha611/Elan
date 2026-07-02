"use client";

import { useEffect, useState } from 'react';

// This is a placeholder for the actual 3D viewer using @react-three/fiber
// and @react-three/drei, ensuring it is lazy-loaded and doesn't block SSR.
export function Product3DViewer({ modelUrl }: { modelUrl?: string }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading the 3D model engine
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [modelUrl]);

  return (
    <div className="w-full h-[600px] bg-background border border-border/50 flex flex-col items-center justify-center relative overflow-hidden">
      {isLoading ? (
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <p className="font-sans text-xs uppercase tracking-widest text-foreground/50">Loading 3D Viewer...</p>
        </div>
      ) : (
        <div className="text-center p-8">
          <div className="w-32 h-32 mx-auto border border-dashed border-foreground/30 flex items-center justify-center mb-4">
            <span className="font-serif text-2xl text-foreground/30">3D</span>
          </div>
          <p className="font-sans text-sm text-foreground/70 max-w-xs mx-auto">
            Interactive 3D model viewer placeholder. <br/>
            <span className="text-xs opacity-70">Model: {modelUrl || 'default.glb'}</span>
          </p>
          <p className="font-sans text-xs text-foreground/40 mt-4 uppercase tracking-widest">
            Drag to Rotate • Scroll to Zoom
          </p>
        </div>
      )}
    </div>
  );
}

// Next.js standard export for next/dynamic
export default Product3DViewer;
