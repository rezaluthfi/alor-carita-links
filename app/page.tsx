"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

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
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(true);

  useEffect(() => {
    // Target date: December 29, 2025, 00:00:00
    const targetDate = new Date("2025-12-29T00:00:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setIsRegistrationOpen(true);
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setIsRegistrationOpen(false);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-linear-to-br from-sky-50 via-cyan-50/50 to-blue-100/30 text-slate-800">
      {/* Dynamic Background Ornaments */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-sky-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-float pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-100 h-100 bg-cyan-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 animate-float [animation-delay:2s] pointer-events-none" />

      <div className="absolute top-10 left-0 opacity-5 sm:opacity-5 pointer-events-none">
        <Image
          src="/ornamen-1.svg"
          alt=""
          width={100}
          height={100}
          className="w-20 sm:w-28 animate-spin-slow invert"
        />
      </div>
      <div className="absolute right-0 top-1/4 opacity-10 sm:opacity-5 pointer-events-none">
        <Image
          src="/ornamen-3.svg"
          alt=""
          width={200}
          height={200}
          className="w-48 sm:w-64 animate-spin-reverse invert"
        />
      </div>
      <div className="absolute bottom-10 left-0 opacity-10 sm:opacity-5 pointer-events-none">
        <Image
          src="/ornamen-2.svg"
          alt=""
          width={150}
          height={150}
          className="w-32 sm:w-48 animate-spin-slow invert"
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

          {/* Titles with Background Image */}
          <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg aspect-video">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/img-alor-view.png"
                alt="Alor View"
                fill
                className="object-cover object-[center_70%]"
                priority
              />
            </div>

            {/* Content */}
            <div className="relative space-y-2 sm:space-y-3 py-4 sm:py-8 px-4 sm:px-6 h-full flex flex-col items-center justify-end pb-4 sm:pb-6">
              <div className="relative w-80 h-28 sm:w-104 sm:h-36 md:w-md md:h-36">
                <Image
                  src="/alor-carita-title.svg"
                  alt="Alor Carita"
                  fill
                  className="object-contain"
                />
              </div>

              <div className="space-y-0.5 sm:space-y-1 text-center">
                <h1 className="text-white font-bold text-base sm:text-lg md:text-xl tracking-tight drop-shadow-lg">
                  KKN-PPM UGM PERIODE II 2026
                </h1>
                <p className="text-white/90 text-xs sm:text-sm md:text-base font-light drop-shadow-md">
                  Kec. Kabola, Kab. Alor, Nusa Tenggara Timur
                </p>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          {isRegistrationOpen ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-6 bg-linear-to-r from-sky-500/10 to-cyan-500/10 border border-sky-500/20 rounded-full">
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
              </span>
              <span className="text-sky-700 font-medium text-xs sm:text-sm tracking-wide">
                Rekrutmen Terbuka Sedang Berlangsung!
              </span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-6 bg-linear-to-r from-red-500/10 to-rose-500/10 border border-red-500/20 rounded-full">
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span className="text-red-700 font-medium text-xs sm:text-sm tracking-wide">
                Pendaftaran Telah Ditutup
              </span>
            </div>
          )}

          {/* Countdown Timer */}
          {isRegistrationOpen ? (
            <div className="w-full max-w-md space-y-3">
              <div className="text-center">
                <p className="text-sm font-semibold text-slate-700 mb-1">
                  Waktu Tersisa Pendaftaran
                </p>
                <p className="text-xs text-slate-500">
                  Ditutup: 29 Desember 2025, 00:00 WIB
                </p>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                <div className="bg-linear-to-br from-sky-500 to-cyan-500 rounded-xl p-3 sm:p-4 shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {timeLeft.days}
                    </div>
                    <div className="text-xs text-sky-100 mt-1 font-medium">
                      Hari
                    </div>
                  </div>
                </div>

                <div className="bg-linear-to-br from-sky-500 to-cyan-500 rounded-xl p-3 sm:p-4 shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {timeLeft.hours}
                    </div>
                    <div className="text-xs text-sky-100 mt-1 font-medium">
                      Jam
                    </div>
                  </div>
                </div>

                <div className="bg-linear-to-br from-sky-500 to-cyan-500 rounded-xl p-3 sm:p-4 shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {timeLeft.minutes}
                    </div>
                    <div className="text-xs text-sky-100 mt-1 font-medium">
                      Menit
                    </div>
                  </div>
                </div>

                <div className="bg-linear-to-br from-sky-500 to-cyan-500 rounded-xl p-3 sm:p-4 shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {timeLeft.seconds}
                    </div>
                    <div className="text-xs text-sky-100 mt-1 font-medium">
                      Detik
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-md bg-linear-to-br from-red-50 to-rose-50 border border-red-200 rounded-xl p-6 text-center">
              <svg
                className="w-16 h-16 mx-auto text-red-500 mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-lg font-bold text-red-700 mb-1">
                Pendaftaran Telah Ditutup
              </p>
              <p className="text-sm text-red-600">
                Terima kasih atas antusiasmenya, Teman Alor!. Periode rekrutmen
                terbuka telah berakhir pada 29 Desember 2025.
              </p>
            </div>
          )}
        </header>

        {/* --- MAIN LINKS --- */}
        <section className="space-y-4 mb-12 animate-fade-in-up [animation-delay:200ms]">
          {isRegistrationOpen
            ? links.map((link, index) => (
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
              ))
            : links.map((link, index) => (
                <div
                  key={index}
                  className="flex items-center p-5 bg-slate-100/70 backdrop-blur-md border border-slate-300/60 rounded-xl shadow-sm min-h-20 opacity-60 cursor-not-allowed"
                >
                  <div className="p-3 bg-slate-200 text-slate-400 rounded-lg shrink-0">
                    {link.icon}
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="text-slate-500 font-semibold">
                      {link.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {link.description}
                    </p>
                  </div>
                  <div className="text-slate-400 shrink-0">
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
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                </div>
              ))}
        </section>

        {/* --- SOCIALS & LOCATIONS --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-8 animate-fade-in-up [animation-delay:400ms]">
          {/* Locations */}
          <section className="bg-white/60 backdrop-blur-sm rounded-xl p-5 sm:p-6 border border-white/50 shadow-sm">
            <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-1.5 h-5 sm:h-6 bg-secondary rounded-full"></span>
              Lokasi KKN
            </h3>
            <div className="space-y-2 sm:space-y-3">
              {locations.map((loc, idx) => (
                <a
                  key={idx}
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 p-3 bg-white border border-slate-100 hover:border-sky-200 rounded-lg transition-all hover:bg-sky-50/50"
                >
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
                  <span className="text-sm font-medium text-slate-700 group-hover:text-primary flex-1">
                    {loc.name}
                  </span>
                  <svg
                    className="w-4 h-4 text-slate-400 group-hover:text-sky-500"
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
                </a>
              ))}
            </div>
          </section>

          {/* Socials */}
          <section className="bg-white/60 backdrop-blur-sm rounded-xl p-5 sm:p-6 border border-white/50 shadow-sm">
            <h3 className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-2 mb-3 sm:mb-4">
              <span className="w-1.5 h-5 sm:h-6 bg-secondary rounded-full"></span>
              Media Sosial
            </h3>
            <div className="space-y-2 sm:space-y-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Alor Carita on ${social.title}`}
                  className="group flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-lg hover:border-sky-200 hover:bg-sky-50/50 transition-all"
                >
                  <div className="text-slate-600 group-hover:text-sky-600 transition-colors">
                    {social.icon}
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-semibold text-slate-700 group-hover:text-primary transition-colors block">
                      {social.title}
                    </span>
                    <span className="text-xs text-slate-500">
                      {social.username}
                    </span>
                  </div>
                  <svg
                    className="w-4 h-4 text-slate-400 group-hover:text-sky-500"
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
                </a>
              ))}
            </div>
          </section>
        </div>

        {/* --- CONTACT INFO --- */}
        <section className="mb-4 sm:mb-12 animate-fade-in-up [animation-delay:500ms]">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-5 sm:p-6 border border-white/50 shadow-sm">
            <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-5 sm:h-6 bg-secondary rounded-full"></span>
              Narahubung
            </h3>
            <div className="space-y-2 sm:space-y-3">
              {/* WhatsApp - Khoirunnisa */}
              <a
                href="https://wa.me/6283117149096"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 p-3 bg-white border border-slate-100 hover:border-sky-200 rounded-lg transition-all hover:bg-sky-50/50"
              >
                <div className="text-green-600 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-primary flex-1">
                  Khoirunnisa
                </span>
                <svg
                  className="w-4 h-4 text-slate-400 group-hover:text-sky-500"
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
              </a>

              {/* WhatsApp - Kasya */}
              <a
                href="https://wa.me/6287770422794"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 p-3 bg-white border border-slate-100 hover:border-sky-200 rounded-lg transition-all hover:bg-sky-50/50"
              >
                <div className="text-green-600 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-primary flex-1">
                  Kasya
                </span>
                <svg
                  className="w-4 h-4 text-slate-400 group-hover:text-sky-500"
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
              </a>

              {/* Email */}
              <a
                href="mailto:alorcarita.kknugm@gmail.com"
                className="group flex items-center gap-3 p-3 bg-white border border-slate-100 hover:border-sky-200 rounded-lg transition-all hover:bg-sky-50/50"
              >
                <div className="text-slate-600 group-hover:scale-110 transition-transform">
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
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-primary flex-1">
                  Email
                </span>
                <svg
                  className="w-4 h-4 text-slate-400 group-hover:text-sky-500"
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
              </a>
            </div>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="text-center py-2 border-t border-slate-200/50">
          <p className="text-xs text-slate-400 font-light tracking-widest">
            © 2026 KKN-PPM UGM Alor Carita. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
