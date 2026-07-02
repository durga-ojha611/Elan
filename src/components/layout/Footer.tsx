"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  shop: [
    { label: 'Apparels', href: '/products?category=apparel' },
    { label: 'Makeup', href: '/products?category=makeup' },
    { label: 'Shoes', href: '/products?category=shoes' },
    { label: 'Bags', href: '/products?category=bags' },
    { label: 'Accessories', href: '/products?category=accessories' },
    { label: 'New Arrivals', href: '/products?new=true' },
  ],
  account: [
    { label: 'Sign In', href: '/login' },
    { label: 'Create Account', href: '/register' },
    { label: 'My Orders', href: '/account/orders' },
    { label: 'Wishlist', href: '/account/wishlist' },
    { label: 'Profile', href: '/account/profile' },
  ],
  help: [
    { label: 'Shipping Info', href: '/help/shipping' },
    { label: 'Returns & Exchanges', href: '/help/returns' },
    { label: 'Size Guide', href: '/help/size-guide' },
    { label: 'Product Care', href: '/help/care' },
    { label: 'Contact Us', href: '/help/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/legal/privacy' },
    { label: 'Terms of Service', href: '/legal/terms' },
    { label: 'Cookie Policy', href: '/legal/cookies' },
  ],
};

const socials = [
  { label: 'IG', name: 'Instagram', href: 'https://instagram.com' },
  { label: '𝕏', name: 'Twitter / X', href: 'https://twitter.com' },
  { label: 'YT', name: 'YouTube', href: 'https://youtube.com' },
];

export function Footer() {
  const pathname = usePathname();
  if (pathname === '/profile') return null;

  return (
    <footer className="bg-[#38140f] border-t border-white/10 text-white">
      {/* Top strip: Email newsletter */}
      <div className="border-b border-white/10 py-12 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl uppercase tracking-widest text-white">Join the Inner Circle</h3>
            <p className="font-sans text-xs text-white/60 uppercase tracking-widest mt-2">
              Exclusive access to new arrivals and private events.
            </p>
          </div>
          <form className="flex gap-0 w-full max-w-sm rounded-lg overflow-hidden border border-white/20" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-white/5 px-4 py-3 font-sans text-sm text-white outline-none focus:bg-white/10 transition-colors placeholder:text-white/40"
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-6 py-3 font-sans text-xs uppercase tracking-widest font-semibold hover:bg-primary/90 transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="py-16 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-5 gap-10">
          
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-6">
            <Link href="/" className="font-serif text-3xl tracking-widest uppercase font-bold hover:text-[#e6bdba] transition-colors text-white">
              ELAN
            </Link>
            <p className="font-sans text-xs text-white/60 leading-relaxed uppercase tracking-wider">
              Luxury fashion crafted with silence and precision.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-4">
              {socials.map(({ label, name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="text-white/50 hover:text-[#e6bdba] transition-colors font-sans text-xs uppercase tracking-widest font-semibold w-8 h-8 border border-white/20 flex items-center justify-center hover:border-[#e6bdba]"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-white">Shop</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-xs text-white/60 uppercase tracking-wider hover:text-[#e6bdba] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-white">Account</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.account.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-xs text-white/60 uppercase tracking-wider hover:text-[#e6bdba] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-white">Help</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.help.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-xs text-white/60 uppercase tracking-wider hover:text-[#e6bdba] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-white">Contact</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin size={14} className="shrink-0 mt-0.5" />
                <span className="font-sans text-xs uppercase tracking-wider leading-relaxed">
                  23 Rue de Rivoli,<br />Paris, France
                </span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Mail size={14} className="shrink-0" />
                <a href="mailto:hello@elan.com" className="font-sans text-xs uppercase tracking-wider hover:text-[#e6bdba] transition-colors">
                  hello@elan.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Phone size={14} className="shrink-0" />
                <a href="tel:+33123456789" className="font-sans text-xs uppercase tracking-wider hover:text-[#e6bdba] transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-white/10 py-6 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] text-white/40 uppercase tracking-widest">
            © {new Date().getFullYear()} ELAN. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.href} href={link.href} className="font-sans text-[10px] text-white/40 uppercase tracking-widest hover:text-[#e6bdba] transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
