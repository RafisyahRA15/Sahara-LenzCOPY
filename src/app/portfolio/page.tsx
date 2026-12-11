'use client'

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import Reveal from "@/components/Reveal";
import CursorGlow from "@/components/CursorGlow";
import { useEffect, useState } from "react";

interface PortfolioItem {
  title: string;
  category: string;
  img: string;
  desc: string;
  lens: string;
}

export default function PortfolioPage() {
  const categories = ["All", "Graduation", "Portrait", "Couple", "Friends", "Family", "Group"];
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const portfolioItems: PortfolioItem[] = [
    {
      title: "Academic Milestone - Pink Kebaya",
      category: "Graduation",
      img: "/grad-1.JPG",
      desc: "Momen wisuda penuh suka cita dengan balutan kebaya bernuansa merah muda dan toga yang elegan.",
      lens: "50mm f/1.4",
    },
    {
      title: "The Graduate Honor",
      category: "Graduation",
      img: "/grad-2.JPG",
      desc: "Potret khidmat wisudawati mengenakan toga lengkap dengan kalung medali universitas.",
      lens: "85mm f/1.8",
    },
    {
      title: "Campus Elegance",
      category: "Graduation",
      img: "/grad-3.JPG",
      desc: "Sesi potret kelulusan bernuansa klasik modern di area kampus dengan detail arsitektur yang estetik.",
      lens: "35mm f/1.4",
    },
  ];

  const filteredItems =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((prev) =>
          prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0
        );
      if (e.key === "ArrowLeft")
        setLightboxIdx((prev) =>
          prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, filteredItems.length]);

  return (
    <main className="min-h-screen flex flex-col bg-charcoal text-ivory pb-20 md:pb-0 relative overflow-hidden film-grain">
      <CursorGlow />
      <Navbar />

      <section className="py-20 px-6 max-w-7xl mx-auto w-full flex-1 relative z-10">
        <Reveal className="text-center mb-12">
          <span className="text-gold tracking-[0.35em] text-xs uppercase mb-3 block">
            Visual Archive
          </span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-wide uppercase mb-4">
            Portfolio
          </h1>
          <p className="text-sand/85 text-sm max-w-xl mx-auto font-light">
            Kumpulan karya dokumentasi pilihan yang merangkum setiap kisah, ekspresi, dan momen berharga pencapaian Anda. Klik foto untuk melihat ukuran penuh.
          </p>
        </Reveal>

        {/* Kategori Filter */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIdx(null);
              }}
              className={`px-4 py-2 text-[11px] tracking-[0.2em] uppercase border transition-all duration-300 ${
                activeCategory === cat
                  ? "border-gold bg-gold text-charcoal font-semibold shadow-[0_0_20px_rgba(197,165,114,0.3)]"
                  : "border-gold/30 bg-obsidian/40 text-sand hover:border-gold hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Portofolio */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 border border-gold/15 bg-obsidian/40">
            <p className="font-serif text-2xl text-gold/80 mb-2">Coming Soon</p>
            <p className="text-xs text-sand/70 tracking-wider">
              Koleksi foto untuk kategori {activeCategory} sedang dalam proses kurasi.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 90}>
                <div
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative overflow-hidden border border-gold/25 bg-obsidian/60 flex flex-col justify-between cursor-pointer hover:border-gold hover:-translate-y-1.5 transition-all duration-500 shadow-lg hover:shadow-[0_20px_45px_rgba(0,0,0,0.65)]"
                >
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity" />

                    {/* Viewfinder hover badge */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-obsidian/75 backdrop-blur-md border border-gold/40 text-[10px] font-mono text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.lens} • VIEW
                    </div>
                  </div>

                  <div className="p-6 bg-obsidian/80 border-t border-gold/15">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5 block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-xl text-ivory tracking-wide uppercase mb-2 group-hover:text-gold transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sand/80 text-xs font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Lightbox Modal */}
      {lightboxIdx !== null && filteredItems[lightboxIdx] && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full flex flex-col items-center"
          >
            <div className="w-full flex justify-between items-center mb-3 text-xs font-mono text-gold/80">
              <span>
                FRAME {lightboxIdx + 1} / {filteredItems.length} • {filteredItems[lightboxIdx].lens}
              </span>
              <button
                onClick={() => setLightboxIdx(null)}
                className="px-3 py-1 border border-gold/40 text-ivory hover:bg-gold hover:text-charcoal transition-colors uppercase tracking-widest text-[10px]"
              >
                Tutup [ESC]
              </button>
            </div>

            <div className="relative w-full max-h-[72vh] flex items-center justify-center border border-gold/30 bg-black/50 p-2">
              <img
                src={filteredItems[lightboxIdx].img}
                alt={filteredItems[lightboxIdx].title}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="w-full mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl text-ivory">
                  {filteredItems[lightboxIdx].title}
                </h3>
                <p className="text-xs text-sand/75">{filteredItems[lightboxIdx].desc}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() =>
                    setLightboxIdx(
                      lightboxIdx > 0 ? lightboxIdx - 1 : filteredItems.length - 1
                    )
                  }
                  className="px-4 py-2 border border-gold/40 text-xs uppercase tracking-widest text-gold hover:bg-gold hover:text-charcoal transition"
                >
                  &larr; Prev
                </button>
                <button
                  onClick={() =>
                    setLightboxIdx(
                      lightboxIdx < filteredItems.length - 1 ? lightboxIdx + 1 : 0
                    )
                  }
                  className="px-4 py-2 border border-gold/40 text-xs uppercase tracking-widest text-gold hover:bg-gold hover:text-charcoal transition"
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <BottomNav />
    </main>
  );
}
