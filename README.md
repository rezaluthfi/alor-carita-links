# Alor Carita Links

> Link aggregator website untuk KKN-PPM UGM Periode II 2026 di Kec. Kabola, Kab. Alor, NTT

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?logo=typescript)](https://www.typescriptlang.org/)

## 🌊 About

Website link aggregator untuk Tim KKN-PPM UGM Alor Carita 2026, menyediakan akses cepat ke:
- 📖 Buku Panduan Pendaftaran
- ✏️ Formulir Pendaftaran
- 📄 Surat Pernyataan Komitmen
- 🖼️ Poster Pendaftaran
- 📍 Lokasi KKN (Kabola, Alila Timur, Pante Deere)
- 📱 Social Media (Instagram & TikTok)

**Deadline Pendaftaran:** 28 Desember 2025

## ✨ Features

- 🎨 **Ocean Blue Theme** - Professional & clean design
- ♿ **Accessible** - ARIA labels & keyboard navigation
- 📱 **Responsive** - Mobile-first design
- 🔍 **SEO Optimized** - Open Graph & Twitter cards
- ⚡ **Fast** - Optimized assets & performance
- 🎭 **Glassmorphism UI** - Modern visual effects

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ 
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/rezaluthfi/alor-carita-links.git
cd alor-carita-links

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Deployment:** Vercel (recommended)

## 🛠️ Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📁 Project Structure

```
alor-carita-links/
├── app/
│   ├── globals.css       # Global styles & theme
│   ├── layout.tsx        # Root layout & SEO
│   ├── page.tsx          # Main page component
│   └── favicon.ico       # Browser icon
├── public/
│   ├── logo-all.svg      # Combined logo
│   ├── alor-carita-title.svg
│   └── ornamen-*.svg     # Background decorations
├── package.json
└── README.md
```

## 🎨 Design System

### Colors
- **Primary:** `#0077b6` (Ocean Blue)
- **Secondary:** `#0096c7` (Pacific Blue)
- **Accent:** `#caf0f8` (Sea Foam)
- **Background:** Gradient `sky-50 → cyan-50 → blue-100`

### Typography
- **Font:** Geist Sans & Geist Mono

## 🌐 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rezaluthfi/alor-carita-links)

### Manual Deployment

```bash
# Build
npm run build

# The output will be in .next/ folder
# Deploy to your hosting provider
```

**Domain:** `links.alorcarita.com`

## 📝 Environment Variables

No environment variables required for basic deployment.

## 🔧 Configuration

### Update Links
Edit `app/page.tsx`:
```tsx
const links = [
  {
    title: "Your Link Title",
    description: "Link description",
    url: "https://your-url.com",
    icon: <YourIcon />
  }
];
```

### Update Deadline
Edit `app/page.tsx` line ~183:
```tsx
Pendaftaran ditutup: <span className="font-bold">28 Desember 2025</span>
```

### Update SEO
Edit `app/layout.tsx`:
```tsx
export const metadata: Metadata = {
  title: "Your Title",
  description: "Your description",
  // ...
};
```

## 🤝 Contributing

This is a private project for KKN-PPM UGM Alor Carita 2026.

## 📄 License

© 2026 Tim KKN-PPM UGM Alor Carita. All rights reserved.

## 👥 Team

**Tim KKN-PPM UGM Periode II 2026**  
Kecamatan Kabola, Kabupaten Alor, Nusa Tenggara Timur

## 📞 Contact

- 📧 Email: [Contact via Instagram](https://instagram.com/alorcarita)
- 📱 Instagram: [@alorcarita](https://instagram.com/alorcarita)
- 🎵 TikTok: [@alor.carita](https://tiktok.com/@alor.carita)

---

**Built with ❤️ for Alor Carita**
