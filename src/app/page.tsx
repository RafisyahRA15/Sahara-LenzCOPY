import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import Reveal from "@/components/Reveal";
import CursorGlow from "@/components/CursorGlow";
import Link from "next/link";

const marqueeFrames = [
  { img: "/grad-1.JPG", label: "FRAME 01 // GRADUATION", title: "Pink Kebaya Editorial" },
  { img: "/grad-2.JPG", label: "FRAME 02 // HONOR", title: "The Graduate Honor" },
  { img: "/grad-3.JPG", label: "FRAME 03 // CAMPUS", title: "Campus Elegance" },
  {
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop",
    label: "FRAME 04 // COUPLE",
    title: "Golden Hour Romance",
  },
  {
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop",
    label: "FRAME 05 // PORTRAIT",
    title: "Timeless Character",
  },
];

const workflowSteps = [
  {
    num: "01",
    title: "Consultation & Moodboard",
    desc: "Diskusikan konsep, lokasi, hingga arahan outfit lewat WhatsApp sebelum sesi dimulai.",
  },
  {
    num: "02",
    title: "Guided Editorial Shoot",
    desc: "Sesi pemotretan santai dengan arahan pose profesional agar setiap ekspresi terlihat natural.",
  },
  {
    num: "03",
    title: "Private Online Selection",
    desc: "Pilih foto favoritmu langsung lewat link galeri pribadi ber-token yang aman dan praktis.",
  },
  {
    num: "04",
    title: "Signature Color & Delivery",
    desc: "Proses retouching & color grading khas Sahara Lenz, siap diunduh dalam resolusi HD.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-charcoal text-ivory pb-20 md:pb-0 relative overflow-hidden film-grain">
      <CursorGlow />
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center text-center px-6 py-20 overflow-hidden">
        {/* Background Ken Burns */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1800&auto=format&fit=crop"
            alt="Sahara Lenz Hero"
            className="w-full h-full object-cover opacity-35 animate-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-charcoal/55 to-charcoal" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,165,114,0.16)_0%,transparent_60%)]"
          />
        </div>

        {/* Camera Viewfinder Corner Brackets */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-6 md:inset-12 z-10 hidden sm:block">
          <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/50" />
          <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold/50" />
          <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold/50" />
          <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/50" />

          {/* Top-left HUD */}
          <div className="absolute top-3 left-4 flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-gold/80 font-mono">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span>REC • 35MM F/1.4</span>
          </div>

          {/* Top-right HUD */}
          <div className="absolute top-3 right-4 text-[10px] tracking-[0.25em] uppercase text-sand/70 font-mono">
            ISO 100 • 1/500S
          </div>
        </div>

        {/* Rotating Aperture Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 w-[440px] h-[440px] md:w-[620px] md:h-[620px] opacity-[0.07]"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full text-gold animate-spin-slow" fill="none" stroke="currentColor" strokeWidth="0.6">
            <circle cx="100" cy="100" r="95" strokeDasharray="3 5" />
            <circle cx="100" cy="100" r="72" />
            <circle cx="100" cy="100" r="46" strokeDasharray="2 3" />
            <path d="M100 5 L125 75 M195 100 L125 125 M100 195 L75 125 M5 100 L75 75" />
          </svg>
        </div>

        {/* Hero Foreground */}
        <div className="relative z-20 max-w-4xl mx-auto space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-gold/30 bg-obsidian/60 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
            <span className="text-gold tracking-[0.35em] text-[10px] md:text-xs uppercase font-medium">
              Luxury Editorial Photography
            </span>
          </div>

          <div className="flex flex-col items-center justify-center space-y-3">
            <img
              src="/logo.png"
              alt="SAHARA LENZ Logo"
              className="h-44 md:h-64 w-auto object-contain drop-shadow-[0_12px_35px_rgba(197,165,114,0.22)] animate-float-slow"
            />
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl tracking-[0.18em] uppercase bg-gradient-to-b from-ivory via-ivory to-gold-light bg-clip-text text-transparent">
              SAHARA LENZ
            </h1>
          </div>

          <p className="text-sand/90 text-sm md:text-base font-light tracking-wider max-w-xl mx-auto leading-relaxed">
            Mengabadikan setiap babak berharga dalam hidup Anda dengan sentuhan estetika visual yang abadi, sinematik, dan berkelas.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/portfolio"
              className="btn-shimmer px-8 py-3.5 bg-gold text-charcoal text-xs tracking-[0.22em] uppercase font-semibold hover:bg-ivory transition-all duration-300 shadow-[0_10px_30px_rgba(197,165,114,0.25)]"
            >
              Explore Portfolio
            </Link>
            <Link
              href="/packages"
              className="px-8 py-3.5 border border-gold/70 bg-obsidian/40 backdrop-blur-md text-gold text-xs tracking-[0.22em] uppercase hover:bg-gold hover:text-charcoal transition-all duration-300"
            >
              View Pricelist
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-sand/60">
          <span className="text-[9px] tracking-[0.35em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gold to-transparent animate-pulse" />
        </div>
      </section>

      {/* INFINITE EDITORIAL FILMSTRIP MARQUEE */}
      <section className="py-12 border-y border-gold/20 bg-obsidian/70 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 mb-6 flex items-center justify-between">
          <span className="text-[10px] tracking-[0.35em] uppercase text-gold font-mono">
            ● CURATED CONTACT SHEET
          </span>
          <span className="text-[10px] tracking-[0.25em] uppercase text-sand/50 hidden sm:inline">
            Hover untuk pause
          </span>
        </div>

        <div className="animate-marquee flex gap-6 px-3">
          {[...marqueeFrames, ...marqueeFrames].map((frame, i) => (
            <Link
              key={i}
              href="/portfolio"
              className="group relative w-64 sm:w-72 shrink-0 border border-gold/20 bg-charcoal/80 p-2.5 transition-all duration-500 hover:border-gold hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
            >
              <div className="flex justify-between items-center text-[9px] font-mono tracking-widest text-gold/75 mb-2 px-1">
                <span>{frame.label}</span>
                <span>RAW</span>
              </div>
              <div className="aspect-[4/5] overflow-hidden relative bg-obsidian">
                <img
                  src={frame.img}
                  alt={frame.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-serif text-base text-ivory tracking-wide group-hover:text-gold transition-colors">
                    {frame.title}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PHILOSOPHY & INTERACTIVE SHOWCASE */}
      <section className="py-24 px-6 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-6">
            <span className="text-gold tracking-[0.35em] text-xs uppercase block">
              The Philosophy
            </span>
            <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-wide leading-tight text-ivory">
              Every Frame <br />
              <span className="text-gold italic font-normal">Holds a Story</span>
            </h2>
            <p className="text-sand/85 text-sm md:text-base font-light leading-relaxed">
              SAHARA LENZ hadir untuk Anda yang menghargai keindahan dalam kesederhanaan dan kemewahan dalam detail. Kami merangkum ekspresi, emosi, dan cerita otentik menjadi mahakarya visual yang tak lekang oleh waktu.
            </p>

            {/* Glassmorphic Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="p-4 border border-gold/20 bg-obsidian/50 backdrop-blur-md">
                <p className="font-serif text-2xl md:text-3xl text-gold">500+</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-sand/70 mt-1">Sessions</p>
              </div>
              <div className="p-4 border border-gold/20 bg-obsidian/50 backdrop-blur-md">
                <p className="font-serif text-2xl md:text-3xl text-gold">HD</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-sand/70 mt-1">Editorial Grade</p>
              </div>
              <div className="p-4 border border-gold/20 bg-obsidian/50 backdrop-blur-md">
                <p className="font-serif text-2xl md:text-3xl text-gold">100%</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-sand/70 mt-1">Private Gallery</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-xs text-gold tracking-[0.25em] uppercase group"
              >
                <span className="border-b border-gold/50 pb-1 group-hover:border-ivory group-hover:text-ivory transition-colors">
                  Discover Our Story
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-2">&rarr;</span>
              </Link>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120} className="lg:col-span-6">
            <div className="relative p-4 border border-gold/25 bg-obsidian/50">
              {/* Decorative corner markers */}
              <span className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-gold" />
              <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-gold" />

              <div className="aspect-[4/5] overflow-hidden relative group">
                <img
                  src="/grad-1.JPG"
                  alt="Sahara Lenz Signature Editorial"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-70" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] tracking-[0.25em] uppercase text-gold block">
                      Signature Graduation
                    </span>
                    <p className="font-serif text-xl text-ivory">Timeless Academic Portrait</p>
                  </div>
                  <span className="px-3 py-1 border border-gold/50 bg-obsidian/70 backdrop-blur-md text-[10px] font-mono text-gold">
                    f/1.8
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WORKFLOW TIMELINE: FROM SHUTTER TO MASTERPIECE */}
      <section className="py-24 px-6 border-t border-gold/15 bg-obsidian/50">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-16">
            <span className="text-gold tracking-[0.35em] text-xs uppercase mb-3 block">
              The Experience
            </span>
            <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-wider text-ivory">
              From Shutter to Masterpiece
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 100}>
                <div className="h-full p-7 border border-gold/20 bg-charcoal/60 backdrop-blur-sm hover:border-gold hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden">
                  <span className="font-serif text-4xl text-gold/25 group-hover:text-gold/60 transition-colors block mb-4">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-xl text-ivory uppercase tracking-wide mb-3 group-hover:text-gold transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sand/80 text-xs leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LUXURY CTA BANNER */}
      <section className="py-20 px-6">
        <Reveal direction="scale">
          <div className="max-w-4xl mx-auto p-10 md:p-14 border border-gold/35 bg-gradient-to-br from-obsidian via-charcoal to-obsidian text-center relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gold/15 blur-3xl"
            />
            <span className="text-gold tracking-[0.35em] text-xs uppercase block mb-3">
              Ready to Capture Your Moment?
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-ivory uppercase tracking-wide mb-5">
              Reserve Your Session
            </h2>
            <p className="text-sand/85 text-sm font-light max-w-lg mx-auto mb-8">
              Jadwal sesi terbatas setiap minggunya. Konsultasikan kebutuhan foto wisuda, portrait, couple, atau keluarga Anda sekarang.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/packages"
                className="btn-shimmer px-8 py-3.5 bg-gold text-charcoal text-xs tracking-[0.22em] uppercase font-semibold hover:bg-ivory transition-all duration-300"
              >
                Lihat Paket & Harga
              </Link>
              <a
                href="https://wa.me/6285111879116?text=Halo%20SAHARA%20LENZ!%20Saya%20ingin%20konsultasi%20jadwal%20sesi%20foto."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 border border-gold/70 text-gold text-xs tracking-[0.22em] uppercase hover:bg-gold hover:text-charcoal transition-all duration-300"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
      <BottomNav />
    </main>
  );
}
