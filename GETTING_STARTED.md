# Getting Started with Portfolio Maker

Welcome to Portfolio Maker! This guide will help you get up and running quickly.

## ✅ What's Been Built

**Phase 1 Complete**: Landing page with mandatory 3D hero

- ✅ Monorepo structure (pnpm + Turborepo)
- ✅ Shared packages (`@pm/shared-schemas`, `@pm/ui`)
- ✅ Landing page (`apps/landing`)
  - ✅ 3D hero with three.js (with fallback)
  - ✅ Multi-language (EN, UA, RU, PL)
  - ✅ Glass UI design system
  - ✅ All pages (home, templates, pricing, docs)
- ✅ Comprehensive documentation
- ✅ Docker Compose for local services

**Coming Next**: Dashboard, auth, and visual editor

---

## 🚀 Quick Start (5 minutes)

### 1. Prerequisites

Make sure you have installed:
- **Node.js** ≥ 20.x ([download](https://nodejs.org/))
- **pnpm** ≥ 8.x (install: `npm install -g pnpm`)
- **Docker Desktop** ([download](https://www.docker.com/products/docker-desktop/))

### 2. Clone & Install

```bash
git clone <repo-url>
cd portfolio-maker
pnpm install
```

This will install all dependencies for all packages (~450 packages, takes ~15 seconds).

### 3. Build Shared Packages

```bash
pnpm --filter @pm/shared-schemas build
pnpm --filter @pm/ui build
```

These are required before running any apps.

### 4. Start Landing Page

```bash
cd apps/landing
pnpm dev
```

Open http://localhost:3001

**That's it!** You should see the landing page with the 3D hero.

---

## 🎯 Common Tasks

### View Landing Page in Different Languages

- **English**: http://localhost:3001 or http://localhost:3001/en
- **Ukrainian**: http://localhost:3001/uk
- **Russian**: http://localhost:3001/ru
- **Polish**: http://localhost:3001/pl

### Build for Production

```bash
# Build everything
pnpm build

# Build specific app
pnpm --filter @pm/landing build

# Start production server
cd apps/landing
pnpm start
```

### Start Infrastructure (for future phases)

```bash
docker-compose up -d
```

This starts:
- **PostgreSQL** on port 5432
- **Redis** on port 6379
- **MinIO** (S3) on ports 9000 (API) & 9001 (Console)

Access MinIO console: http://localhost:9001 (minioadmin / minioadmin)

### Stop Infrastructure

```bash
docker-compose down
```

---

## 📁 Project Structure

```
portfolio-maker/
├── apps/
│   ├── landing/          ✅ Marketing site (Next.js 15 + 3D hero)
│   ├── web/              ⏳ Main app (not yet built)
│   └── api/              ⏳ Backend API (not yet built)
├── packages/
│   ├── shared-schemas/   ✅ Zod validation schemas
│   ├── ui/               ✅ React components + Tailwind
│   ├── renderer/         ⏳ RSC render helpers (not yet built)
│   └── exporter/         ⏳ ZIP bundler (not yet built)
├── docs/                 ✅ Comprehensive documentation
│   ├── architecture.md
│   ├── editor-ux.md
│   ├── exporter.md
│   ├── security.md
│   └── deployment.md
├── scripts/              ✅ Helper scripts
└── docker-compose.yml    ✅ Local infrastructure
```

---

## 🧪 Testing the 3D Hero

The 3D hero is the signature feature. Here's how to test it:

### Desktop

1. Open landing page: http://localhost:3001
2. Move your mouse around → 3D object should follow
3. Open DevTools → Switch to another tab → 3D should pause
4. Return to tab → 3D should resume

### Mobile

1. Open on mobile browser or DevTools mobile emulation
2. Tilt device or touch/drag → 3D should respond
3. If WebGL not supported → Shows static gradient fallback

### Reduced Motion

1. Enable reduced motion:
   - **macOS**: System Preferences → Accessibility → Display → Reduce motion
   - **Windows**: Settings → Ease of Access → Display → Show animations
   - **Chrome DevTools**: Rendering → Emulate prefers-reduced-motion: reduce
2. Refresh page → Should show static fallback instead of 3D

### WebGL Fallback

1. Open DevTools Console
2. Disable WebGL: Settings → Debugger → Disable WebGL
3. Refresh → Should show gradient fallback

---

## 🎨 Customizing

### Change Landing Page Colors

Edit `apps/landing/src/app/globals.css`:

```css
:root {
  --color-accent: 99 102 241;  /* Change this RGB value */
}
```

### Add a New Page

1. Create `apps/landing/src/app/[locale]/my-page/page.tsx`
2. Use the template:

```typescript
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { setRequestLocale } from "next-intl/server";

export default async function MyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen">
        {/* Your content here */}
      </main>
      <Footer />
    </>
  );
}
```

3. Add translations in `apps/landing/src/messages/{locale}.json`

### Add a Component to UI Package

1. Create `packages/ui/src/my-component.tsx`
2. Export it in `packages/ui/src/index.ts`
3. Rebuild: `pnpm --filter @pm/ui build`
4. Use in any app: `import { MyComponent } from "@pm/ui"`

---

## 🐛 Troubleshooting

### "pnpm: command not found"

Install pnpm:
```bash
npm install -g pnpm
```

### Build fails with "Cannot find module"

Build packages in order:
```bash
pnpm --filter @pm/shared-schemas build
pnpm --filter @pm/ui build
pnpm --filter @pm/landing build
```

### Port 3001 already in use

Change port:
```bash
cd apps/landing
pnpm dev -p 3002
```

### Docker containers won't start

Reset Docker:
```bash
docker-compose down -v
docker-compose up -d
```

### TypeScript errors in IDE

Ensure packages are built and restart your IDE/TypeScript server.

---

## 📚 Learn More

- **[README.md](./README.md)**: Project overview and commands
- **[Architecture](./docs/architecture.md)**: System design and data flow
- **[Editor UX](./docs/editor-ux.md)**: Visual editor specifications
- **[Security](./docs/security.md)**: Security guidelines
- **[Deployment](./docs/deployment.md)**: How to deploy to production
- **[PROJECT_STATUS.md](./PROJECT_STATUS.md)**: Current progress and roadmap
- **[CONTRIBUTING.md](./CONTRIBUTING.md)**: How to contribute

---

## 🎯 Next Steps

Depending on your role:

### For Developers

1. **Explore the landing page code** in `apps/landing/src/`
2. **Study the 3D hero** in `apps/landing/src/components/Hero3D.tsx`
3. **Check shared schemas** in `packages/shared-schemas/src/`
4. **Review the architecture** in `docs/architecture.md`
5. **Start building Phase 2** (Dashboard & Auth)

### For Designers

1. **Review the design system** in `packages/ui/src/`
2. **Check Tailwind config** in `packages/ui/tailwind.config.js`
3. **Customize colors/fonts** in `apps/landing/src/app/globals.css`
4. **Design new sections** for the editor (coming in Phase 3)

### For Product Managers

1. **Review requirements** in the main README
2. **Check progress** in `PROJECT_STATUS.md`
3. **Plan Phase 2** (Dashboard & Auth features)
4. **Define user flows** for the visual editor

---

## ❓ Questions?

- **Issues**: Open a GitHub issue
- **Discussions**: GitHub Discussions
- **Email**: dev@portfolio-maker.com

---

## 🎉 You're Ready!

The foundation is solid. The landing page is production-ready with:
- ✅ Mandatory 3D hero (with all fallbacks)
- ✅ Multi-language support (4 languages)
- ✅ Glass UI design system
- ✅ Responsive mobile-first design
- ✅ Performance optimized
- ✅ Security headers

**Now let's build the rest!** 🚀

Check `PROJECT_STATUS.md` for the roadmap and what's coming next.
