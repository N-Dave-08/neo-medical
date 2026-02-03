# Next.js + Supabase Startup Architecture Rules

## 🏗️ Core Architecture
- Use Next.js App Router (app/ directory) for all routing
- TypeScript + Zod validation for type safety
- Supabase for auth, database, storage, real-time features
- Zustand for client-side state management
- TanStack Query for server state management and data fetching
- Framer Motion for animations and transitions
- Feature-based organization over layer-based
- Keep folder structure flat, avoid deep nesting

## 📂 Folder Structure Standards

### Current Structure:
```
/src
├── app/                    # Next.js App Router pages
│   ├── (web)/             # Public web pages route group
│   │   ├── _components/   # Page-specific components (private folder)
│   │   │   └── sections/  # Landing page sections
│   │   │       ├── benefits.tsx
│   │   │       ├── features.tsx
│   │   │       ├── final-cta.tsx
│   │   │       ├── footer.tsx
│   │   │       ├── header.tsx
│   │   │       ├── hero.tsx
│   │   │       ├── how-it-works.tsx
│   │   │       ├── pricing.tsx
│   │   │       ├── testimonials.tsx
│   │   │       └── trust-section.tsx
│   │   └── page.tsx       # Public home page
│   ├── (auth)/            # Authentication pages route group
│   │   ├── login/         # Login page with components
│   │   │   ├── _components/
│   │   │   │   └── login-form.tsx
│   │   │   └── page.tsx
│   │   ├── signup/        # Signup page with components
│   │   │   ├── _components/
│   │   │   │   └── signup-form.tsx
│   │   │   └── page.tsx
│   │   ├── auth-error/    # Auth error page
│   │   ├── confirm-email/ # Email confirmation page
│   │   └── layout.tsx     # Auth layout
│   ├── (protected)/       # Protected areas route group
│   │   ├── discover/      # Content discovery feature
│   │   ├── search/        # Search functionality
│   │   ├── watchlist/     # Watchlist feature
│   │   └── layout.tsx     # Protected layout
│   ├── api/               # API routes
│   │   ├── (movies&shows)/ # Movies & TV shows route group
│   │   ├── (anime)/       # Anime route group
│   │   ├── auth/          # Auth API endpoints
│   │   ├── watchlist/     # Watchlist API
│   │   ├── search/        # Search API
│   │   ├── social/        # Social API
│   │   ├── profile/       # Profile API
│   │   └── reminders/     # Reminders API
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   └── favicon.ico        # App favicon
├── components/            # Shared UI components
│   └── ui/               # shadcn/ui components
│       ├── alert.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── dropdown-menu.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── progress.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── sonner.tsx
│       ├── spinner.tsx
│       ├── tabs.tsx
│       └── textarea.tsx
├── hooks/                 # Custom React hooks
│   └── use-auth.ts       # Authentication hook
├── lib/                  # Utilities, helpers, wrappers
│   ├── schemas/          # Zod validation schemas
│   │   └── auth.ts       # Authentication schemas
│   ├── supabase/        # Supabase client setup
│   │   ├── client.ts    # Browser/client side
│   │   └── server.ts    # Server components/API
│   ├── api/             # API service functions for TanStack Query
│   └── utils.ts         # Utility functions
├── stores/              # Zustand stores for state management
│   └── auth-store.ts    # Authentication store
└── middleware.ts        # Next.js middleware
```

### Recommended Expansion (as you grow):
```
/src
├── app/                    # Next.js App Router pages
│   ├── (web)/             # Public web pages
│   ├── (protected)/       # Protected dashboard/auth areas
│   ├── api/               # Route handlers/edge functions
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   └── favicon.ico        # App favicon
├── components/            # Shared UI components
│   ├── ui/               # shadcn/ui components (Button, Card, etc)
│   └── layout/           # Header, Sidebar, Footer components
├── features/             # Feature-based modules
│   └── [feature]/
│       ├── components/
│       ├── hooks/
│       ├── stores/      # Feature-specific Zustand stores
│       ├── types.ts
│       └── page.tsx
├── lib/                  # Utilities, helpers, wrappers
│   ├── supabase/        # Supabase client setup
│   │   ├── client.ts    # Browser/client side
│   │   └── server.ts    # Server components/API
│   ├── schemas/         # Zod schemas
│   ├── api/             # Client API calls
│   └── utils.ts         # Utility functions
├── hooks/               # Global custom React hooks
├── stores/              # Zustand stores for state management
├── context/             # Context providers (use sparingly, prefer Zustand)
├── config/              # Environment config, feature flags
└── tests/               # E2E, integration, unit tests
```

