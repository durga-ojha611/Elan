import { Inter, Cinzel } from "next/font/google";
import Link from 'next/link';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cinzel.variable} antialiased min-h-screen bg-background text-foreground flex`}>
        
        {/* Admin Sidebar */}
        <aside className="w-64 bg-surface border-r border-border/50 flex flex-col h-screen sticky top-0">
          <div className="p-6 border-b border-border/50">
            <Link href="/" className="font-serif text-2xl tracking-widest uppercase font-bold hover:text-primary transition-colors">
              ELAN
            </Link>
            <p className="font-sans text-[10px] uppercase tracking-widest text-primary mt-2">Admin Panel</p>
          </div>
          
          <nav className="flex-1 p-4 flex flex-col gap-2">
            <Link href="/admin" className="p-3 bg-primary/10 text-primary font-sans text-sm uppercase tracking-widest border border-primary/20">
              Dashboard
            </Link>
            <Link href="/admin/inventory" className="p-3 hover:bg-background text-foreground/70 hover:text-primary font-sans text-sm uppercase tracking-widest transition-colors">
              Inventory
            </Link>
            <Link href="/admin/orders" className="p-3 hover:bg-background text-foreground/70 hover:text-primary font-sans text-sm uppercase tracking-widest transition-colors">
              Orders
            </Link>
          </nav>
          
          <div className="p-4 border-t border-border/50">
            <Link href="/" className="p-3 block text-center border border-border/50 hover:bg-background font-sans text-xs uppercase tracking-widest transition-colors">
              Back to Store
            </Link>
          </div>
        </aside>

        {/* Admin Main Content */}
        <main className="flex-1 p-10 bg-background">
          {children}
        </main>
        
      </body>
    </html>
  );
}
