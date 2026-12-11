import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative w-full py-16 px-8 border-t border-gold/20 bg-obsidian text-ivory overflow-hidden">
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[220px] rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Aperture Emblem */}
        <div className="mb-5 relative flex items-center justify-center">
          <svg
            viewBox="0 0 64 64"
            className="w-11 h-11 text-gold/70 animate-spin-slow"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <circle cx="32" cy="32" r="28" strokeDasharray="4 4" />
            <circle cx="32" cy="32" r="18" />
            <path d="M32 4 L40 24 M60 32 L40 40 M32 60 L24 40 M4 32 L24 24" opacity="0.65" />
          </svg>
        </div>

        <h2 className="font-serif text-2xl md:text-3xl tracking-[0.28em] uppercase mb-2 text-ivory">
          SAHARA LENZ
        </h2>
        <p className="text-gold/90 text-xs md:text-sm tracking-[0.2em] italic mb-8">
          “Every Frame Holds a Story.”
        </p>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-[11px] tracking-[0.22em] uppercase text-sand/85 mb-8">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <Link href="/about" className="hover:text-gold transition-colors">About</Link>
          <Link href="/portfolio" className="hover:text-gold transition-colors">Portfolio</Link>
          <Link href="/services" className="hover:text-gold transition-colors">Services</Link>
          <Link href="/packages" className="hover:text-gold transition-colors">Pricelist</Link>
          <Link href="/admin/login" className="text-gold/70 hover:text-gold transition-colors">Admin</Link>
        </div>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-6" />

        <p className="text-[11px] text-sand/55 tracking-[0.18em] uppercase">
          &copy; {new Date().getFullYear()} SAHARA LENZ. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