## 🎯 File Organization Rules

### Components:
- **Global shared components** go in `/components/` (used across multiple pages/features)
- **Page-specific components** go in `[page]/_components/` (e.g., `discover/_components/movie-cards.tsx`)
- **Feature-specific components** go in `/features/[feature]/components/` (when using feature-based structure)
- **NEVER** put page-specific components in global `/components/` directory
- Co-locate component + styles + tests when feature-specific
- Use descriptive, PascalCase names

### Pages & Routing:
- Follow Next.js App Router conventions
- Use `page.tsx` for routes, `layout.tsx` for layouts
- Use private folders (prefix with `_`) for non-routing files
- **MANDATORY**: Page-specific components must go in `[page]/_components/` directory
- Group related routes in folders with shared layouts
- Example: `discover/_components/movie-cards.tsx` for components only used in discover page

### Data & API:
- Separate Supabase clients: `lib/supabase/client.ts` (browser) and `lib/supabase/server.ts` (server)
- Define Zod schemas in `lib/schemas/` for all DB tables
- Organize data access in `lib/api/` or `services/`
- **MANDATORY**: Use TanStack Query for all client-side data fetching
- Create API service functions that return promises for TanStack Query
- Never embed raw SQL in components or pages
- Use Server Components for initial data loading, TanStack Query for client-side updates

## 🔒 Supabase Best Practices

### Authentication:
- Use Supabase Auth for all authentication
- Implement row-level security (RLS)
- Enforce auth logic near route handlers
- Server components should fetch data directly, not via client requests

### Database:
- Use TypeScript types generated from Supabase
- Validate all data with Zod schemas
- Plan for multi-tenant logic if building SaaS
- Keep tenant/role logic modular
- **MANDATORY**: Reference database schema from `docs/supabase/schema.sql` when reviewing database structure

### Client Setup:
- Always separate browser and server Supabase clients
- Use environment variables for configuration
- Handle auth state properly in layouts

## 💻 Code Quality Standards

### TypeScript:
- Strict TypeScript configuration
- Use `z.infer` for type inference from Zod schemas
- Define types in feature-specific `types.ts` files
- Export types from centralized locations

### Validation:
- Use Zod for all data validation
- Validate API inputs and outputs
- Create reusable schema compositions
- Handle validation errors gracefully

