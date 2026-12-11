'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  const items = [
    {
      href: '/',
      label: 'Home',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
        </svg>
      ),
    },
    {
      href: '/about',
      label: 'About',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 10v6M12 7h.01" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      href: '/portfolio',
      label: 'Works',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="9" cy="10" r="1.5" />
          <path d="M21 15l-5-4-4 3-3-2-6 5" />
        </svg>
      ),
    },
    {
      href: '/packages',
      label: 'Prices',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-obsidian/95 backdrop-blur-xl border-t border-gold/30 py-2 px-2 z-50 flex justify-around items-center text-center shadow-[0_-10px_30px_rgba(0,0,0,0.6)]">
      {items.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex-1 py-1 transition active:scale-95 flex flex-col items-center ${
              active ? 'text-gold font-semibold' : 'text-sand/75 hover:text-gold'
            }`}
          >
            {item.icon}
            <span className="text-[10px] uppercase tracking-wider">{item.label}</span>
          </Link>
        );
      })}
      <a
        href="https://wa.me/6285111879116?text=Halo%20SAHARA%20LENZ!"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-1 text-gold transition active:scale-95 flex flex-col items-center font-semibold"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5z" />
        </svg>
        <span className="text-[10px] uppercase tracking-wider">Chat</span>
      </a>
    </div>
  );
}
