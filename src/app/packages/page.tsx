'use client'

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import Reveal from "@/components/Reveal";
import CursorGlow from "@/components/CursorGlow";

export default function PackagesPage() {
  const packages = [
    {
      name: "Classic",
      price: "Rp200.000",
      desc: "Pilihan paling pas dan ekonomis untuk sesi wisuda personal yang ringkas dan berkesan.",
      features: [
        "Durasi: 30 Menit",
        "Kapasitas: Maksimal 5 Orang",
        "1 Orang Wisudawan",
        "Maksimal 15 Foto Hasil Edit",
        "Format file digital HD JPG",
      ],
      whatsappText:
        "Halo%20SAHARA%20LENZ!%20Saya%20tertarik%20memesan%20paket%20Classic%20(Rp200.000).%20Mohon%20informasi%20mengenai%20jadwal%20yang%20tersedia.%20Terima%20kasih.",
    },
    {
      name: "Premium",
      price: "Rp300.000",
      popular: true,
      desc: "Pilihan paling favorit untuk mengabadikan momen wisuda bersama keluarga tercinta dengan hasil lebih leluasa.",
      features: [
        "Durasi 1 Jam",
        "Kapasitas: Maksimal 7 Orang / Family",
        "1 Orang Wisudawan",
        "Maksimal 25 Foto Hasil Edit",
        "Format file digital HD JPG",
      ],
      whatsappText:
        "Halo%20SAHARA%20LENZ!%20Saya%20tertarik%20memesan%20paket%20Premium%20(Rp300.000).%20Mohon%20informasi%20mengenai%20jadwal%20yang%20tersedia.%20Terima%20kasih.",
    },
    {
      name: "Elite",
      price: "Rp400.000",
      desc: "Sesi dokumentasi lengkap untuk merayakan kelulusan bersama keluarga besar tanpa batasan jumlah orang.",
      features: [
        "Durasi 1 Jam",
        "Full Family (Bebas sebanyak apapun orang)",
        "1 Orang Wisudawan",
        "Maksimal 35 Foto Hasil Edit",
        "Format file digital HD JPG",
      ],
      whatsappText:
        "Halo%20SAHARA%20LENZ!%20Saya%20tertarik%20memesan%20paket%20Elite%20(Rp400.000).%20Mohon%20informasi%20mengenai%20jadwal%20yang%20tersedia.%20Terima%20kasih.",
    },
    {
      name: "Exclusive",
      price: "Rp500.000",
      desc: "Paket spesial untuk wisuda bareng sahabat/grup dengan banyak wisudawan sekaligus dalam satu sesi.",
      features: [
        "Durasi 1 Jam",
        "Hingga 3 Orang Wisudawan sekaligus",
        "Keluarga dari masing-masing wisudawan ikut serta",
        "Maksimal 40 Foto Hasil Edit",
        "Format file digital HD JPG",
      ],
      whatsappText:
        "Halo%20SAHARA%20LENZ!%20Saya%20tertarik%20memesan%20paket%20Exclusive%20(Rp500.000).%20Mohon%20informasi%20mengenai%20jadwal%20yang%20tersedia.%20Terima%20kasih.",
    },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-charcoal text-ivory pb-20 md:pb-0 relative overflow-hidden film-grain">
      <CursorGlow />
      <Navbar />

      <section className="py-20 px-6 max-w-7xl mx-auto w-full flex-1 relative z-10">
        <Reveal className="text-center mb-16">
          <span className="text-gold tracking-[0.35em] text-xs uppercase mb-3 block">
            Investment & Packages
          </span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-wide uppercase mb-4">
            Our Pricelist
          </h1>
          <p className="text-sand/85 text-sm max-w-xl mx-auto font-light">
            Pilih paket fotografi wisuda yang paling sesuai untuk mengabadikan momen berharga Anda bersama SAHARA LENZ.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.name} delay={index * 100} className="flex">
              <div
                className={`w-full flex flex-col justify-between p-7 border transition-all duration-300 hover:-translate-y-2 relative ${
                  pkg.popular
                    ? "border-gold bg-gradient-to-b from-obsidian via-charcoal to-obsidian shadow-[0_20px_50px_rgba(197,165,114,0.18)] lg:scale-[1.03]"
                    : "border-gold/20 bg-obsidian/55 hover:border-gold/60"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold text-charcoal text-[10px] tracking-[0.25em] uppercase px-4 py-1 font-semibold shadow-lg">
                    ★ Most Popular
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-serif text-2xl uppercase tracking-wider text-ivory">
                      {pkg.name}
                    </h3>
                    <span className="text-[10px] font-mono text-gold/60">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="text-gold font-serif text-2xl mb-4">{pkg.price}</div>
                  <p className="text-sand/80 text-xs leading-relaxed mb-6 font-light">
                    {pkg.desc}
                  </p>

                  <div className="border-t border-gold/15 pt-5 mb-8">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-gold/80 mb-3">
                      Fasilitas Paket:
                    </p>
                    <ul className="space-y-2.5">
                      {pkg.features.map((feature, fIndex) => (
                        <li key={fIndex} className="text-xs text-sand/90 flex items-start gap-2.5">
                          <span className="text-gold mt-0.5">✦</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a
                  href={`https://wa.me/6285111879116?text=${pkg.whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-shimmer w-full py-3.5 text-center text-xs tracking-[0.22em] uppercase transition-all duration-300 ${
                    pkg.popular
                      ? "bg-gold text-charcoal hover:bg-ivory font-semibold shadow-[0_10px_25px_rgba(197,165,114,0.25)]"
                      : "border border-gold/70 text-gold hover:bg-gold hover:text-charcoal"
                  }`}
                >
                  Book {pkg.name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-16 text-center border-t border-gold/15 pt-8">
            <p className="text-xs tracking-[0.25em] uppercase text-sand/65">
              * Layanan Wedding — <span className="text-gold font-semibold">Coming Soon</span>
            </p>
          </div>
        </Reveal>
      </section>

      <Footer />
      <BottomNav />
    </main>
  );
}