### DRY Principle:
- **MANDATORY**: Always implement DRY (Don't Repeat Yourself) principle
- Extract repeated code into reusable functions, components, or utilities
- Create shared utilities in `/lib/utils.ts` for common operations
- Refactor duplicate logic into custom hooks when appropriate
- Use composition over duplication for similar components
- Identify patterns early and abstract them into reusable modules
- Review code regularly to eliminate duplication before it accumulates

### State Management:
- **MANDATORY**: Use Zustand for all client-side state management
- Create stores in `/stores/` directory with descriptive names
- Use TypeScript interfaces for store state typing
- Keep stores focused and feature-specific
- Prefer Zustand over React Context for complex state
- Use React Context only for simple, rarely-changing data

### Data Fetching & Server State:
- **MANDATORY**: Use TanStack Query for all server state management and data fetching
- Use TanStack Query for API calls, caching, background updates, and optimistic updates
- Create custom hooks for data fetching (e.g., `useMovies`, `useWatchlist`)
- Organize query keys consistently (e.g., `['movies', 'list']`, `['watchlist', userId]`)
- Use TanStack Query mutations for create, update, delete operations
- Leverage built-in caching, retry logic, and background refetching
- Never mix server state with client state in Zustand stores

### Testing:
- Plan for tests from project start
- Run E2E tests on built app, not dev mode
- Co-locate tests with features when appropriate
- Use global test setup in `/tests/`

## 🚀 Development Workflow

### Environment Setup:
- Use `.env.local` for development
- Use `.env.production` for production
- Never commit secrets to version control
- Document required environment variables
- **MANDATORY**: Never use fallback values for environment variables (e.g., `process.env.NEXT_PUBLIC_URL || "facebook.com"`)
- Throw explicit errors when required environment variables are missing
- Use proper environment variable validation at application startup

### Code Standards:
- **MANDATORY**: Use Biome for linting and formatting (not ESLint + Prettier)
- **MANDATORY**: All code must pass `biome check --write` before committing
- **MANDATORY**: Follow Biome's formatting rules strictly to avoid commit failures
- Set up pre-commit hooks for linting/formatting
- Type-check before commits
- Follow consistent naming conventions

### File Naming:
- **MANDATORY**: Use kebab-case for ALL folders (e.g., `user-profile/`, `auth-callbacks/`, `api-routes/`)
- Use PascalCase for components
- Use camelCase for utilities and hooks
- Use descriptive, meaningful names

## 📋 Team Collaboration

### Documentation:
- Maintain README.md with folder conventions
- Document API endpoints and data schemas
- Keep component documentation up-to-date
- Document environment setup steps

### Consistency:
- Decide on src/ root usage early
- Establish import path conventions
- Use absolute imports with path mapping
- Maintain consistent code organization

## 🎨 UI/UX Standards

### Components:
- **MANDATORY**: Use shadcn/ui for ALL UI components (buttons, cards, forms, etc.)
- **MANDATORY**: Use Lucide React for ALL icons (never use other icon libraries)
- Build reusable UI primitives in `/components/ui/` using shadcn/ui
- Never create custom UI primitives when shadcn/ui equivalent exists
- Use consistent design tokens from shadcn/ui theme
- Implement responsive design patterns
- Follow accessibility best practices (shadcn/ui components are accessible by default)

### Styling:
- Use Tailwind CSS for styling (required by shadcn/ui)
- Use shadcn/ui theme configuration for design tokens
- Keep global styles minimal
- Co-locate component-specific styles
- Follow shadcn/ui theming conventions for customization

### Icons:
- **MANDATORY**: Use Lucide React for all icons (`lucide-react` package)
- Import icons individually for better tree-shaking: `import { IconName } from "lucide-react"`
- Use consistent icon sizing with Tailwind classes (e.g., `size-4`, `size-5`, `size-6`)
- Never use other icon libraries (Heroicons, Feather, etc.) when Lucide equivalent exists
- For custom icons not available in Lucide, create SVG components in `/components/icons/`
- **MANDATORY**: All SVGs must have proper accessibility attributes (title, aria-label, or role="img")

### Animations:
- **MANDATORY**: Use Framer Motion for all animations and transitions
- Use `motion` components for animated elements (e.g., `motion.div`, `motion.button`)
- Implement consistent animation variants for reusability
- Use `AnimatePresence` for enter/exit animations
- Prefer spring animations for natural feel: `transition={{ type: "spring" }}`
- Keep animations subtle and purposeful - enhance UX, don't distract
- Use `initial`, `animate`, and `exit` props for state-based animations
- Implement loading states and skeleton animations with Framer Motion
- Never use CSS animations when Framer Motion equivalent exists

## 🔧 Performance & Scalability

### Next.js Optimization:
- Use Server Components by default
- Implement proper caching strategies
- Optimize images and assets
- **MANDATORY**: Always implement code splitting for optimal performance
- Use dynamic imports (`next/dynamic`) for large components, heavy libraries, and route-based splitting
- Lazy load components that are not immediately visible (below the fold, modals, tabs)
- Split vendor bundles from application code
- Use route-based code splitting automatically via Next.js App Router
- Lazy load Framer Motion components when possible to reduce initial bundle size
- Implement component-level code splitting for heavy features (charts, editors, complex forms)
- Monitor bundle sizes and split when individual chunks exceed 200KB

### Database:
- Implement proper indexing
- Use Supabase real-time features efficiently
- Plan for data pagination
- Monitor query performance

## 🚨 Security Guidelines

### Authentication:
- Implement proper session management
- Use secure cookie settings
- Validate user permissions on server
- Handle auth errors gracefully

### Data Protection:
- Sanitize all user inputs
- Use parameterized queries
- Implement rate limiting
- Follow OWASP security guidelines

## 📦 Dependencies Management

### Package Management:
- Use pnpm for package management
- Keep dependencies up-to-date
- Audit packages regularly
- Document critical dependencies

### Bundle Size:
- Monitor bundle size regularly
- Use dynamic imports for large dependencies
- Implement tree shaking
- Optimize third-party libraries

---

## Quick Reference Commands:
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm lint` - Run Biome checks (`biome check`)
- `pnpm format` - Format code with Biome (`biome format --write`)
- `biome check --write` - Fix linting and formatting issues
- `pnpm test` - Run tests

## 🚨 Pre-Commit Requirements:
- **MANDATORY**: Run `biome check --write` before every commit
- **MANDATORY**: Fix all Biome errors before committing
- **MANDATORY**: Ensure code passes Biome formatting standards
- Husky pre-commit hooks will automatically run Biome checks

Remember: Consistency is key. Follow these rules religiously to maintain a scalable, maintainable codebase that your team can work with efficiently.