# Security

## Overview

Portfolio Maker implements multiple security layers to protect user data and prevent common web vulnerabilities.

## Authentication

### Password Security

**Hashing**: Argon2id (OWASP recommended)

```typescript
import * as argon2 from "argon2";

// Registration
const passwordHash = await argon2.hash(password, {
  type: argon2.argon2id,
  memoryCost: 65536, // 64 MB
  timeCost: 3,
  parallelism: 4,
});

// Login verification
const valid = await argon2.verify(passwordHash, password);
```

**Requirements**:
- Minimum 8 characters
- Maximum 100 characters
- No complexity requirements (allows passphrases)

### Email Verification

**Flow**:
1. User registers → account created with `emailVerifiedAt: null`
2. Verification token generated (crypto-random, 32 bytes)
3. Token hashed and stored with 24h expiry
4. Email sent with verification link
5. User clicks link → token validated → account activated

```typescript
const token = crypto.randomBytes(32).toString("hex");
const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

await prisma.verificationToken.create({
  data: {
    identifier: user.email,
    token: tokenHash,
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
  },
});
```

### Sessions

**JWT Sessions** (Auth.js)

```typescript
const session = {
  user: {
    id: user.id,
    email: user.email,
    role: user.role,
  },
  expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
};
```

**Cookie Configuration**:
- `httpOnly: true` (prevent XSS)
- `sameSite: 'lax'` (CSRF protection)
- `secure: true` (HTTPS only in production)
- `maxAge: 30 days` (unless "remember me")

## Authorization (RBAC)

### Roles

**Owner**: Full access to own projects
**Collaborator**: Read-only access to shared projects
**Admin**: Platform-wide access (support, moderation)

### Middleware

```typescript
export function authorize(...roles: Role[]) {
  return async (req, res, next) => {
    const session = await getSession(req);

    if (!session) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!roles.includes(session.user.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    next();
  };
}

// Usage
router.delete("/projects/:id", authorize("owner", "admin"), deleteProject);
```

### Resource Ownership

```typescript
async function checkProjectOwnership(userId: string, projectId: string) {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
  });

  if (!project) {
    throw new ForbiddenError("You do not own this project");
  }

  return project;
}
```

## Input Validation

### Schema Validation (Zod)

```typescript
import { z } from "zod";

const CreateProjectSchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  locale: z.enum(["en", "uk", "ru", "pl"]),
});

// NestJS DTO
export class CreateProjectDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name: string;

  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  slug: string;
}
```

### Sanitization

**HTML Input**: Strip dangerous tags

```typescript
import sanitizeHtml from "sanitize-html";

const clean = sanitizeHtml(userInput, {
  allowedTags: ["b", "i", "em", "strong", "a", "p", "br"],
  allowedAttributes: {
    a: ["href", "title"],
  },
});
```

**SQL Injection**: Prevented by Prisma (parameterized queries)

```typescript
// Safe
await prisma.user.findUnique({ where: { email } });

// NEVER do this:
// await prisma.$queryRaw`SELECT * FROM users WHERE email = '${email}'`
```

## File Uploads

### Validation

```typescript
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

function validateUpload(file: File) {
  if (!ALLOWED_TYPES.includes(file.mimetype)) {
    throw new Error("Invalid file type");
  }

  if (file.size > MAX_SIZE) {
    throw new Error("File too large");
  }

  // Check magic bytes (not just extension)
  const buffer = await file.buffer();
  const type = await fileTypeFromBuffer(buffer);

  if (!type || !ALLOWED_TYPES.includes(type.mime)) {
    throw new Error("File type mismatch");
  }
}
```

### SVG Sanitization

```typescript
import { sanitize } from "@braintree/sanitize-url";

function sanitizeSVG(svg: string) {
  // Remove scripts, external resources
  const cleaned = svg
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/on\w+="[^"]*"/gi, "")
    .replace(/javascript:/gi, "");

  return cleaned;
}
```

### S3 Upload (Signed URLs)

```typescript
// Client requests signed URL
POST / api / assets / sign;
{
  filename: "avatar.jpg";
  contentType: "image/jpeg";
  size: 204800;
}

// Server generates signed URL
const signedUrl = await s3.getSignedUrlPromise("putObject", {
  Bucket: process.env.S3_BUCKET,
  Key: `uploads/${userId}/${uuid()}.jpg`,
  ContentType: "image/jpeg",
  Expires: 300, // 5 minutes
});

// Client uploads directly to S3
await fetch(signedUrl, {
  method: "PUT",
  body: file,
  headers: { "Content-Type": "image/jpeg" },
});

// Client confirms upload
POST / api / assets / confirm;
{
  key: "uploads/...";
}
```

