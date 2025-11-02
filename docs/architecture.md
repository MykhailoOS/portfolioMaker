# Architecture

## Overview

Portfolio Maker is a monorepo-based SaaS platform built with Node.js, Next.js, and NestJS. The architecture follows modern best practices with clear separation of concerns.

## System Architecture

```
┌─────────────────┐
│  Landing (3001) │  Marketing site with 3D hero
└────────┬────────┘
         │
┌────────▼────────┐
│   Web (3000)    │  Main app: Dashboard + Editor
└────────┬────────┘
         │
┌────────▼────────┐
│   API (4000)    │  NestJS REST API
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼──────┐
│ Postgres│ │ Redis   │
└─────────┘ └─────────┘
    │         │
┌───▼─────────▼───┐
│   MinIO (S3)    │
└─────────────────┘
```

## Components

### Landing (`apps/landing`)
- Next.js 15 static site
- Mandatory 3D hero (three.js)
- Multi-language (EN, UA, RU, PL)
- Glass UI with parallax effects
- Redirects to main app for auth

### Web App (`apps/web`)
- Next.js 15 with App Router
- Authentication pages
- Dashboard (projects, templates, exports)
- Visual editor (Library/Canvas/Inspector)
- Mobile-first responsive design

### API (`apps/api`)
- NestJS REST API
- Prisma ORM with PostgreSQL
- BullMQ workers for background jobs
- S3-compatible storage integration
- Email service (verification, reset)

## Data Flow

### User Registration
1. User submits registration form
2. API validates and hashes password (Argon2id)
3. Verification token generated
4. Email sent with verification link
5. User clicks link → account activated

### Project Export
1. User clicks "Export" in dashboard
2. API creates export job, enqueues in Redis
3. Worker picks up job
4. Renders pages to static HTML (RSC)
5. Optimizes and hashes assets
6. Creates ZIP bundle
7. Uploads to S3
8. Returns download URL

### Visual Editor
1. User opens project in editor
2. Loads project data (pages, sections, theme)
3. User adds/edits sections via Inspector
4. Changes auto-saved (debounced)
5. Preview updates in real-time
6. History tracked for undo/redo

## Security Layers

1. **Authentication**: Email/password with verification, JWT sessions
2. **Authorization**: RBAC (owner, collaborator, admin)
3. **Input Validation**: Zod schemas at all boundaries
4. **CSRF Protection**: Token validation on mutations
5. **Rate Limiting**: Auth endpoints and exports
6. **CSP Headers**: Strict content security policy
7. **Audit Logs**: Track sensitive actions

## Performance Optimizations

- **RSC**: Server Components for static content
- **Islands**: Hydrate only interactive parts
- **Lazy Loading**: three.js and GSAP on-demand
- **Image Optimization**: Sharp for thumbnails, responsive sets
- **CDN**: Static assets served from edge
- **Caching**: Redis for session and frequently accessed data

## Deployment

- **Landing**: Vercel or similar edge platform
- **Web**: Vercel with serverless functions
- **API**: Docker container on cloud provider
- **Database**: Managed PostgreSQL (RDS, Supabase, etc.)
- **Redis**: Managed Redis (ElastiCache, Upstash, etc.)
- **Storage**: S3 or compatible object storage

## Monitoring

- Structured logging (pino/winston)
- Health check endpoints
- Error tracking (Sentry)
- Performance metrics (OpenTelemetry-ready)
- Database query logging
- Job queue monitoring
