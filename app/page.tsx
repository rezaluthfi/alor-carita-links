import Image from "next/image";

// Data content
const links = [
  {
    title: "Buku Panduan Pendaftaran",
    description: "Panduan lengkap syarat dan tahapan pendaftaran",
    url: "https://bit.ly/BukuPanduanAlorCarita2026",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
  {
    title: "Formulir Pendaftaran",
    description: "Isi formulir untuk mendaftar sebagai anggota tim",
    url: "https://bit.ly/PendaftaranAlorCarita2026",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
    ),
  },
  {
    title: "Surat Pernyataan Komitmen",
    description: "Download template surat komitmen anggota tim",
    url: "https://bit.ly/SuratKomitmenAlorCarita2026",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    title: "Poster Pendaftaran",
    description: "Lihat dan bagikan poster informasi KKN",
    url: "https://bit.ly/PosterAlorCarita2026",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

const socialLinks = [
  {
    title: "Instagram",
    username: "@alorcarita",
    url: "https://instagram.com/alorcarita",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    title: "TikTok",
    username: "@alor.carita",
    url: "https://tiktok.com/@alor.carita",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
];

const locations = [
  {
    name: "Kelurahan Kabola",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Kelurahan+Kabola+Alor+NTT",
  },
  {
    name: "Desa Alila Timur",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Desa+Alila+Timur+Kabola+Alor+NTT",
  },
  {
    name: "Desa Pante Deere",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Desa+Pante+Deere+Kabola+Alor+NTT",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-linear-to-br from-sky-50 via-cyan-50/50 to-blue-100/30 text-slate-800">
      {/* Dynamic Background Ornaments */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-sky-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-float pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-100 h-100 bg-cyan-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 animate-float [animation-delay:2s] pointer-events-none" />

      <div className="absolute top-10 left-0 opacity-10 pointer-events-none">
        <Image
          src="/ornamen-1.svg"
          alt=""
          width={100}
          height={100}
          className="w-20 sm:w-28 rotate-12 invert"
        />
      </div>
      <div className="absolute right-0 top-1/4 opacity-10 pointer-events-none">
        <Image
          src="/ornamen-3.svg"
          alt=""
          width={200}
          height={200}
          className="w-48 sm:w-64 invert"
        />
      </div>
      <div className="absolute bottom-10 left-0 opacity-10 pointer-events-none">
        <Image
          src="/ornamen-2.svg"
          alt=""
          width={150}
          height={150}
          className="w-32 sm:w-48 -rotate-12 invert"
        />
      </div>

      <main className="relative max-w-xl mx-auto px-6 pt-12 pb-6 sm:pt-20 sm:pb-8 z-10">
        {/* --- HEADER --- */}
        <header className="flex flex-col items-center text-center space-y-6 mb-12 animate-fade-in-up">
          {/* Logo Cluster - Single Combined Logo */}
          <div className="bg-white px-3 py-1.5 rounded-full shadow-sm hover:scale-105 transition-transform duration-300">
            <Image
              src="/logo-all.svg"
              alt="Logo UGM Alor Carita KKN-PPM"
              width={320}
              height={80}
              className="h-5 sm:h-6 w-auto object-contain"
              priority
            />
          </div>

          {/* Titles */}
          <div className="space-y-3">
            <div className="relative w-88 h-28 sm:w-md sm:h-32 mx-auto">
              <Image
                src="/alor-carita-title.svg"
                alt="Alor Carita"
                fill
                className="object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)]"
              />
            </div>

            <div className="space-y-1">
              <h1 className="text-secondary font-bold text-lg sm:text-xl tracking-tight">
                KKN-PPM UGM PERIODE II 2026
              </h1>
              <p className="text-slate-500 text-sm sm:text-base font-light">
                Kec. Kabola, Kab. Alor, Nusa Tenggara Timur
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-6 bg-linear-to-r from-sky-500/10 to-cyan-500/10 border border-sky-500/20 rounded-full">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
            </span>
            <span className="text-sky-700 font-medium text-xs sm:text-sm tracking-wide">
              Rekrutmen Terbuka Sedang Berlangsung!
            </span>
          </div>
        </header>

        {/* --- MAIN LINKS --- */}
        <section className="space-y-4 mb-12 animate-fade-in-up [animation-delay:200ms]">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.title} - ${link.description}`}
              className="group flex items-center p-5 bg-white/70 hover:bg-white backdrop-blur-md border border-white/60 hover:border-sky-200 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 hover:shadow-sky-100/50 transition-all duration-300 min-h-20"
            >
              <div className="p-3 bg-sky-50 text-sky-600 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                {link.icon}
              </div>
              <div className="ml-4 flex-1">
                <h3 className="text-slate-700 font-semibold group-hover:text-primary transition-colors">
                  {link.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 group-hover:text-slate-600">
                  {link.description}
                </p>
              </div>
              <div className="text-slate-400 group-hover:text-sky-500 transition-colors shrink-0">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </a>
          ))}

          {/* Deadline Notice */}
          <div className="flex items-center justify-center gap-2 p-3 sm:p-4 bg-amber-50/50 border border-amber-200/50 rounded-xl">
            <svg
              className="w-5 h-5 text-amber-600 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xs sm:text-sm text-amber-700 font-medium text-center">
              Pendaftaran ditutup:{" "}
              <span className="font-bold">28 Desember 2025</span>
            </p>
          </div>
        </section>

        {/* --- SOCIALS & LOCATIONS GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16 animate-fade-in-up [animation-delay:400ms]">
          {/* Socials - With CTA */}
          <section className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/50 shadow-sm flex flex-col justify-between">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-1">
                <span className="w-1.5 h-6 bg-secondary rounded-full"></span>
                Ikuti Keseruannya!
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Jangan lewatkan update terbaru cerita pengabdian kami di Alor.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Alor Carita on ${social.title}`}
                  className="group/btn flex flex-col items-center justify-center p-4 bg-white border border-slate-100 rounded-xl hover:border-sky-200 hover:bg-sky-50/50 transition-all duration-300"
                >
                  <div className="text-slate-600 group-hover/btn:text-sky-600 transition-all duration-300 group-hover/btn:scale-110 mb-1">
                    {social.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-700 group-hover/btn:text-primary transition-colors mb-3">
                    {social.title}
                  </span>
                  <div className="px-4 py-1.5 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded-full group-hover/btn:bg-sky-500 group-hover/btn:text-white transition-all duration-300">
                    Follow
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Locations */}
          <section className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/50 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span>
              Lokasi KKN
            </h3>
            <div className="space-y-3">
              {locations.map((loc, idx) => (
                <a
                  key={idx}
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3 bg-white border border-slate-100 hover:border-sky-200 rounded-xl transition-all hover:bg-sky-50/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-red-500 group-hover:scale-110 transition-transform">
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-slate-700 group-hover:text-primary">
                      {loc.name}
                    </span>
                  </div>
                  <svg
                    className="w-5 h-5 text-slate-400 group-hover:text-sky-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </section>
        </div>

        {/* --- FOOTER --- */}
        <footer className="text-center py-2 border-t border-slate-200/50">
          <p className="text-xs text-slate-400 font-medium tracking-widest">
            © 2026 Tim KKN-PPM UGM Alor Carita
          </p>
        </footer>
      </main>
    </div>
  );
}
