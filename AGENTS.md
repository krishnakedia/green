# Agents

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server at http://localhost:3000 |
| `npm run build --webpack` | Production build |
| `npm run lint` | Run ESLint |

## One-time Setup

- **Icons**: `node generate-icons.js` — generates PWA icons (72-512px PNGs) from `public/icons/icon-512x512.svg` using sharp
- **Database**: `php setup-db.php` — creates MySQL database `canyongreens` with tables and seed data (requires MySQL running)

## Architecture

- **Framework**: Next.js 16.2.3 with **App Router** (not Pages Router)
- **Styling**: Tailwind CSS v4 (CSS-first config: `@import "tailwindcss"` + `@theme inline` in `globals.css`)
- **Path alias**: `@/*` maps to `./src/*`
- **PWA**: next-pwa caches fonts, images (from canyongreens.in), JS, CSS; disable in dev via `NODE_ENV`
- **Database**: MySQL via `mysql2/promise`; env vars: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` (default: `canyongreens`)

## Directory Layout

```
src/
├── app/                  # Pages & API routes (App Router)
│   ├── api/             # REST endpoints: products, categories, blogs, testimonials, settings
│   └── [routes]/        # about, blog, contact, products, product/[slug]
├── components/
│   ├── ui/              # Reusable primitives: button, badge, container, product-card, animated-section
│   └── sections/       # Page sections: navbar, footer, hero, features, etc.
├── lib/
│   ├── db.ts            # MySQL connection pool + query helper
│   └── utils.ts        # cn() utility (clsx + tailwind-merge)
└── types/
    ├── index.ts         # Shared types
    └── next-pwa.d.ts    # PWA type declarations
```

## Key Patterns

- **SQL queries**: Use `query<T>()` from `@/lib/db` with parameterized values
- **Images**: Remote images from `canyongreens.in` allowed via `next.config.ts` remote patterns
- **Component styling**: CVA (class-variance-authority) for variant management
- **Animations**: framer-motion for page/section transitions
- **Icons**: lucide-react throughout

## Testing

- No test framework configured. Manually verify changes with `npm run dev`.
