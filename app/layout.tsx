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
  title: "Alor Carita - KKN-PPM UGM 2026",
  description:
    "Tim KKN-PPM UGM Periode II 2026 di Kec. Kabola, Kab. Alor, Nusa Tenggara Timur",
  keywords: ["KKN", "PPM", "UGM", "Alor", "Carita", "2026", "Kabola", "NTT", "Kuliah Kerja Nyata"],
  authors: [{ name: "Tim KKN-PPM UGM Alor Carita" }],
  openGraph: {
    title: "Alor Carita - KKN-PPM UGM 2026",
    description: "Bergabunglah dengan KKN-PPM UGM di Alor! Pendaftaran dibuka hingga 28 Desember 2025.",
    url: "https://alorcarita.com",
    siteName: "Alor Carita",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alor Carita - KKN-PPM UGM 2026",
    description: "Bergabunglah dengan KKN-PPM UGM di Alor! Pendaftaran dibuka hingga 28 Desember 2025.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/logo-alor-carita.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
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
