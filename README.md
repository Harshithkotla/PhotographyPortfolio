# Through My Lens — Photography Portfolio

A premium, production-ready photography portfolio website built for a Photography Club Competition. Designed to feel like a world-class international photography exhibition.

---

## ✨ Features

- **Cinematic Hero** — Full-screen Ken Burns zoom effect with dramatic title
- **Infinite Masonry Gallery** — All photographs displayed in one continuous, category-free masonry grid
- **PhotoSwipe Lightbox** — Premium fullscreen image viewer with zoom, keyboard nav, touch gestures
- **Video Gallery** — Responsive grid with fullscreen modal player
- **Elegant Animations** — Framer Motion powered fade, reveal, and parallax effects
- **Image Protection** — Right-click disabled, drag disabled, download prevented
- **Responsive** — Pixel perfect from mobile to 4K
- **SEO Ready** — Full meta tags, Open Graph, semantic HTML
- **Accessible** — ARIA labels, keyboard navigation, focus management
- **Performance** — Lazy loading, code splitting, progressive rendering

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Generate the media manifest

```bash
npm run generate-media
```

This scans `./Captures` and produces `media.json` automatically.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
PhotographyPortfolio/
│
├── Captures/                    # Your photos and videos
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # Transparent → solid navbar
│   │   ├── Hero.tsx             # Full-screen hero + Ken Burns
│   │   ├── LazyImage.tsx        # Progressive image loading
│   │   ├── MasonryGallery.tsx   # Infinite masonry + PhotoSwipe
│   │   ├── VideoModal.tsx       # Fullscreen video modal
│   │   ├── SectionDivider.tsx   # Gold ornament divider
│   │   ├── LoadingScreen.tsx    # Premium loading animation
│   │   └── Footer.tsx           # Minimal dark footer
│   │
│   ├── sections/
│   │   ├── GallerySection.tsx   # Main gallery section
│   │   ├── VideosSection.tsx    # Video grid section
│   │   ├── AboutSection.tsx     # Biography + philosophy
│   │   └── ContactSection.tsx   # Contact form + socials
│   │
│   ├── hooks/
│   │   ├── useScrolled.ts       # Scroll position detection
│   │   ├── useMedia.ts          # Fetch media.json manifest
│   │   └── useVideoModal.ts     # Video modal state management
│   │
│   ├── constants/
│   │   └── index.ts             # Nav items, socials, animations
│   │
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   │
│   ├── App.tsx                  # Root component
│   ├── main.tsx                 # React entry point
│   └── index.css                # Global luxury styles
│
├── generateMediaManifest.js     # Media scanner script
├── media.json                   # Auto-generated (do not edit)
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

---

## 📸 Adding or Removing Media

Simply add/remove files in the `Captures/` folder, then run:

```bash
npm run generate-media
```

The gallery and video section update automatically. No code changes needed.

**Supported formats:**
- Images: `.jpg`, `.jpeg`, `.png`, `.webp`
- Videos: `.mp4`, `.mov`, `.webm`

---

## 🎨 Customization

### Colors
Edit `tailwind.config.js` → `theme.extend.colors`

### Typography
Edit `tailwind.config.js` → `theme.extend.fontFamily`

### About Text
Edit `src/sections/AboutSection.tsx`

### Contact Links
Edit `src/constants/index.ts` → `SOCIAL_LINKS`

### Hero Image
The first image alphabetically from `media.json` is used as the hero. Rename files to control ordering.

---

## 🏗️ Build for Production

```bash
npm run build
```

Output goes to `./dist/`. Preview with:

```bash
npm run preview
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite 5 | Build tool |
| Tailwind CSS 3 | Styling |
| Framer Motion 11 | Animations |
| PhotoSwipe 5 | Fullscreen lightbox |
| Lucide React | Icons |

---

*"Light is the language. Patience is the grammar. The decisive moment is the sentence."*
