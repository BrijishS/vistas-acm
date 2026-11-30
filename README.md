# VISTAS ACM — Official Student Chapter Website

A premium, production-ready website for the VISTAS ACM Student Chapter at Vels Institute of Science, Technology and Advanced Studies, Chennai.

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| 3D / Neural Intro | Three.js (Canvas API) |
| Smooth Scroll | Lenis |
| Fonts | Space Grotesk, Sora, Inter, IBM Plex Mono |

## 📁 Project Structure

```
vistas-acm/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   ├── page.tsx            # Homepage
│   ├── about/page.tsx
│   ├── domains/page.tsx
│   ├── events/page.tsx
│   ├── projects/page.tsx
│   ├── team/page.tsx
│   ├── gallery/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── intro/              # Neural network intro animation
│   ├── layout/             # Navbar, Footer
│   ├── pages/              # Full page components
│   ├── providers/          # Lenis smooth scroll
│   ├── sections/           # Homepage sections
│   └── ui/                 # Reusable UI (NeuralBg, Animated)
├── data/                   # Content data files (TypeScript)
│   ├── chapter.ts          # Verified ACM chapter info
│   ├── team.ts             # 10 real team members
│   ├── domains.ts          # 5 technical domains
│   ├── events.ts           # Events (populate as confirmed)
│   ├── projects.ts         # Projects (populate as confirmed)
│   └── gallery.ts          # Gallery (populate as confirmed)
└── lib/                    # Shared utilities
```

## 🛠 Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Deployment (Vercel)

1. Push to GitHub
2. Connect repo to Vercel
3. Set framework to Next.js (auto-detected)
4. Deploy — no environment variables needed for base version

## 📝 Adding Content

### Add an Event
Edit `data/events.ts`:
```ts
{
  id: "event-001",
  title: "Workshop Name",
  description: "...",
  date: "December 15, 2025",
  venue: "VISTAS Campus",
  type: "upcoming",
  tags: ["Workshop"],
}
```

### Add a Project
Edit `data/projects.ts`:
```ts
{
  id: "project-001",
  title: "Project Name",
  description: "...",
  techStack: ["React", "Python"],
  githubUrl: "https://github.com/...",
}
```

### Add a Gallery Image
Edit `data/gallery.ts`:
```ts
{
  id: "gallery-001",
  src: "/images/gallery/photo.jpg",
  alt: "Description",
  caption: "Event Name",
  category: "Workshops",
}
```
Place images in `public/images/gallery/`.

### Add a Team Member Photo
1. Add photo to `public/images/team/`
2. Set `image: "/images/team/member.jpg"` in `data/team.ts`

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#020817` |
| Deep surface | `#040d1e` |
| Surface | `#06162b` |
| Primary blue | `#19a8ff` |
| Electric blue | `#087bff` |
| Text | `#f2f7ff` |
| Muted | `#9aacc4` |

## ✅ Features

- [x] Cinematic AI Neural Network intro animation (6 scenes)
- [x] Skip intro / session memory (no repeat on page reload)
- [x] Responsive design (mobile / tablet / desktop)
- [x] Smooth scroll (Lenis)
- [x] Animated homepage sections with scroll triggers
- [x] Interactive domains explorer
- [x] Team directory with bio modal
- [x] Gallery with lightbox and category filter
- [x] Contact form with validation
- [x] Reduced-motion support
- [x] Zero TypeScript errors
- [x] Static pre-rendering on all 9 routes
- [x] Ready for Vercel deployment

## 📧 Chapter Info

- **Institution**: Vels Institute of Science, Technology and Advanced Studies
- **Location**: Chennai, India
- **Charter Date**: May 2025
- **Faculty Contact**: nudayakumar.se@vistas.ac.in
- **Instagram**: [@vistas_acm](https://www.instagram.com/vistas_acm/)
