'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CursorGlow from '@/components/CursorGlow';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (email === 'admin@saharalenz.com' && password === 'sahara2026') {
      setLoading(true);
      router.push('/admin/dashboard');
    } else {
      setErrorMsg('Email atau kata sandi salah. Silakan coba kembali.');
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-charcoal text-ivory relative overflow-hidden film-grain">
      <CursorGlow />
      <Navbar />

      <section className="py-20 px-6 max-w-md mx-auto w-full flex-1 flex flex-col justify-center relative z-10">
        {/* Decorative aperture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-80 opacity-[0.06]"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full text-gold animate-spin-slow" fill="none" stroke="currentColor" strokeWidth="0.7">
            <circle cx="100" cy="100" r="95" strokeDasharray="3 5" />
            <circle cx="100" cy="100" r="65" />
            <path d="M100 5 L125 75 M195 100 L125 125 M100 195 L75 125 M5 100 L75 75" />
          </svg>
        </div>

        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-gold/30 bg-obsidian/70 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-gold tracking-[0.3em] text-[10px] uppercase">
              Restricted Studio Area
            </span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl uppercase tracking-wider mb-2">
            Admin Portal
          </h1>
          <p className="text-sand/80 text-xs tracking-wider font-light">
            Masuk untuk mengelola data klien, galeri seleksi, dan hasil final SAHARA LENZ.
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="relative space-y-5 border border-gold/30 p-8 bg-obsidian/80 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.65)] animate-fade-in-up"
        >
          {/* Viewfinder corners */}
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-gold" />
          <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-gold" />
          <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-gold" />
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-gold" />

          {errorMsg && (
            <div className="p-3 border border-rose-500/40 bg-rose-950/40 text-rose-200 text-xs text-center">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-[10px] uppercase tracking-[0.25em] text-gold/90 mb-2">
              Email Admin
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@saharalenz.com"
              required
              className="w-full bg-charcoal/80 border border-gold/30 px-4 py-3 text-sm text-ivory placeholder:text-sand/35 focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.25em] text-gold/90 mb-2">
              Kata Sandi
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-charcoal/80 border border-gold/30 px-4 py-3 pr-16 text-sm text-ivory placeholder:text-sand/35 focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-widest text-gold/75 hover:text-gold"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-shimmer w-full py-3.5 bg-gold text-charcoal text-xs tracking-[0.25em] uppercase font-semibold hover:bg-ivory transition-all duration-300 disabled:opacity-60"
          >
            {loading ? 'Mengalihkan...' : 'Login to Dashboard'}
          </button>
        </form>
      </section>

      <Footer />
    </main>
  );
}
