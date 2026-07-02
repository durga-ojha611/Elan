import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ELAN | Luxury Fashion & Accessories",
  description: "Discover the new standard in luxury fashion, shoes, bags, makeup and accessories. Uncompromising quality, unparalleled design.",
  openGraph: {
    title: "ELAN | Luxury Fashion",
    description: "Premium fashion and accessories. Crafted with silence and precision.",
    siteName: "ELAN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cinzel.variable} antialiased min-h-screen bg-background text-foreground`}>
        <Providers>
          <Navbar />
          <CartDrawer />
          {/* Main content pushed down to account for fixed navbar */}
          <main className="pt-40">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
