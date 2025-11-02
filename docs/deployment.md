# Deployment Guide

## Overview

Portfolio Maker consists of multiple apps that can be deployed independently:

- **Landing**: Static marketing site (Vercel, Netlify, etc.)
- **Web**: Main application (Vercel, Netlify, etc.)
- **API**: Backend server (Docker container on cloud provider)

---

## Landing Page Deployment

### Vercel (Recommended)

1. **Connect Repository**

```bash
vercel login
cd apps/landing
vercel
```

2. **Configure Build**

Vercel automatically detects Next.js. Override if needed:

```json
{
  "buildCommand": "cd ../.. && pnpm install && pnpm --filter @pm/landing build",
  "outputDirectory": "apps/landing/.next",
  "installCommand": "pnpm install",
  "framework": "nextjs"
}
```

3. **Environment Variables**

In Vercel dashboard, add:

```bash
NEXT_PUBLIC_APP_URL=https://app.portfolio-maker.com
```

4. **Deploy**

```bash
vercel --prod
```

**Custom Domain**: Configure in Vercel dashboard

---

### Netlify

1. **Install CLI**

```bash
npm install -g netlify-cli
netlify login
```

2. **Configure `netlify.toml`**

```toml
[build]
  base = "apps/landing"
  command = "cd ../.. && pnpm install && pnpm --filter @pm/landing build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

3. **Deploy**

```bash
cd apps/landing
netlify deploy --prod
```

---

### Static Export (Alternative)

If you need pure static hosting (S3, CloudFlare Pages):

**Update `apps/landing/next.config.mjs`**:

```javascript
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true, // Required for static export
  },
  // ... rest of config
};
```

**Build & Deploy**:

```bash
pnpm --filter @pm/landing build
# Output in apps/landing/out/

# Example: AWS S3
aws s3 sync apps/landing/out/ s3://your-bucket --acl public-read
```

---

## Web App Deployment

*Same process as Landing, but with additional environment variables.*

### Environment Variables

```bash
# Auth
NEXTAUTH_URL=https://app.portfolio-maker.com
NEXTAUTH_SECRET=<generate-with-openssl-rand-base64-32>

# Database
DATABASE_URL=postgresql://user:pass@host:5432/portfolio_maker

# API
NEXT_PUBLIC_API_URL=https://api.portfolio-maker.com

# S3
S3_BUCKET=portfolio-maker-uploads
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=...
S3_SECRET_ACCESS_KEY=...

# Email (SendGrid, Resend, etc.)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=...
SMTP_FROM=noreply@portfolio-maker.com
```

### Vercel Deployment

```bash
cd apps/web
vercel env pull .env.local
vercel --prod
```

---

## API Deployment

### Docker Container

**Build Image**:

```bash
cd apps/api
docker build -t portfolio-maker-api .
```

**Run Container**:

```bash
docker run -d \
  --name pm-api \
  -p 4000:4000 \
  -e DATABASE_URL=... \
  -e REDIS_URL=... \
  -e S3_BUCKET=... \
  portfolio-maker-api
```

### Cloud Providers

#### AWS ECS / Fargate

1. Push image to ECR
2. Create task definition
3. Create ECS service
4. Configure ALB
5. Set environment variables

#### Google Cloud Run

```bash
gcloud run deploy portfolio-maker-api \
  --image gcr.io/PROJECT_ID/portfolio-maker-api \
  --platform managed \
  --region us-central1 \
  --set-env-vars DATABASE_URL=...,REDIS_URL=...
```

#### DigitalOcean App Platform

1. Connect repository
2. Select `apps/api`
3. Configure as Dockerfile
4. Add environment variables
5. Deploy

#### Fly.io

```bash
fly launch
fly secrets set DATABASE_URL=...
fly deploy
```

---

## Database

### Managed PostgreSQL

**Recommended Providers**:
- **Supabase** (includes auth, storage)
- **Neon** (serverless PostgreSQL)
- **Railway**
- **AWS RDS**
- **DigitalOcean Managed Databases**

**Setup**:

1. Create database
2. Get connection string
3. Add to environment: `DATABASE_URL=postgresql://...`
4. Run migrations:

```bash
pnpm --filter @pm/api prisma migrate deploy
```

**Backup Strategy**:
- Automated daily backups (provider feature)
- Point-in-time recovery enabled
- Retention: 30 days minimum

---

## Redis

### Managed Redis

**Recommended Providers**:
- **Upstash** (serverless, global)
- **Redis Labs**
- **AWS ElastiCache**
- **DigitalOcean Managed Redis**

**Setup**:

1. Create instance
2. Get connection URL
3. Add to environment: `REDIS_URL=redis://...`

**Configuration**:
- Persistence: RDB + AOF
- Max memory: 256 MB (free tier) / 1 GB+ (production)
- Eviction policy: `allkeys-lru`

---

## Object Storage (S3)

### AWS S3

**Setup**:

