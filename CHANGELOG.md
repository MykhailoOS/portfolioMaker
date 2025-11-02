# Changelog

All notable changes to Portfolio Maker will be documented in this file.

## [Unreleased]

### Phase 0 - Foundations ✅

#### Added
- Monorepo structure with pnpm workspaces and Turborepo
- TypeScript configuration across all packages
- ESLint and Prettier for code quality
- Docker Compose for local development (PostgreSQL, Redis, MinIO)
- Shared packages:
  - `@pm/shared-schemas`: Zod validation schemas (auth, projects, sections, assets, themes, exports)
  - `@pm/ui`: Shared React components with Tailwind CSS (Button, Card, Input, Label, Tabs)
- Comprehensive documentation:
  - README.md with quick start guide
  - Architecture documentation
  - Editor UX specifications
  - Exporter workflow documentation
  - Security guidelines

#### Packages Created
- Root package with Turbo pipeline configuration
- `packages/shared-schemas` with complete type system
- `packages/ui` with Radix UI primitives and Tailwind

### Phase 1 - Landing Page with 3D Hero ✅

#### Added
- **apps/landing**: Production-ready marketing site
  - Next.js 15 with App Router and RSC
  - Mandatory 3D hero using three.js
    - Interactive low-poly geometry
    - Mouse/touch parallax
    - Automatic pause when hidden
    - Graceful fallback for unsupported browsers
    - Respects prefers-reduced-motion
  - Multi-language support (EN, UA, RU, PL)
    - next-intl integration
    - Static rendering with setRequestLocale
    - Localized routes: `/[locale]/...`
  - Glass UI design system
    - backdrop-filter with fallback
    - CSS custom properties for theming
    - Dark/light mode support
  - Pages:
    - Home with 3D hero and feature showcase
    - Templates gallery
    - Pricing (Free vs Pro)
    - Documentation hub
    - Auth redirects (to main app when built)
  - Components:
    - Hero3D (three.js scene)
    - Header with mobile menu
    - Footer with links
  - Performance:
    - Static pre-rendering (SSG)
    - Optimized bundle sizes
    - Image optimization ready
  - Security:
    - Strict CSP headers
    - HTTPS-only in production

#### Configuration
- Next.js 15 config with next-intl plugin
- Tailwind CSS with design tokens
- TypeScript strict mode
- ESLint with Next.js rules

### Roadmap

#### Phase 2 - Dashboard & Project Management (TODO)
- [ ] Main web app (`apps/web`)
- [ ] Authentication system (Auth.js)
  - [ ] Email/password registration
  - [ ] Email verification
  - [ ] Login/logout
  - [ ] Password reset
- [ ] Dashboard
  - [ ] Projects list
  - [ ] Templates gallery
  - [ ] Exports history
  - [ ] Account settings
- [ ] API skeleton (`apps/api`)
  - [ ] NestJS setup
  - [ ] Prisma schema
  - [ ] Database migrations
  - [ ] Auth endpoints

#### Phase 3 - Visual Editor (TODO)
- [ ] Editor layout (Library/Canvas/Inspector)
- [ ] Section components
  - [ ] Hero
  - [ ] Hero 3D
  - [ ] About
  - [ ] Skills
  - [ ] Projects
  - [ ] Services
  - [ ] Pricing
  - [ ] Testimonials
  - [ ] Contact
  - [ ] Footer
- [ ] Theme customization
- [ ] Media library
- [ ] Auto-save
- [ ] Undo/redo

#### Phase 4 - Export & Rendering (TODO)
- [ ] `@pm/renderer` package
- [ ] `@pm/exporter` package
- [ ] BullMQ worker
- [ ] Static site generation
- [ ] ZIP bundler
- [ ] S3 upload
- [ ] Download flow

#### Phase 5 - Effects & Polish (TODO)
- [ ] GSAP parallax integration
- [ ] Section effects configurator
- [ ] Performance optimization
- [ ] Accessibility audit
- [ ] E2E tests (Playwright)

#### Phase 6 - Production (TODO)
- [ ] Billing (Stripe)
- [ ] Team collaboration
- [ ] Custom domains
- [ ] CDN integration
- [ ] Monitoring & analytics

## Version History

### [0.1.0] - 2024-01-01

**Initial Release**
- Monorepo foundations
- Landing page with 3D hero
- Multi-language support
- Documentation
