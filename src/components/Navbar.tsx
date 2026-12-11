'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/services', label: 'Services' },
    { href: '/packages', label: 'Pricelist' },
  ];

  return (
    <header
      className={`w-full px-6 md:px-10 flex justify-between items-center sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3.5 bg-obsidian/90 backdrop-blur-xl border-b border-gold/30 shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
          : 'py-5 bg-charcoal/70 backdrop-blur-md border-b border-gold/15'
      }`}
    >
      <Link href="/" className="flex items-center gap-3 group">
        <div className="relative flex items-center justify-center">
          <img
            src="/logo.png"
            alt="SAHARA LENZ Logo"
            className="h-11 md:h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-serif text-lg md:text-2xl tracking-[0.22em] text-ivory uppercase group-hover:text-gold transition-colors">
            SAHARA LENZ
          </span>
          <span className="hidden sm:block text-[9px] tracking-[0.35em] uppercase text-gold/75">
            Editorial Studio
          </span>
        </div>
      </Link>

      <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.22em] uppercase">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-1.5 transition-colors duration-300 ${
                isActive ? 'text-gold font-medium' : 'text-sand/85 hover:text-ivory'
              }`}
            >
              {link.label}
              <span
                className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-gold via-gold-light to-gold transition-all duration-300 ${
                  isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                }`}
              />
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3">
        <a
          href="https://wa.me/6285111879116?text=Halo%20SAHARA%20LENZ!%20Saya%20tertarik%20dengan%20jasa%20fotografi."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shimmer inline-flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 text-[11px] tracking-[0.2em] uppercase border border-gold/80 bg-gold/10 text-gold hover:bg-gold hover:text-charcoal font-medium transition-all duration-300 rounded-sm shadow-[0_0_20px_rgba(197,165,114,0.12)]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Book Session</span>
        </a>
      </div>
    </header>
  );
}