```bash
aws s3api create-bucket \
  --bucket portfolio-maker-uploads \
  --region us-east-1

aws s3api put-bucket-cors \
  --bucket portfolio-maker-uploads \
  --cors-configuration file://cors.json
```

**cors.json**:

```json
{
  "CORSRules": [
    {
      "AllowedOrigins": ["https://app.portfolio-maker.com"],
      "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
      "AllowedHeaders": ["*"],
      "MaxAgeSeconds": 3000
    }
  ]
}
```

**IAM Policy**:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::portfolio-maker-uploads",
        "arn:aws:s3:::portfolio-maker-uploads/*"
      ]
    }
  ]
}
```

### CloudFlare R2 (Alternative)

Similar to S3 but with zero egress fees:

```bash
CLOUDFLARE_R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
CLOUDFLARE_R2_ACCESS_KEY_ID=...
CLOUDFLARE_R2_SECRET_ACCESS_KEY=...
```

---

## CDN

### CloudFlare

1. Add domain
2. Configure DNS
3. Enable caching rules:
   - Cache static assets: `assets/*`
   - Cache exported sites: `exports/*`
4. Set cache TTL: 1 year for hashed assets

### CloudFront (AWS)

1. Create distribution
2. Origin: S3 bucket
3. Behaviors:
   - `assets/*`: Cache for 1 year
   - `*.html`: Cache for 1 hour
4. Custom domain & SSL

---

## Email

### SendGrid

```bash
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=<sendgrid-api-key>
```

### Resend (Recommended)

```bash
RESEND_API_KEY=re_...
# No SMTP needed, use REST API
```

**Email Templates**:
- Verification email
- Password reset
- Export ready notification

---

## Monitoring

### Sentry (Error Tracking)

```bash
SENTRY_DSN=https://...@sentry.io/...
SENTRY_ORG=portfolio-maker
SENTRY_PROJECT=api
```

### Uptime Monitoring

- **Pingdom**
- **UptimeRobot**
- **Better Uptime**

**Endpoints to Monitor**:
- Landing: `https://portfolio-maker.com`
- Web App: `https://app.portfolio-maker.com`
- API Health: `https://api.portfolio-maker.com/health`

---

## CI/CD

### GitHub Actions

**`.github/workflows/deploy.yml`**:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-landing:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install
      - run: pnpm --filter @pm/landing build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: apps/landing

  deploy-api:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: docker build -t portfolio-maker-api apps/api
      - run: docker push ...
      # Deploy to your cloud provider
```

---

## Security Checklist

Before deploying to production:

- [ ] All secrets in environment variables (not hardcoded)
- [ ] HTTPS enforced
- [ ] CSP headers configured
- [ ] CORS restricted to app domains
- [ ] Rate limiting enabled
- [ ] Database backups automated
- [ ] Monitoring & alerts set up
- [ ] Error tracking configured
- [ ] Audit logging enabled
- [ ] Secrets rotation plan in place

---

## Scaling

### Horizontal Scaling

**API**: Multiple instances behind load balancer

```bash
# Example: 3 API instances
docker-compose up --scale api=3
```

**Workers**: Separate BullMQ consumers

```bash
# Dedicated worker instances
docker run portfolio-maker-worker
```

### Vertical Scaling

**Database**: Upgrade to larger instance
**Redis**: Increase memory
**Storage**: No limit (S3 scales automatically)

### Caching Strategy

- **Redis**: Session data, rate limit counters
- **CDN**: Static assets, exported sites
- **In-Memory**: User preferences, feature flags

---

## Disaster Recovery

### Backup

**Database**: Daily automated backups (30-day retention)
**S3**: Versioning enabled
**Code**: Git + GitHub

### Recovery Plan

1. **Database Failure**:
   - Restore from latest backup
   - Point-in-time recovery if available
   - ETA: < 1 hour

2. **S3 Failure**:
   - Switch to backup region
   - Update environment variables
   - ETA: < 30 minutes

3. **Complete Outage**:
   - Deploy to different region
   - Update DNS
   - ETA: < 2 hours

---

## Cost Estimation

### Free Tier (Development)

- **Vercel**: Free (hobby plan)
- **Supabase**: Free (2 projects, 500 MB)
- **Upstash**: Free (10k req/day)
- **CloudFlare**: Free (CDN)

**Total**: $0/month

### Production (Small)

- **Vercel**: $20/month (Pro)
- **Database**: $25/month (Neon)
- **Redis**: $10/month (Upstash)
- **S3**: ~$5/month (100 GB)
- **SendGrid**: $15/month (Essentials)

**Total**: ~$75/month

### Production (Medium)

- **Vercel**: $20/month
- **Database**: $50/month
- **Redis**: $30/month
- **S3**: ~$20/month (500 GB)
- **CloudFront**: ~$30/month
- **SendGrid**: $15/month
- **Monitoring**: $50/month (Sentry, DataDog)

**Total**: ~$215/month

---

## Support

For deployment issues:
- **GitHub Issues**: Bug reports
- **Email**: deploy@portfolio-maker.com
- **Discord**: Join our community (link TBD)
