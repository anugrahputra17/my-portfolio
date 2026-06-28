# Portfolio Context — Muhammad Anugrah Putra

## Project Identity
- **Owner:** Muhammad Anugrah Putra
- **Stack:** Next.js 16.2.9 (Turbopack) + TypeScript + Tailwind CSS v4
- **Path:** `C:\Users\Putra\Projects\portfolio`
- **Purpose:** Personal portfolio showcasing IT Project Management, Software QA, and Web Development expertise

---

## Tech Stack

| Package | Version | Purpose |
|---|---|---|
| `next` | 16.2.9 | React framework (App Router, Turbopack) |
| `react` / `react-dom` | 19.2.4 | UI library |
| `next-intl` | ^4.13.0 | i18n (routing + translations) |
| `next-mdx-remote` | ^6.0.0 | Runtime MDX rendering |
| `framer-motion` | ^12.40.0 | Installed but **unused** (all animations are CSS-based) |
| `lucide-react` | ^1.18.0 | Icons (ThemeToggle, LanguageSwitcher) |
| `material-symbols` | ^0.45.1 | Google Material Symbols icons (used in sections) |
| `tailwindcss` | ^4 | Utility CSS |
| `@playwright/test` | ^1.60.0 | E2E testing |
| `typescript` | ^5 | Type checking |

## Scripts
- `npm run dev` — Start dev server (Turbopack)
- `npm run build` — Production build
- `npm run lint` — ESLint
- `npm run test` — Playwright E2E tests

---

## Directory Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css              # Tailwind v4, custom theme, animations
│   │   ├── layout.tsx               # Root layout (passthrough)
│   │   └── [locale]/
│   │       ├── layout.tsx           # Locale layout (fonts, Providers, Navbar, Footer)
│   │       ├── page.tsx             # Homepage SPA (all sections assembled)
│   │       ├── blog/[slug]/page.tsx # Blog detail page (MDX)
│   │       └── projects/[slug]/
│   │           └── page.tsx         # Project detail page (MDX)
│   ├── components/
│   │   ├── Providers.tsx            # NextIntlClientProvider + ThemeProvider
│   │   ├── ThemeProvider.tsx        # Light/dark context + localStorage
│   │   ├── ThemeToggle.tsx          # Sun/Moon toggle button
│   │   ├── LanguageSwitcher.tsx     # EN/ID toggle
│   │   ├── Navbar.tsx               # Sticky nav, mobile hamburger
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ExpertiseSection.tsx     # Bento grid of skills
│   │   ├── ProjectsSection.tsx      # Featured case studies
│   │   ├── ExperienceSection.tsx    # Timeline (3 entries)
│   │   ├── CertificationsSection.tsx# 6 cert badges
│   │   └── CTASection.tsx           # CTA with email link
│   ├── content/
│   │   ├── blog/                    # 2 MDX blog posts
│   │   └── projects/                # 3 MDX project case studies
│   ├── i18n/
│   │   ├── routing.ts               # locales: ["en","id"], prefix: as-needed
│   │   ├── request.ts               # Server-side message loader
│   │   └── navigation.ts            # Link, redirect, usePathname, useRouter
│   ├── lib/
│   │   └── content.ts              # MDX content loader with frontmatter parser
│   ├── messages/
│   │   ├── en.json                  # 136 translation keys
│   │   └── id.json                  # Indonesian translations
│   └── proxy.ts                    # next-intl middleware
├── e2e/
│   └── portfolio.spec.ts           # Playwright tests
├── public/
│   └── cv.pdf
├── AGENTS.md                        # Next.js breaking changes warning
├── CLAUDE.md                        # References AGENTS.md
├── PRD.md                           # Product requirements (historical)
├── CONTEXT.md                       # THIS FILE — AI session memory
├── next.config.ts                   # next-intl + MDX plugins
├── tsconfig.json                    # Path alias @/ -> ./src/*
├── postcss.config.mjs               # @tailwindcss/postcss
├── eslint.config.mjs                # Flat config
├── playwright.config.ts             # Chromium, localhost:3000
└── package.json
```

---

## Routes

| Route | File | Description |
|---|---|---|
| `/[locale]` | `src/app/[locale]/page.tsx` | Homepage SPA, 7 sections |
| `/[locale]/blog/[slug]` | `src/app/[locale]/blog/[slug]/page.tsx` | Blog detail |
| `/[locale]/projects/[slug]` | `src/app/[locale]/projects/[slug]/page.tsx` | Project detail |

Sections on homepage (by `id`): `#home` `#about` `#expertise` `#projects` `#experience` `#certifications` `#contact`

---

## Component Pattern (all sections follow this)
1. `"use client"` directive
2. `useTranslations("sectionName")` from `next-intl`
3. `useRef` + `IntersectionObserver` for CSS scroll-reveal (adds `"active"` class to `.reveal` elements)
4. Translations from `src/messages/{locale}.json`

---

## i18n
- **Locales:** `en` (default), `id`
- **Prefix:** `as-needed` (default locale can omit prefix)
- **Library:** `next-intl` v4 with `createNavigation`, `createMiddleware`
- **All text content** lives in `src/messages/*.json` — NOT in MDX frontmatter

## Content Management
- **MDX files** stored in `src/content/{blog,projects}/`
- **Runtime loading** via `src/lib/content.ts` (uses `fs.readFileSync`)
- **Frontmatter format:** YAML-style between `---` markers
- **Rendering:** `next-mdx-remote/rsc` (`MDXRemote`) with Tailwind prose classes

---

## Design System
- **Theme:** Dark-first (`#0b0f19` bg), Emerald green (`#10b981`) accent
- **Fonts:** Plus Jakarta Sans (display), JetBrains Mono (mono) via `next/font`
- **Components:** `.glass-card` with backdrop-blur, green hover border, conic gradient glow
- **Animations:** CSS-only scroll-reveal (opacity + translateY via IntersectionObserver), floating hero, pulsing status dots
- **Icons:** Material Symbols (`material-symbols-outlined`) + lucide-react
- **Tailwind v4:** `@theme inline {}` for custom tokens, `@custom-variant dark`

---

## Current Build Status
- **All 7 homepage sections** built and responsive
- **i18n** fully working (EN/ID)
- **Dark/light mode** working
- **3 project case studies** and **2 blog posts** as MDX
- **E2E tests** covering all major functionality
- **Middleware** configured for i18n routing
- **CV download** available

---

## Known Issues / Pending Improvements
1. **No `not-found.tsx` or `error.tsx`** — missing slugs throw `notFound()` but no custom UI
2. **IntersectionObserver logic duplicated** in all 7 section components — should be extracted to a shared hook
3. **Framer Motion installed but unused** — either remove or replace CSS animations
4. **No separate About/Contact pages** — everything is on the SPA homepage
5. **Content loaded at runtime** (SSR) — could be SSG for better performance
6. **Metadata/SEO** could be enhanced per-page
7. **No loading states** for MDX detail pages

---

## Conversation History / Active Topics
*(Tuliskan topik diskusi yang ingin dilanjutkan di sini)*

### Previous Session: (kosong)
Belum ada sesi sebelumnya yang tercatat.

---

## Commands Reference
- `npm run dev` — Development
- `npm run build` — Build
- `npm run lint` — Lint check
- `npm run test` — E2E tests (Playwright)