## CSRF Protection

### Synchronizer Token Pattern

```typescript
import { doubleCsrf } from "csrf-csrf";

const { generateToken, doubleCsrfProtection } = doubleCsrf({
  getSecret: () => process.env.CSRF_SECRET,
  cookieName: "__Host-csrf",
  cookieOptions: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  },
});

// Apply to state-changing routes
app.use("/api/projects", doubleCsrfProtection, projectRoutes);
```

### SameSite Cookies

All session cookies use `sameSite: 'lax'` to prevent CSRF by default.

## Content Security Policy (CSP)

```typescript
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "img-src 'self' data: blob:",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline'", // three.js needs eval
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self' data:",
      "frame-ancestors 'self'",
      "connect-src 'self' https://api.portfolio-maker.com",
    ].join("; ")
  );
  next();
});
```

## Rate Limiting

### Authentication Endpoints

```typescript
import rateLimit from "express-rate-limit";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: "Too many login attempts, please try again later",
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);
```

### Export Endpoint

```typescript
const exportLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // 5 exports per hour
  keyGenerator: req => req.user.id,
});

app.use("/api/export", exportLimiter);
```

### Global Limiter

```typescript
const globalLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 100, // 100 requests per minute
  keyGenerator: req => req.ip,
});

app.use("/api", globalLimiter);
```

## Audit Logging

### Events to Log

- Authentication (login, logout, register, password change)
- Project operations (create, update, delete, export)
- User management (role changes, deletions)
- Failed authentication attempts
- API errors (500s)

### Log Structure

```typescript
await prisma.auditLog.create({
  data: {
    actorId: session.user.id,
    action: "project.delete",
    entity: "project",
    entityId: project.id,
    meta: {
      ip: req.ip,
      userAgent: req.get("User-Agent"),
      projectName: project.name,
    },
  },
});
```

### Retention

- Keep logs for 90 days
- Archive critical logs (auth, deletions) for 1 year
- Comply with GDPR data export/delete requests

## Data Privacy (GDPR)

### User Rights

**Right to Access**: Export all user data

```typescript
GET / api / user / export - data;

Response: {
  user: {...},
  projects: [...],
  assets: [...],
  exports: [...],
  auditLogs: [...]
}
```

**Right to Erasure**: Delete all user data

```typescript
DELETE / api / user / account;

// Cascade delete:
// - Projects
// - Assets (from S3)
// - Sessions
// - Audit logs (anonymize)
```

### Data Minimization

- Only collect necessary data
- No tracking without consent
- Optional analytics (cookieless)

## Secrets Management

### Environment Variables

```bash
# .env (never commit)
DATABASE_URL=postgresql://...
JWT_SECRET=<crypto-random-64-bytes>
CSRF_SECRET=<crypto-random-32-bytes>
S3_ACCESS_KEY=...
S3_SECRET_KEY=...
SMTP_PASSWORD=...
```

### Rotation

- Rotate secrets every 90 days
- Invalidate old sessions on rotation
- Use secrets vault in production (1Password, Vault, AWS Secrets Manager)

## Infrastructure Security

### Database

- Private subnet (no public access)
- SSL/TLS connections
- Regular backups (encrypted at rest)
- Least-privilege user accounts

### Redis

- Password authentication
- Private network only
- Persistent logs disabled (sensitive data)

### S3

- Private buckets (no public list)
- Signed URLs for uploads/downloads
- Lifecycle policies (auto-delete old exports)
- Server-side encryption (AES-256)

## Security Headers

```typescript
app.use(helmet());

// Equivalent to:
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  next();
});
```

## Monitoring & Alerts

### Security Metrics

- Failed login attempts (>10/hour)
- Unusual API usage (>1000 req/min from one IP)
- Export failures (>50% failure rate)
- Database errors (>100/hour)

### Alerts

- Slack/email on suspicious activity
- Log aggregation (ELK, Datadog)
- Regular security scans (Dependabot, Snyk)

## Incident Response

### Breach Protocol

1. **Detect**: Monitoring alerts trigger
2. **Contain**: Isolate affected systems
3. **Investigate**: Analyze logs, determine scope
4. **Remediate**: Patch vulnerabilities, rotate secrets
5. **Notify**: Inform affected users (GDPR requirement)
6. **Review**: Post-mortem, update procedures

### Contact

- Security issues: security@portfolio-maker.com
- Responsible disclosure policy
- Bug bounty program (future)
