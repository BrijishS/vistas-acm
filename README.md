# VISTAS ACM — Official Student Chapter Website

A premium, production-ready website for the VISTAS ACM Student Chapter at Vels Institute of Science, Technology and Advanced Studies, Chennai.

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion + GSAP |
| Intro animation | GSAP atmospheric reveal |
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
│   ├── admin/              # Server-authenticated admin tools
│   └── api/admin/          # Admin session endpoints
├── components/
│   ├── intro/              # Atmospheric intro animation
│   ├── layout/             # Navbar, Footer
│   ├── pages/              # Full page components
│   ├── providers/          # Lenis smooth scroll
│   ├── sections/           # Homepage sections
│   └── ui/                 # Reusable UI (atmospheric backgrounds, Animated)
├── data/                   # Content data files (TypeScript)
│   ├── chapter.ts          # Verified ACM chapter info
│   ├── team.ts             # 10 real team members
│   ├── domains.ts          # 6 technical domains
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
4. Configure `ADMIN_PASSWORD` (at least 12 characters), `ADMIN_SESSION_SECRET` (at least 32 bytes), `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` as deployment environment variables.
5. Apply the SQL migrations in `supabase/migrations/` to the configured Supabase project. The service-role key must remain server-only.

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
| Background | `#070610` |
| Deep surface | `#0B0815` |
| Surface | `#110D20` |
| Raised surface | `#1A1230` |
| Violet | `#9B5CFF` |
| Magenta | `#EA2FFF` |
| Text | `#F6F3FA` |
| Muted | `#A69AB5` |
| Display / heading / body | Sora / Space Grotesk / Inter |

## 📰 Newsroom

The public `/news` page and homepage updates section read published items from
Supabase. Authorized administrators can create, edit, delete, draft, publish,
and schedule announcements from Admin → Newsroom. Categories include
technical articles, event summaries, achievements, competitions, workshop
reports, and newsletters. Scheduled items remain hidden until their publication
time.

The newsroom is unavailable until Supabase and the database migrations are
configured. It does not create sample or fabricated chapter updates.

## ✅ Features

- [x] Atmospheric intro reveal animated with GSAP
- [x] Skip intro / session memory (no repeat on page reload)
- [x] Responsive design (mobile / tablet / desktop)
- [x] Smooth scroll (Lenis)
- [x] Shared Framer Motion timing, reduced-motion-aware reveals, and staggered admin dashboard transitions
- [x] Animated homepage sections with scroll triggers
- [x] Interactive domains explorer
- [x] Team directory with bio modal
- [x] Gallery lightbox and category filter when images are published
- [x] Contact form with native validation (client-side demo; message delivery is not configured)
- [x] Server-verified admin sign-in and protected content APIs
- [x] Supabase-backed newsroom drafts, publishing, and scheduling (requires project configuration)
- [x] Reduced-motion support
- [x] Zero TypeScript errors
- [x] Ready for Vercel deployment

## 📧 Chapter Info

- **Institution**: Vels Institute of Science, Technology and Advanced Studies
- **Location**: Chennai, India
- **Charter Date**: May 2025
- **Faculty Contact**: nudayakumar.se@vistas.ac.in
- **Instagram**: [@vistas_acm](https://www.instagram.com/vistas_acm/)
