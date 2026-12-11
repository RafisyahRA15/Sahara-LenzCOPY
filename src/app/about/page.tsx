import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import Reveal from "@/components/Reveal";
import CursorGlow from "@/components/CursorGlow";
import Link from "next/link";

const pillars = [
  {
    num: "01",
    title: "Personal Approach",
    desc: "Pendekatan yang intim dan personal untuk menggali karakter terbaik setiap klien tanpa rasa canggung di depan kamera.",
  },
  {
    num: "02",
    title: "Artistic Direction",
    desc: "Arahan gaya dan pose profesional yang memadukan estetika formal, editorial, dan momen candid yang natural.",
  },
  {
    num: "03",
    title: "Consistent Editing",
    desc: "Sentuhan warna dan color grading konsisten berkelas tinggi khas galeri editorial majalah.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col bg-charcoal text-ivory pb-20 md:pb-0 relative overflow-hidden film-grain">
      <CursorGlow />
      <Navbar />

      <section className="py-20 px-6 max-w-5xl mx-auto w-full flex-1 relative z-10">
        <Reveal className="text-center mb-16">
          <span className="text-gold tracking-[0.35em] text-xs uppercase mb-3 block">
            The Brand Philosophy
          </span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-wide uppercase mb-4">
            About SAHARA LENZ
          </h1>
          <p className="text-gold/90 text-sm tracking-[0.2em] italic">
            “Every Frame Holds a Story.”
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center border-y border-gold/20 py-12">
            <div className="md:col-span-5">
              <div className="relative p-3 border border-gold/25 bg-obsidian/60">
                <span className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-gold" />
                <span className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-gold" />
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="/grad-2.JPG"
                    alt="SAHARA LENZ Editorial"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-7 space-y-6 text-sand/90 text-sm md:text-base font-light leading-relaxed">
              <p>
                <strong className="text-ivory font-serif text-xl tracking-wide">SAHARA LENZ</strong> hadir sebagai brand fotografi profesional yang berfokus pada dokumentasi momen berharga melalui tangkapan visual yang natural, estetik, dan penuh makna. Kami memadukan pendekatan artistik dengan gaya <span className="text-gold italic">luxury editorial</span> untuk setiap karya yang kami hasilkan.
              </p>
              <p>
                Kami percaya bahwa setiap individu, pasangan, dan keluarga memiliki narasi unik yang layak diabadikan dengan penuh ketulusan dan perhatian pada detail. Komitmen kami adalah memberikan pengalaman sesi fotografi yang eksklusif, personal, dan nyaman, dari awal sesi hingga penyerahan hasil foto final.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/portfolio"
                  className="btn-shimmer px-6 py-3 bg-gold text-charcoal text-xs tracking-[0.2em] uppercase font-semibold hover:bg-ivory transition-all"
                >
                  Lihat Karya Kami
                </Link>
                <Link
                  href="/packages"
                  className="px-6 py-3 border border-gold/60 text-gold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-charcoal transition-all"
                >
                  Cek Pricelist
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 110}>
              <div className="h-full p-7 border border-gold/20 bg-obsidian/50 hover:border-gold hover:-translate-y-1.5 transition-all duration-300 group">
                <span className="font-serif text-3xl text-gold/35 group-hover:text-gold transition-colors block mb-3">
                  {item.num}
                </span>
                <h3 className="font-serif text-xl text-ivory uppercase mb-2 group-hover:text-gold transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-sand/80 font-light leading-relaxed">{item.desc}</p>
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
