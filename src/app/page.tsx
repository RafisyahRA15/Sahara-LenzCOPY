'use client'

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import Reveal from "@/components/Reveal";
import CursorGlow from "@/components/CursorGlow";
import Link from "next/link";

const marqueeFrames = [
  { img: "/grad-1.JPG", label: "01 // GRADUATION", title: "Pink Kebaya Editorial" },
  { img: "/grad-2.JPG", label: "02 // HONOR", title: "The Graduate Honor" },
  { img: "/grad-3.JPG", label: "03 // CAMPUS", title: "Campus Elegance" },
  {
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=900&auto=format&fit=crop",
    label: "04 // COUPLE",
    title: "Golden Hour Romance",
  },
  {
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=900&auto=format&fit=crop",
    label: "05 // PORTRAIT",
    title: "Timeless Character",
  },
];

const packagesData = [
  {
    name: "Classic",
    price: "Rp200.000",
    tagline: "Personal & Ringkas",
    desc: "Pilihan paling pas untuk sesi wisuda personal yang ringkas, elegan, dan berkesan.",
    features: [
      "Durasi: 30 Menit",
      "Kapasitas: Maksimal 5 Orang",
      "1 Orang Wisudawan",
      "Maksimal 15 Foto Hasil Edit",
      "Format File Digital HD JPG",
    ],
    wa: "Halo%20SAHARA%20LENZ!%20Saya%20tertarik%20memesan%20paket%20Classic%20(Rp200.000).",
  },
  {
    name: "Premium",
    price: "Rp300.000",
    tagline: "Most Popular",
    desc: "Pilihan favorit untuk mengabadikan momen wisuda bersama keluarga tercinta dengan hasil lebih leluasa.",
    features: [
      "Durasi: 1 Jam",
      "Kapasitas: Maksimal 7 Orang / Family",
      "1 Orang Wisudawan",
      "Maksimal 25 Foto Hasil Edit",
      "Format File Digital HD JPG",
    ],
    wa: "Halo%20SAHARA%20LENZ!%20Saya%20tertarik%20memesan%20paket%20Premium%20(Rp300.000).",
  },
  {
    name: "Elite",
    price: "Rp400.000",
    tagline: "Full Family",
    desc: "Sesi dokumentasi lengkap untuk merayakan kelulusan bersama keluarga besar tanpa batasan jumlah orang.",
    features: [
      "Durasi: 1 Jam",
      "Full Family (Bebas Jumlah Orang)",
      "1 Orang Wisudawan",
      "Maksimal 35 Foto Hasil Edit",
      "Format File Digital HD JPG",
    ],
    wa: "Halo%20SAHARA%20LENZ!%20Saya%20tertarik%20memesan%20paket%20Elite%20(Rp400.000).",
  },
  {
    name: "Exclusive",
    price: "Rp500.000",
    tagline: "Group & Besties",
    desc: "Paket spesial untuk wisuda bareng sahabat/grup dengan hingga 3 wisudawan sekaligus.",
    features: [
      "Durasi: 1 Jam",
      "Hingga 3 Orang Wisudawan Sekaligus",
      "Keluarga Masing-Masing Ikut Serta",
      "Maksimal 40 Foto Hasil Edit",
      "Format File Digital HD JPG",
    ],
    wa: "Halo%20SAHARA%20LENZ!%20Saya%20tertarik%20memesan%20paket%20Exclusive%20(Rp500.000).",
  },
];

const workflowSteps = [
  {
    num: "01",
    title: "Consultation",
    desc: "Diskusikan konsep, lokasi, dan arahan outfit lewat WhatsApp sebelum sesi dimulai.",
  },
  {
    num: "02",
    title: "Editorial Shoot",
    desc: "Sesi pemotretan santai dengan arahan pose profesional agar ekspresi terlihat natural.",
  },
  {
    num: "03",
    title: "Private Selection",
    desc: "Pilih foto favoritmu langsung lewat link galeri pribadi ber-token yang aman.",
  },
  {
    num: "04",
    title: "Master Delivery",
    desc: "Retouching & color grading khas Sahara Lenz, siap diunduh dalam resolusi HD.",
  },
];

