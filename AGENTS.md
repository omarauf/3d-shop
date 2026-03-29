# AGENTS.md - 3D Print Shop Project

This document provides guidance for AI coding agents working in this repository.

## Project Overview

A TanStack Start application for a 3D printing shop management interface, built with React 19, TypeScript, Tailwind CSS v4, and shadcn/ui components.

## Build/Lint/Test Commands

```bash
pnpm dev              # Start dev server on port 3000
pnpm build            # Production build with Vite
pnpm preview          # Preview production build
pnpm lint             # Run Biome linter with auto-fix
pnpm format           # Run Biome formatter with auto-fix
pnpm check            # Run both lint and format with auto-fix
pnpm typecheck        # Run TypeScript compiler in no-emit mode
pnpm test             # Run all tests
pnpm vitest run <file>      # Run specific test file
```

**IMPORTANT**: Always run `pnpm check && pnpm typecheck` after making code changes.

## Code Style Guidelines

### Formatting (Biome)

- **Indentation**: 2 spaces
- **Line width**: 100 characters max
- **Quotes**: Double quotes for strings
- **Imports**: Auto-organized
- **Object keys**: Auto-sorted alphabetically
- **Tailwind classes**: Auto-sorted via Biome nursery rule

### TypeScript

- **Strict mode**: Enabled
- **Unused variables**: Error (noUnusedLocals, noUnusedParameters)
- **Module syntax**: verbatimModuleSyntax enabled - use `import type` for type-only imports
- **Target**: ES2022

### Path Aliases

```typescript
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
```

Path mappings: `@/*` → `./src/*`

### Import Order

1. External packages first
2. Internal imports using `@/` alias
3. Relative imports last
4. Type imports use `import type` syntax

```typescript
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";
```

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| React components | PascalCase | `Button`, `TierCard` |
| Component files | kebab-case | `shop-layout.tsx` |
| Route files | lowercase | `index.tsx`, `tools.tsx` |
| Utility functions | camelCase | `shopLayout`, `getRouter` |
| Type aliases | PascalCase | `ZoneInfo` |

### Tailwind CSS

- Use Tailwind utility classes directly in JSX
- Use `cn()` utility for conditional/merged classes
- Tailwind classes are auto-sorted by Biome

```typescript
<div className={cn("base-class", isActive && "active-class", className)}>
```

#### 🚫 Avoid template string classNames for conditionals

Do **NOT** use template literals for conditional classes:

```tsx
className={`flex ${activeZone === "A" ? "bg-blue-200" : "bg-blue-100"}`}
```

#### ✅ Always use `cn()` for dynamic classes

```tsx
className={cn("flex", activeZone === "A" ? "bg-blue-200" : "bg-blue-100")}
```


### shadcn/ui Components

- Components located in `src/components/ui/`
- Add new components: `npx shadcn@latest add <component>`
- Use `cva` (class-variance-authority) for variant styling

### Error Handling

- Use early returns for null/undefined checks
- TypeScript strict null checking is enabled

```typescript
export const zone_details = (zone: ZoneInfo | null) => {
  if (!zone) {
    return <div>Select a zone to view details.</div>;
  }
  return <div>{zone.title}</div>;
};
```

### File-Based Routing (TanStack Router)

Routes are defined in `src/routes/`:
- `__root.tsx` - Root layout component
- `index.tsx` - Home page (`/`)
- Route files export `Route` constant with `createFileRoute()`

```typescript
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/path")({
  component: PageComponent,
});

function PageComponent() {
  return <div>Page content</div>;
}
```

## Project Structure

```
src/
├── components/
│   ├── ui/           # shadcn/ui components
│   └── *.tsx         # Custom components
├── lib/
│   └── utils.ts      # Utility functions (cn, etc.)
├── routes/
│   ├── __root.tsx    # Root layout
│   ├── index.tsx     # Home page
│   └── *.tsx         # Route pages
├── router.tsx        # Router configuration
├── routeTree.gen.ts  # Auto-generated (do not edit)
└── styles.css        # Global styles + Tailwind
```

## Key Dependencies

- **React 19** - UI framework
- **TanStack Start** - Full-stack React framework with file-based routing
- **Tailwind CSS v4** - Utility-first CSS
- **shadcn/ui** - Component library (Radix Nova style)
- **Biome** - Linting and formatting
- **Vitest** - Testing framework
- **lucide-react** - Icon library

## Notes

- The `routeTree.gen.ts` file is auto-generated - do not edit manually
- Run `pnpm check` before committing to auto-fix linting issues
- Use `data-*` attributes for component identification (e.g., `data-slot="button"`)
