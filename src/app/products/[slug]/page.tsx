import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { ProductDetails } from '@/components/product/ProductDetails';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductTabs } from '@/components/product/ProductTabs';
import { RelatedProducts } from '@/components/product/RelatedProducts';
import api from '@/lib/api';
import type { Product } from '@/hooks/useProducts';
import { notFound } from 'next/navigation';
import Link from 'next/link';

async function getProduct(slug: string): Promise<Product | null> {
  try {
    const { data } = await api.get<{ status: string; data: { product: Product } }>(`/products/${slug}`);
    return data.data.product;
  } catch (e) {
    return null;
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const queryClient = new QueryClient();
  const { slug } = await params;

  await queryClient.prefetchQuery({
    queryKey: ['product', slug],
    queryFn: () => getProduct(slug),
  });

  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="min-h-screen px-4 md:px-8 py-6 max-w-[1400px] mx-auto text-foreground">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-foreground/50 mb-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/products?category=${product.category?.slug}`} className="hover:text-primary transition-colors">{product.category?.name || 'Category'}</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column: Image Gallery */}
          <div className="w-full">
            <ProductGallery images={product.images} modelUrl={product.model3DUrl} />
          </div>

          {/* Right Column: Product Details & Cart Actions */}
          <div className="w-full">
            <ProductDetails product={product} />
          </div>
        </div>

        {/* Bottom Section: Tabs */}
        <div className="mt-24">
          <ProductTabs product={product} />
        </div>

        {/* Bottom Section: You May Also Like */}
        <div className="mt-24 mb-24">
          <h2 className="font-serif text-2xl uppercase tracking-widest text-foreground mb-8">You May Also Like</h2>
          <RelatedProducts categorySlug={product.category?.slug} currentProductId={product._id} />
        </div>

      </div>
    </HydrationBoundary>
  );
}
