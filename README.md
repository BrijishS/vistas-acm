# VISTAS ACM — Official Student Chapter Website

A premium, production-ready website for the VISTAS ACM Student Chapter at Vels Institute of Science, Technology and Advanced Studies, Chennai.

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion with page-specific reveal styles, shared timing, and reduced-motion support |
| Campus intro | Native HTML video with a 7-second maximum |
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
│   ├── admin/             # Authenticated content and membership management
│   ├── hooks/             # Shared client-side content loading
│   ├── intro/              # Atmospheric intro animation
│   ├── layout/             # Navbar, Footer
│   ├── pages/              # Full page components
│   ├── providers/          # Lenis smooth scroll
│   ├── sections/           # Homepage sections
│   └── ui/                 # Reusable UI (atmospheric backgrounds, Animated)
├── data/                   # Content data files (TypeScript)
│   ├── chapter.ts          # Verified ACM chapter info
│   ├── team.ts             # Verified team profiles and directory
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

### Manage chapter content

After configuring Supabase and applying the migrations, sign in at `/admin` to
create, edit, publish, and remove events, projects, team profiles, and gallery
items. Media fields accept an HTTPS URL or a path to an asset already stored in
`public/`; a media-upload service is not configured. The Team tab can import the
existing verified directory into Supabase before new profiles are added.

Membership registrations are saved through the server-side membership API and
can be reviewed and assigned a pending, accepted, or rejected status in the
admin dashboard. The service-role key must never be exposed to the browser.

The Contact form opens a prefilled draft to the verified faculty contact in the
visitor's email application. It does not send or store a message through the
website.

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#080B12` |
| Alternating section surface | `#101B2B` |
| Card surface | Navy gradient with a restrained blue border |
| ACM blue | `#147DCC` |
| Cyan accent | `#28B8FF` |
| Text | `#F8F7FF` |
| Muted | `#B7C7DA` |
| Display / heading / body | Sora / Space Grotesk / Inter |

Page surfaces use subtle, route-specific blue/cyan ambient washes. The homepage
uses the local VISTAS campus still alongside the official chapter logo; the
campus video remains confined to the skippable introduction.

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

- [x] Campus video intro capped at 7 seconds, with skip and Escape controls
- [x] VISTAS ACM logo can replay the campus intro
- [x] Responsive design (mobile / tablet / desktop)
- [x] Editorial homepage hero with genuine VISTAS campus imagery
- [x] Smooth scroll (Lenis)
- [x] Shared Framer Motion timing, page-specific reveals, route transitions, and staggered dashboard navigation
- [x] Scroll-responsive homepage hero and global scroll progress
- [x] Contextual interactions for mission/vision, domain selection, team filters, event/project details, timeline, gallery lightbox, and membership states
- [x] Interactive domains explorer
- [x] Team directory with member profiles and verified local roster fallback
- [x] Gallery lightbox and category filter when images are published
- [x] Events, projects, team, and gallery read published Supabase content when configured
- [x] Admin content management for events, projects, team, and gallery
- [x] Membership registration review and status updates for authorized admins
- [x] Recent activity feed and live content inventory when Supabase is configured
- [x] Contact form validates fields and opens a clearly identified email draft
- [x] Server-verified admin sign-in and protected content APIs
- [x] Supabase-backed newsroom drafts, publishing, and scheduling (requires project configuration)
- [x] Reduced-motion support
- [x] Ready for Vercel deployment

## 📧 Chapter Info

- **Institution**: Vels Institute of Science, Technology and Advanced Studies
- **Location**: Chennai, India
- **Charter Date**: May 2025
- **Faculty Contact**: nudayakumar.se@vistas.ac.in
- **Instagram**: [@vistas_acm](https://www.instagram.com/vistas_acm/)
