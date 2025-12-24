import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Links Alor Carita - KKN-PPM UGM 2026",
  description:
    "Tim KKN-PPM UGM Periode II 2026 di Kec. Kabola, Kab. Alor, Nusa Tenggara Timur",
  keywords: [
    "KKN",
    "PPM",
    "UGM",
    "Alor",
    "Carita",
    "2026",
    "Kabola",
    "NTT",
    "Kuliah Kerja Nyata",
  ],
  authors: [{ name: "Tim KKN-PPM UGM Alor Carita" }],
  openGraph: {
    title: "Links Alor Carita - KKN-PPM UGM 2026",
    description:
      "Bergabunglah dengan KKN-PPM UGM di Alor! Pendaftaran dibuka hingga 28 Desember 2025.",
    url: "https://links.alorcarita.com",
    siteName: "Alor Carita",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Links Alor Carita - KKN-PPM UGM 2026",
    description:
      "Bergabunglah dengan KKN-PPM UGM di Alor! Pendaftaran dibuka hingga 28 Desember 2025.",
  },
  icons: {
    icon: "/logo-alor-carita.svg",
    apple: "/logo-alor-carita.svg",
    shortcut: "/logo-alor-carita.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