export default function Home() {
  const [activePkgIdx, setActivePkgIdx] = useState(1);
  const currentPkg = packagesData[activePkgIdx];

  return (
    <main className="min-h-screen flex flex-col bg-obsidian text-ivory pb-20 md:pb-0 relative overflow-hidden">
      <CursorGlow />
      <Navbar />

      {/* HERO SECTION — HIGH-FASHION EDITORIAL */}
      <section className="relative min-h-[88vh] flex items-center justify-center text-center px-6 py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop"
            alt="Sahara Lenz Hero"
            className="w-full h-full object-cover opacity-30 animate-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/55 to-obsidian" />
        </div>

        {/* Hairline Viewfinder Frame */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-6 md:inset-12 z-10 hidden sm:block border border-gold/15">
          <span className="absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 border-gold/70" />
          <span className="absolute -top-px -right-px w-6 h-6 border-t-2 border-r-2 border-gold/70" />
          <span className="absolute -bottom-px -left-px w-6 h-6 border-b-2 border-l-2 border-gold/70" />
          <span className="absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 border-gold/70" />

          <div className="absolute top-3.5 left-4 flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-gold/80 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            <span>REC • 35MM F/1.4</span>
          </div>
          <div className="absolute top-3.5 right-4 text-[10px] tracking-[0.25em] uppercase text-sand/65 font-mono">
            ISO 100 • 1/500S
          </div>
        </div>

        <div className="relative z-20 max-w-4xl mx-auto space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold/30 bg-charcoal/80">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-gold tracking-[0.35em] text-[10px] uppercase font-medium">
              Luxury Editorial Atelier
            </span>
          </div>

          <div className="flex flex-col items-center justify-center space-y-3">
            <img
              src="/logo.png"
              alt="SAHARA LENZ Logo"
              className="h-36 md:h-52 w-auto object-contain animate-float-slow"
            />
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl tracking-[0.2em] uppercase text-gold-foil">
              SAHARA LENZ
            </h1>
            <p className="font-serif italic text-lg md:text-2xl text-gold/90 tracking-wider">
              “Every Frame Holds a Story.”
            </p>
          </div>

          <p className="text-sand/85 text-sm md:text-base font-light tracking-wide max-w-xl mx-auto leading-relaxed">
            Mengabadikan setiap babak berharga dalam hidup Anda dengan sentuhan estetika visual yang abadi, sinematik, dan berkelas.
          </p>

          <div className="pt-3 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/portfolio"
              className="btn-shimmer px-8 py-3.5 bg-gold text-obsidian text-xs tracking-[0.24em] uppercase font-semibold hover:bg-ivory transition-colors"
            >
              Explore Portfolio
            </Link>
            <Link
              href="/packages"
              className="px-8 py-3.5 border border-gold/60 bg-charcoal/60 text-gold text-xs tracking-[0.24em] uppercase hover:bg-gold hover:text-obsidian transition-colors"
            >
              View Pricelist
            </Link>
          </div>

          {/* Editorial Micro-Stats */}
          <div className="pt-8 grid grid-cols-3 max-w-lg mx-auto border-t border-gold/15 text-center">
            <div className="px-2">
              <p className="font-serif text-xl md:text-2xl text-gold">500+</p>
              <p className="text-[9px] uppercase tracking-[0.22em] text-sand/65">Moments</p>
            </div>
            <div className="px-2 border-x border-gold/15">
              <p className="font-serif text-xl md:text-2xl text-gold">HD</p>
              <p className="text-[9px] uppercase tracking-[0.22em] text-sand/65">Color Grade</p>
            </div>
            <div className="px-2">
              <p className="font-serif text-xl md:text-2xl text-gold">100%</p>
              <p className="text-[9px] uppercase tracking-[0.22em] text-sand/65">Private Link</p>
            </div>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC EDITORIAL BENTO SHOWCASE */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-gold/15 pb-6">
          <div>
            <span className="text-gold tracking-[0.35em] text-[11px] uppercase block mb-2">
              Signature Archive
            </span>
            <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-wide text-ivory">
              Curated <span className="italic text-gold">Masterpieces</span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="text-xs uppercase tracking-[0.25em] text-gold hover:text-ivory transition-colors inline-flex items-center gap-2"
          >
            <span>Lihat Semua Karya</span>
            <span>&rarr;</span>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Left Feature */}
          <Reveal className="md:col-span-7">
            <Link
              href="/portfolio"
              className="group block relative h-full min-h-[420px] md:min-h-[540px] border border-gold/25 bg-charcoal overflow-hidden"
            >
              <img
                src="/grad-1.JPG"
                alt="Pink Kebaya Editorial"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent opacity-80" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-obsidian/80 border border-gold/30 text-[10px] font-mono text-gold">
                01 // 50MM F/1.4
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold block mb-1">
                  Graduation Editorial
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-ivory group-hover:text-gold transition-colors">
                  Academic Milestone — Pink Kebaya
                </h3>
              </div>
            </Link>
          </Reveal>

          {/* Right Stacked 2 Cards */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <Reveal delay={100} className="flex-1">
              <Link
                href="/portfolio"
                className="group block relative h-64 md:h-full min-h-[255px] border border-gold/25 bg-charcoal overflow-hidden"
              >
                <img
                  src="/grad-2.JPG"
                  alt="The Graduate Honor"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-obsidian/80 border border-gold/30 text-[10px] font-mono text-gold">
                  85MM F/1.8
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-gold block">
                    Graduation Honor
                  </span>
                  <h3 className="font-serif text-xl text-ivory group-hover:text-gold transition-colors">
                    The Graduate Honor
                  </h3>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={180} className="flex-1">
              <Link
                href="/portfolio"
                className="group block relative h-64 md:h-full min-h-[255px] border border-gold/25 bg-charcoal overflow-hidden"
              >
                <img
                  src="/grad-3.JPG"
                  alt="Campus Elegance"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-obsidian/80 border border-gold/30 text-[10px] font-mono text-gold">
                  35MM F/1.4
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-gold block">
                    Classic Campus
                  </span>
                  <h3 className="font-serif text-xl text-ivory group-hover:text-gold transition-colors">
                    Campus Elegance
                  </h3>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PACKAGE PREVIEW SWITCHER */}
      <section className="py-20 px-6 border-y border-gold/15 bg-charcoal/50">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-10">
            <span className="text-gold tracking-[0.35em] text-[11px] uppercase mb-2 block">
              Investment & Packages
            </span>
            <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-wide text-ivory">
              Signature <span className="italic text-gold">Collections</span>
            </h2>
          </Reveal>

          {/* Interactive Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {packagesData.map((pkg, idx) => (
              <button
                key={pkg.name}
                onClick={() => setActivePkgIdx(idx)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.22em] border transition-colors ${
                  activePkgIdx === idx
                    ? "border-gold bg-gold text-obsidian font-semibold"
                    : "border-gold/30 bg-obsidian/70 text-sand hover:border-gold hover:text-gold"
                }`}
              >
                {pkg.name}
              </button>
            ))}
          </div>

          {/* Active Package Card */}
          <div className="p-8 md:p-10 border border-gold/30 bg-obsidian grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative">
            <span className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-gold" />
            <span className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-gold" />

            <div className="md:col-span-6 space-y-4">
              <span className="inline-block px-3 py-1 border border-gold/40 text-[10px] uppercase tracking-[0.25em] text-gold">
                {currentPkg.tagline}
              </span>
              <h3 className="font-serif text-3xl md:text-4xl uppercase text-ivory">
                Paket {currentPkg.name}
              </h3>
              <p className="font-serif text-2xl md:text-3xl text-gold">{currentPkg.price}</p>
              <p className="text-sand/80 text-xs md:text-sm font-light leading-relaxed">
                {currentPkg.desc}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/6285111879116?text=${currentPkg.wa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer px-6 py-3 bg-gold text-obsidian text-xs uppercase tracking-[0.2em] font-semibold hover:bg-ivory transition-colors"
                >
                  Book {currentPkg.name}
                </a>
                <Link
                  href="/packages"
                  className="px-6 py-3 border border-gold/50 text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-obsidian transition-colors"
                >
                  Semua Paket
                </Link>
              </div>
            </div>

            <div className="md:col-span-6 border-t md:border-t-0 md:border-l border-gold/15 pt-6 md:pt-0 md:pl-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold/80 mb-4">
                Fasilitas Termasuk:
              </p>
              <ul className="space-y-3">
                {currentPkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-xs md:text-sm text-ivory/90">
                    <span className="text-gold">✦</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* INFINITE EDITORIAL FILMSTRIP MARQUEE */}
      <section className="py-12 border-b border-gold/15 bg-obsidian overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 mb-5 flex items-center justify-between">
          <span className="text-[10px] tracking-[0.35em] uppercase text-gold font-mono">
            ● CONTACT SHEET ARCHIVE
          </span>
          <span className="text-[10px] tracking-[0.25em] uppercase text-sand/45 hidden sm:inline">
            Hover untuk pause
          </span>
        </div>

        <div className="animate-marquee flex gap-5 px-3">
          {[...marqueeFrames, ...marqueeFrames].map((frame, i) => (
            <Link
              key={i}
              href="/portfolio"
              className="group w-60 sm:w-64 shrink-0 border border-gold/20 bg-charcoal p-2 transition-transform duration-300 hover:-translate-y-1 hover:border-gold"
            >
              <div className="flex justify-between text-[9px] font-mono tracking-widest text-gold/75 mb-1.5 px-1">
                <span>{frame.label}</span>
                <span>RAW</span>
              </div>
              <div className="aspect-[4/5] overflow-hidden relative bg-obsidian">
                <img
                  src={frame.img}
                  alt={frame.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 right-3 font-serif text-base text-ivory group-hover:text-gold transition-colors">
                  {frame.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4-STEP ATELIER WORKFLOW */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full">
        <Reveal className="text-center mb-12">
          <span className="text-gold tracking-[0.35em] text-[11px] uppercase mb-2 block">
            The Experience
          </span>
          <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-wider text-ivory">
            From Shutter to Masterpiece
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workflowSteps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 80}>
              <div className="h-full p-6 border border-gold/20 bg-charcoal/70 hover:border-gold transition-colors group">
                <span className="font-serif text-3xl text-gold/35 group-hover:text-gold transition-colors block mb-3">
                  {step.num}
                </span>
                <h3 className="font-serif text-lg text-ivory uppercase tracking-wide mb-2">
                  {step.title}
                </h3>
                <p className="text-sand/80 text-xs leading-relaxed font-light">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
      <BottomNav />
    </main>
  );
}
