# Exporter

## Overview

The Portfolio Maker exporter generates static HTML/CSS/JS sites from user projects, packaged as downloadable ZIP files.

## Architecture

```
User clicks Export
       ↓
API creates ExportJob
       ↓
Job queued in BullMQ (Redis)
       ↓
Worker picks up job
       ↓
┌──────────────────────┐
│ Export Worker Steps   │
├──────────────────────┤
│ 1. Load project data  │
│ 2. Render pages (RSC) │
│ 3. Extract CSS        │
│ 4. Process assets     │
│ 5. Create bundle      │
│ 6. Upload to S3       │
│ 7. Update job status  │
└──────────────────────┘
       ↓
Download URL available
```

## Worker Process

### 1. Load Project Data

```typescript
const project = await prisma.project.findUnique({
  where: { id: jobId },
  include: {
    pages: {
      include: {
        sections: true,
      },
    },
    theme: true,
    assets: true,
  },
});
```

### 2. Render Pages (RSC)

For each enabled locale:

```typescript
for (const locale of project.enabledLocales) {
  for (const page of project.pages) {
    const html = await renderPageToStaticHTML({
      page,
      sections: page.sections,
      theme: project.theme,
      locale,
    });

    await writeFile(`dist/${locale}/${page.path}.html`, html);
  }
}
```

### 3. Extract & Inline Critical CSS

```typescript
const css = await extractCriticalCSS(html);
const inlinedHTML = injectInlineCSS(html, css);
```

### 4. Process Assets

- Copy images to `dist/assets/img/`
- Optimize (Sharp): resize, AVIF/WebP
- Hash filenames for cache-busting
- Update references in HTML/CSS

```typescript
for (const asset of project.assets) {
  const processed = await processImage(asset);
  const hashed = await hashFile(processed);
  await copyFile(processed, `dist/assets/img/${hashed}`);
  replacements.set(asset.key, `/assets/img/${hashed}`);
}
```

### 5. Create ZIP Bundle

```typescript
const archive = archiver("zip", { zlib: { level: 9 } });
archive.directory("dist/", false);
await archive.finalize();
```

### 6. Upload to S3

```typescript
await s3.putObject({
  Bucket: process.env.S3_BUCKET,
  Key: `exports/${projectId}/${jobId}.zip`,
  Body: zipBuffer,
  ContentType: "application/zip",
});

const url = s3.getSignedUrl("getObject", {
  Bucket: process.env.S3_BUCKET,
  Key: `exports/${projectId}/${jobId}.zip`,
  Expires: 604800, // 7 days
});
```

### 7. Update Job Status

```typescript
await prisma.exportJob.update({
  where: { id: jobId },
  data: {
    status: "success",
    bundleKey: `exports/${projectId}/${jobId}.zip`,
    downloadUrl: url,
    size: zipBuffer.length,
    finishedAt: new Date(),
  },
});
```

## ZIP Structure

```
portfolio-export.zip
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── img/
│       ├── hero-bg-abc123.avif
│       └── avatar-def456.webp
├── en/
│   └── index.html
├── uk/
│   └── index.html
├── ru/
│   └── index.html
├── pl/
│   └── index.html
└── README.txt
```

## README.txt Contents

```
# Portfolio Maker Export

This is a static site exported from Portfolio Maker.

## Hosting

Upload all files to any static hosting provider:

- Netlify: Drag and drop this folder
- Vercel: `vercel --prod`
- GitHub Pages: Push to `gh-pages` branch
- AWS S3: `aws s3 sync . s3://your-bucket --acl public-read`
- Nginx/Apache: Copy to document root

## Locales

This export includes the following languages:
- EN (English): /en/
- UK (Ukrainian): /uk/
- RU (Russian): /ru/
- PL (Polish): /pl/

Configure your server to redirect:
- / → /en/ (or your preferred default)
- Or serve index.html from locale folders

Enjoy your portfolio!
```

## Performance Optimizations

### Asset Processing
- Generate responsive image sets (srcset)
- Convert to modern formats (AVIF, WebP) with fallbacks
- Minify CSS & JS
- Remove unused CSS (PurgeCSS)

### HTML Optimization
- Inline critical CSS
- Defer non-critical JS
- Preload key resources
- Add resource hints (dns-prefetch, preconnect)

### Caching Headers
```html
<!-- Embed in HTML meta tags -->
<meta http-equiv="Cache-Control" content="public, max-age=31536000" />
```

## Error Handling

### Job Failure

```typescript
try {
  await exportProcess(job.data);
} catch (error) {
  await prisma.exportJob.update({
    where: { id: job.data.jobId },
    data: {
      status: "failed",
      error: error.message,
      finishedAt: new Date(),
    },
  });

  // Notify user via email or dashboard notification
  await notifyExportFailed(job.data.userId, error);
}
```

### Retry Strategy

BullMQ automatically retries failed jobs:

```typescript
const exportQueue = new Queue("export", {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 5000,
    },
  },
});
```

## Monitoring

### Job Metrics
- Total exports
- Success rate
- Average processing time
- Failed job reasons

### Alerts
- Queue length > 100
- Processing time > 5 minutes
- Failure rate > 10%

## API Endpoints

### Create Export

```
POST /api/export/:projectId
Authorization: Bearer <token>

Response:
{
  "jobId": "uuid",
  "status": "queued",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### Check Status

```
GET /api/export/jobs/:jobId
Authorization: Bearer <token>

Response:
{
  "id": "uuid",
  "projectId": "uuid",
  "status": "success",
  "downloadUrl": "https://...",
  "size": 1048576,
  "createdAt": "2024-01-01T00:00:00Z",
  "finishedAt": "2024-01-01T00:01:23Z"
}
```

## Quotas

### Free Tier
- 5 exports per month
- Max 10 MB per export
- Downloads expire after 7 days

### Pro Tier
- Unlimited exports
- Max 100 MB per export
- Downloads expire after 30 days
- Priority queue processing
