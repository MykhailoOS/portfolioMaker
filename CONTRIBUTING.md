# Contributing to Portfolio Maker

Thank you for your interest in contributing to Portfolio Maker!

## Development Setup

### Prerequisites

- Node.js ≥ 20.x
- pnpm ≥ 8.x
- Docker & Docker Compose
- Git

### First-Time Setup

```bash
# Clone the repository
git clone <repo-url>
cd portfolio-maker

# Install dependencies
pnpm install

# Start infrastructure
docker-compose up -d

# Build shared packages
pnpm --filter @pm/shared-schemas build
pnpm --filter @pm/ui build

# Start development servers
pnpm dev
```

### Development Workflow

1. **Create a branch**: `git checkout -b feat/your-feature`
2. **Make changes**: Follow the code style guidelines below
3. **Test**: Ensure builds pass: `pnpm build`
4. **Commit**: Write clear commit messages
5. **Push**: `git push origin feat/your-feature`
6. **PR**: Create a pull request with description

## Code Style

### TypeScript

- Use **strict mode** (already configured)
- Prefer **functional components** over classes
- Use **async/await** over promises chains
- Avoid **any** types where possible

### React

```typescript
// Good: Functional component with proper types
interface Props {
  title: string;
  onClick: () => void;
}

export function MyComponent({ title, onClick }: Props) {
  return <button onClick={onClick}>{title}</button>;
}

// Bad: Missing types, inline styles
export function MyComponent({ title, onClick }) {
  return <button style={{ color: "red" }} onClick={onClick}>{title}</button>;
}
```

### Naming Conventions

- **Components**: PascalCase (`Button.tsx`, `Hero3D.tsx`)
- **Files**: kebab-case for non-components (`use-auth.ts`, `api-client.ts`)
- **Functions**: camelCase (`getUserById`, `formatDate`)
- **Constants**: UPPER_SNAKE_CASE (`API_URL`, `MAX_UPLOAD_SIZE`)
- **Types/Interfaces**: PascalCase (`User`, `ProjectSchema`)

### Imports

Order imports by:

1. External packages
2. Internal packages (`@pm/...`)
3. Relative imports
4. Types (if separate)

```typescript
// Good
import { useState } from "react";
import { Button } from "@pm/ui";
import { useAuth } from "@/hooks/use-auth";
import type { User } from "@pm/shared-schemas";

// Bad (mixed order, no grouping)
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@pm/ui";
import { useState } from "react";
```

### Comments

- **Avoid obvious comments**: Code should be self-documenting
- **Use JSDoc** for public APIs
- **Comment complex logic** only when necessary

```typescript
// Bad: Obvious comment
// Get user by id
function getUserById(id: string) {...}

// Good: Explains WHY, not WHAT
// We check both active and archived projects because users can restore archived ones
function getAllUserProjects(userId: string) {...}

// Good: JSDoc for public API
/**
 * Exports a project to a static ZIP file
 * @param projectId - The project to export
 * @param locales - Locales to include (defaults to all enabled)
 * @returns Download URL for the ZIP file
 */
export async function exportProject(projectId: string, locales?: Locale[]) {...}
```

## Component Structure

### File Organization

```
ComponentName/
├── index.ts          # Public exports
├── ComponentName.tsx # Main component
├── ComponentName.test.tsx
├── ComponentName.stories.tsx (if Storybook)
└── styles.module.css (if needed)
```

For simple components, a single file is fine:

```
Button.tsx
```

### Component Template

```typescript
import { type ReactNode } from "react";
import { cn } from "@pm/ui/utils";

interface Props {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export function MyComponent({ children, variant = "primary", className }: Props) {
  return (
    <div className={cn("base-styles", variant === "secondary" && "variant-styles", className)}>
      {children}
    </div>
  );
}
```

## Git Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, missing semi-colons, etc
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvement
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```
feat(landing): add 3D hero component

Implement three.js scene with fallback for unsupported browsers.
Respects prefers-reduced-motion.

Closes #42
```

```
fix(ui): button focus state not visible

Add visible focus ring for keyboard navigation accessibility.
```

```
docs(readme): update installation instructions
```

## Testing

### Unit Tests (Vitest)

```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("renders with children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    screen.getByText("Click me").click();
    expect(onClick).toHaveBeenCalledOnce();
  });
});
```

### E2E Tests (Playwright - when added)

```typescript
import { test, expect } from "@playwright/test";

test("user can register and login", async ({ page }) => {
  await page.goto("/auth/register");
  await page.fill('input[name="email"]', "test@example.com");
  await page.fill('input[name="password"]', "password123");
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL("/auth/verify");
});
```

## Package Development

### Adding a New Package

1. Create directory: `packages/my-package`
2. Add `package.json`:

```json
{
  "name": "@pm/my-package",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "dependencies": {},
  "devDependencies": {
    "typescript": "^5.3.3"
  }
}
```

3. Add to workspace (already configured in `pnpm-workspace.yaml`)
4. Build: `pnpm --filter @pm/my-package build`

### Using a Local Package

```json
{
  "dependencies": {
    "@pm/my-package": "workspace:*"
  }
}
```

## Documentation

### Code Documentation

- Use JSDoc for public APIs
- Document complex algorithms
- Include examples for utilities

### Markdown Documentation

- Keep docs up-to-date with code changes
- Include code examples
- Add screenshots for UI features

## Pull Request Process

1. **Title**: Use conventional commit format
2. **Description**:
   - What: Describe the changes
   - Why: Explain the motivation
   - How: Outline the approach
   - Testing: How to test the changes
3. **Checklist**:
   - [ ] Tests pass
   - [ ] Lint passes
   - [ ] Documentation updated
   - [ ] No breaking changes (or documented)
4. **Review**: Address feedback promptly
5. **Merge**: Squash and merge (preferred)

## Questions?

- Open an issue for bugs or feature requests
- Join our Discord (link TBD)
- Email: dev@portfolio-maker.com

Thank you for contributing! 🎉
