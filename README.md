# Portfolio Maker

A production-grade portfolio maker SaaS platform with 3D landing, visual editor, and static export capabilities.

## 🚀 Features

- **3D Landing Page** - Mandatory three.js hero with graceful fallback
- **Authentication** - Email verification, password reset, JWT sessions
- **Visual Editor** - Mobile-first editor with Library/Canvas/Inspector
- **Dashboard** - Manage projects, templates, exports, and account
- **Templates** - Curated templates including 3D Landing
- **Multi-language** - Support for EN, UA, RU, PL
- **Static Export** - Download pure HTML/CSS/JS sites
- **Modern Effects** - Parallax, glass UI, 3D effects (with reduced-motion support)

## 📁 Project Structure

```
portfolio-maker/
├── apps/
│   ├── landing/          # Marketing site with 3D hero (Next.js 15)
│   ├── web/              # Main app: editor + dashboard (Next.js 15)
│   └── api/              # Backend API + workers (NestJS)
├── packages/
│   ├── shared-schemas/   # Zod schemas & types
│   ├── ui/               # Shared components & Tailwind config
│   ├── renderer/         # RSC render helpers
│   └── exporter/         # ZIP bundler & S3 uploader
└── infra/
    └── docker-compose.yml
```

## 🛠️ Tech Stack

### Monorepo & Tooling
- **Node.js** ≥ 20.x
- **pnpm** workspaces + **Turborepo**
- **TypeScript** end-to-end
- **ESLint** + **Prettier** + **Husky**

### Frontend
- **Next.js 15** (App Router, RSC/SSG)
- **Tailwind CSS** + **Radix UI**
- **Zustand** + **TanStack Query**
- **next-intl** (i18n)
- **Framer Motion** + **GSAP** (parallax)
- **three.js** (3D hero)

### Backend
- **NestJS** (REST API)
- **PostgreSQL 15+** + **Prisma ORM**
- **Redis** + **BullMQ** (queues)
- **S3-compatible** storage (MinIO/S3)
- **Sharp** (image processing)

### Auth & Security
- **Auth.js** (NextAuth) with email verification
- **Argon2id** password hashing
- **RBAC** (owner, collaborator, admin)
- **CSRF** + **CSP** + **Rate limiting**

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 20.x
- pnpm ≥ 8.x
- Docker & Docker Compose (for local dev)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd portfolio-maker

# Install dependencies
pnpm install

# Set up environment variables
cp apps/landing/.env.example apps/landing/.env
cp apps/web/.env.example apps/web/.env
cp apps/api/.env.example apps/api/.env

# Start infrastructure (PostgreSQL, Redis, MinIO)
docker-compose up -d

# Run database migrations
pnpm --filter @pm/api prisma migrate dev

# Seed demo data
pnpm seed

# Start all apps in development mode
pnpm dev
```

### Access Points

- **Landing**: http://localhost:3001
- **Web App**: http://localhost:3000
- **API**: http://localhost:4000

## 📦 Available Scripts

```bash
pnpm dev              # Run all apps in development mode
pnpm build            # Build all apps for production
pnpm lint             # Lint all packages
pnpm test             # Run tests
pnpm clean            # Clean all build artifacts
pnpm seed             # Seed database with demo data
pnpm export:demo      # Generate a demo export
```

## 🏗️ Development

### Creating a New Section

1. Add section type to `packages/shared-schemas/src/section.ts`
2. Create component in `packages/ui/src/sections/`
3. Register in renderer pipeline
4. Add to template catalog

### Adding a New Template

1. Create template definition in `apps/api/prisma/seed.ts`
2. Add preview assets
3. Define default section data
4. Tag appropriately (minimal, creative, 3d, etc.)

### Exporting Sites

The export worker generates static sites:

1. User triggers export from dashboard
2. Job queued in BullMQ
3. Worker renders RSC to static HTML per locale
4. Assets copied, hashed, and optimized
5. ZIP bundle uploaded to S3
6. Download URL returned to user

## 🔒 Security

- Email verification required for new accounts
- Session cookies: httpOnly, sameSite, secure
- CSRF protection on state-changing routes
- Upload whitelist & size limits
- Strict CSP headers
- Rate limiting on auth & export endpoints
- Audit logging for sensitive actions

## 🌐 Multi-Language Support

Content supports EN, UA, RU, PL:

- Editor UI localized via `next-intl`
- Site content localized per field
- Export generates folder per enabled locale
- Fallback to default locale if missing

## 📊 Performance Budgets

- Exported base runtime: ≤ 120 KB gzip
- Heavy section JS: ≤ 20 KB gzip each
- three.js loads only where enabled
- Target Lighthouse scores ≥ 90 (Perf/SEO/A11y)

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests (Playwright)
pnpm --filter @pm/web test:e2e

# Type checking
pnpm --filter @pm/web type-check
```

## 📚 Documentation

- [Architecture](./docs/architecture.md)
- [Editor UX](./docs/editor-ux.md)
- [Exporter](./docs/exporter.md)
- [Security](./docs/security.md)

## 🗺️ Roadmap

- [x] Phase 0: Foundations (monorepo, CI, Docker, auth)
- [x] Phase 1: Landing with 3D hero
- [ ] Phase 2: Dashboard & project management
- [ ] Phase 3: Visual editor core
- [ ] Phase 4: Export worker & ZIP generation
- [ ] Phase 5: Templates & effects library
- [ ] Phase 6: Billing & team collaboration

## 📄 License

Proprietary - All rights reserved

## 🤝 Contributing

This is a private project. Contact the maintainers for contribution guidelines.

---

Built with ❤️ using Node.js, Next.js, and NestJS
