import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import Reveal from "@/components/Reveal";
import CursorGlow from "@/components/CursorGlow";
import Link from "next/link";

export default function ServicesPage() {
  const servicesList = [
    {
      title: "Wisuda & Yudisium",
      tag: "Signature",
      desc: "Mengabadikan pencapaian akademik Anda dengan balutan gaya formal maupun editorial yang elegan.",
    },
    {
      title: "Portrait Individu",
      tag: "Editorial",
      desc: "Sesi foto personal untuk menonjolkan karakter, profesionalisme, dan gaya autentik diri Anda.",
    },
    {
      title: "Couple Session",
      tag: "Intimate",
      desc: "Merekam keintiman, kehangatan, dan cerita cinta Anda bersama pasangan tercinta.",
    },
    {
      title: "Friends & Group",
      tag: "Celebration",
      desc: "Dokumentasi kebersamaan seru bersama sahabat atau rekan terdekat dalam bingkai estetik.",
    },
    {
      title: "Family Photography",
      tag: "Timeless",
      desc: "Menjaga kehangatan dan ikatan keluarga tetap abadi melalui potret lintas generasi yang berkesan.",
    },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-charcoal text-ivory pb-20 md:pb-0 relative overflow-hidden film-grain">
      <CursorGlow />
      <Navbar />

      <section className="py-20 px-6 max-w-5xl mx-auto w-full flex-1 relative z-10">
        <Reveal className="text-center mb-16">
          <span className="text-gold tracking-[0.35em] text-xs uppercase mb-3 block">
            What We Offer
          </span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-wide uppercase mb-4">
            Our Services
          </h1>
          <p className="text-sand/85 text-sm max-w-xl mx-auto font-light">
            Layanan fotografi profesional yang dirancang khusus untuk mengabadikan setiap babak berharga dalam hidup Anda.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {servicesList.map((srv, idx) => (
            <Reveal key={srv.title} delay={idx * 90}>
              <div className="h-full p-8 border border-gold/20 bg-obsidian/55 backdrop-blur-sm flex flex-col justify-between hover:border-gold hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gold text-[11px] font-mono tracking-[0.25em]">
                      0{idx + 1} {'//'} SERVICE
                    </span>
                    <span className="px-2.5 py-0.5 border border-gold/30 text-[10px] uppercase tracking-widest text-gold/80">
                      {srv.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-ivory uppercase tracking-wider mb-3 group-hover:text-gold transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sand/80 text-xs leading-relaxed font-light mb-6">
                    {srv.desc}
                  </p>
                </div>
                <Link
                  href="/packages"
                  className="text-xs text-gold tracking-[0.22em] uppercase inline-flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  <span>View Packages</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Special Wedding Banner */}
        <Reveal delay={150}>
          <div className="p-10 border border-gold/35 bg-gradient-to-r from-obsidian via-charcoal to-obsidian text-center relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 w-72 h-32 rounded-full bg-gold/15 blur-2xl"
            />
            <span className="text-gold tracking-[0.3em] text-xs uppercase block mb-2">
              Special Service
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-ivory uppercase mb-2">
              Wedding Photography
            </h3>
            <p className="text-sand/85 text-xs md:text-sm mb-4">
              Layanan dokumentasi hari bahagia pernikahan —{" "}
              <strong className="text-gold uppercase tracking-widest">Coming Soon</strong>
            </p>
          </div>
        </Reveal>
      </section>

      <Footer />
      <BottomNav />
    </main>
  );
}
