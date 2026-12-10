# Portfolio Context — Muhammad Anugrah Putra

## Project Identity
- **Owner:** Muhammad Anugrah Putra Solehudin
- **Stack:** Next.js 16.2.9 (Turbopack) + TypeScript + Tailwind CSS v4
- **Path:** `C:\DataPutra\repos\portfolio`
- **Purpose:** Personal portfolio showcasing Software Quality Assurance, IT Project Management, and Web Development expertise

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
| `@vercel/analytics` | ^2.0.1 | Vercel Web Analytics (`<Analytics />` in locale layout) |
| `tailwindcss` | ^4 | Utility CSS |
| `typescript` | ^5 | Type checking |

## Scripts
- `npm run dev` — Start dev server (Turbopack)
- `npm run build` — Production build
- `npm run lint` — ESLint

---

## Directory Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css              # Tailwind v4, custom theme, animations
│   │   ├── layout.tsx               # Root layout (passthrough)
│   │   ├── global-not-found.tsx     # 404 for unmatched URLs (self-contained HTML)
│   │   ├── sitemap.ts               # sitemap.xml (all locales + content)
│   │   ├── robots.ts                # robots.txt
│   │   ├── api/contact/route.ts     # Contact form handler (Resend)
│   │   └── [locale]/
│   │       ├── layout.tsx           # Locale layout (fonts, metadata, Providers, Navbar, Footer)
│   │       ├── not-found.tsx        # Localized 404 (notFound() inside locale routes)
│   │       ├── page.tsx             # Homepage SPA (all sections assembled)
│   │       ├── blog/page.tsx        # Blog index
│   │       ├── blog/[slug]/page.tsx # Blog detail page (MDX, static)
│   │       ├── blog/[slug]/loading.tsx
│   │       └── projects/[slug]/
│   │           ├── page.tsx         # Project detail page (MDX, static)
│   │           └── loading.tsx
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
│   │   ├── ExperienceSection.tsx    # Timeline (4 entries)
│   │   ├── CertificationsSection.tsx# 8 cert badges
│   │   ├── ContactForm.tsx         # Contact form (POST /api/contact)
│   │   └── CTASection.tsx           # CTA with email link
│   ├── content/
│   │   ├── blog/                    # 2 MDX blog posts
│   │   └── projects/                # 4 MDX project case studies
│   ├── i18n/
│   │   ├── routing.ts               # locales: ["en","id"], prefix: as-needed
│   │   ├── request.ts               # Server-side message loader
│   │   └── navigation.ts            # Link, redirect, usePathname, useRouter
│   ├── lib/
│   │   ├── content.ts              # MDX content loader with frontmatter parser
│   │   ├── analytics.ts            # Vercel Analytics event helper
│   │   └── site.ts                 # siteUrl, localePath, hreflang helpers
│   ├── messages/
│   │   ├── en.json                  # English translations
│   │   └── id.json                  # Indonesian translations
│   └── proxy.ts                    # next-intl middleware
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
└── package.json
```

---

## Routes

| Route | File | Description |
|---|---|---|
| `/[locale]` | `src/app/[locale]/page.tsx` | Homepage SPA, 7 sections |
| `/[locale]/blog` | `src/app/[locale]/blog/page.tsx` | Blog index |
| `/[locale]/blog/[slug]` | `src/app/[locale]/blog/[slug]/page.tsx` | Blog detail (SSG) |
| `/[locale]/projects/[slug]` | `src/app/[locale]/projects/[slug]/page.tsx` | Project detail (SSG) |
| `/api/contact` | `src/app/api/contact/route.ts` | Contact form handler (Resend) |
| `/sitemap.xml` | `src/app/sitemap.ts` | Localized sitemap (16 URLs) |
| `/robots.txt` | `src/app/robots.ts` | Crawl rules + sitemap reference |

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
- **Loaded at build time** via `src/lib/content.ts` (uses `fs.readFileSync`)
- **Frontmatter format:** YAML-style between `---` markers (quotes are stripped by the parser)
- **Rendering:** `next-mdx-remote/rsc` (`MDXRemote`) with Tailwind prose classes
- **All content pages are SSG** (`generateStaticParams` in the locale layout + detail pages); unknown slugs are real 404s via `dynamicParams = false`

## SEO
- **Metadata** is layered: `[locale]/layout.tsx` sets `metadataBase`, title template, default OG/Twitter, robots; pages add canonical, hreflang and page-level OG.
- **hreflang** via `src/lib/site.ts` (`languageAlternates`), canonical uses the `as-needed` prefix (`/blog`, `/id/blog`).
- **Site origin** comes from `NEXT_PUBLIC_SITE_URL`, falling back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`.
- **sitemap.xml** includes both locales + `xhtml:link` alternates for every page; **robots.txt** disallows `/api/`.
- 404s render `[locale]/not-found.tsx` (localized) or `global-not-found.tsx` for unmatched URLs, with `noindex`.

## Environment Variables (Contact Form)
See `.env.example`. Without `RESEND_API_KEY` the form still renders and returns a clear fallback message with the email address.
- `RESEND_API_KEY` — API key from https://resend.com/api-keys
- `CONTACT_TO_EMAIL` — defaults to `its.putra.workspace@gmail.com`
- `CONTACT_FROM_EMAIL` — verified sender; `onboarding@resend.dev` only delivers to the Resend account email
- `NEXT_PUBLIC_SITE_URL` — canonical origin for metadata/sitemap (optional; auto-detected on Vercel)

## Analytics Events
Custom events sent via `src/lib/analytics.ts`: `cv_download`, `email_click`, `project_open`, `contact_submit`.

---

## Design System
- **Theme:** Dark-first (`#0b0f19` bg), Emerald green (`#10b981`) accent
- **Fonts:** Plus Jakarta Sans (display), JetBrains Mono (mono) via `next/font/local` — self-hosted woff2 in `src/fonts/` (OFL licensed), not `next/font/google`
- **Components:** `.glass-card` with backdrop-blur, green hover border, conic gradient glow
- **Animations:** CSS-only scroll-reveal (opacity + translateY via IntersectionObserver), floating hero, pulsing status dots
- **Icons:** Material Symbols (`material-symbols-outlined`) + lucide-react
- **Tailwind v4:** `@theme inline {}` for custom tokens, `@custom-variant dark`

---

## Current Build Status
- **All 7 homepage sections** built and responsive
- **i18n** fully working (EN/ID)
- **Dark/light mode** working
- **4 project case studies** and **2 blog posts** as MDX, linked from the homepage
- **Current role reflected:** Software Quality Assurance at PT. Bank Rakyat Indonesia (Aug 2026 – Present)
- **Middleware** configured for i18n routing
- **CV download** available at `/cv.pdf`
- **Analytics** installed via `@vercel/analytics` (active after deploying to Vercel)
- **Blog index** at `/[locale]/blog`, linked from navbar and footer
- **Contact form** at `#contact` posting to `/api/contact` (Resend); falls back to email link when `RESEND_API_KEY` is missing

---

## Known Issues / Pending Improvements
1. **Project detail pages are Indonesian-only** — MDX content has no locale variants
2. **No Open Graph image** — metadata has no `og:image` yet (social previews fall back to text)
3. **`NoFallbackError` log noise** — Next.js 16 logs an internal error for rejected slugs even though it returns a correct 404 (known issue vercel/next.js#90537)

---

## Conversation History / Active Topics
*(Tuliskan topik diskusi yang ingin dilanjutkan di sini)*

### Session Des 2026 — Sinkronisasi CV
- Membaca CV terbaru di `public/cv.pdf` (2 halaman, 8 sertifikasi, pengalaman terbaru: SQA Bank BRI).
- Memperbarui konten portfolio agar selaras dengan CV:
  - Menambahkan pengalaman **Software Quality Assurance — PT. Bank Rakyat Indonesia (Agu 2026 – Sekarang)**.
  - Menutup masa kerja Elwilis menjadi **Agu 2023 – Agu 2026**.
  - Hero/badge/metadata kini menyebut peran QA di Bank BRI; statistik pengalaman `3+`.
  - Menambahkan section Projects ke navbar, 4 kartu studi kasus kini menaut ke halaman detail MDX.
  - Studi kasus MDX diselaraskan dengan CV (klaim SAP/Microsoft Project/Power BI dan angka yang tidak terverifikasi dihapus).
  - Memperbaiki link CV (`/cv.pdf`), link LinkedIn/GitHub footer, email kontak, dan menambah telepon/lokasi di CTA.
- Catatan: `hero.status` masih "Available for New Challenges"; ganti bila ingin menampilkan status "Software QA @ Bank BRI".

### Session Des 2026 — Pembersihan
- Menghapus `public/cv-test.txt`.
- Menghapus seluruh setup Playwright: folder `e2e/`, `playwright.config.ts`, dependency `@playwright/test`, script `npm run test`, dan artefak `test-results/`. Proyek tidak lagi memakai automated E2E testing; verifikasi cukup lewat `npm run lint` dan `npm run build`.

### Session Des 2026 — Kontak & Analytics
- Email kontak diganti menjadi `its.putra.workspace@gmail.com` (hero, CTA, dan `contactInfo`).
- Nomor telepon dihapus dari CTA dan dari `messages/{en,id}.json`.
- Menginstall `@vercel/analytics` dan menambahkan `<Analytics />` di `src/app/[locale]/layout.tsx`.
- Analytics hanya mengumpulkan data setelah deploy ke Vercel; aktifkan Web Analytics di dashboard Vercel.

### Session Des 2026 — Fase 1
- Menambahkan **contact form** (`ContactForm.tsx` + `POST /api/contact`) dengan validasi, honeypot, dan rate limit sederhana; pengiriman email memakai Resend (env `RESEND_API_KEY`).
- Menambahkan **blog index** `/[locale]/blog` dan link Blog di navbar + footer; tanggal & judul kini diformat bersih (parser frontmatter diperbaiki).
- CTA dirombak menjadi dua kolom: informasi kontak + form.
- Menambahkan **event tracking** Vercel Analytics: `cv_download`, `email_click`, `project_open`, `contact_submit`.
- Email kontak: `its.putra.workspace@gmail.com`; nomor telepon tidak ditampilkan.
- Memperbaiki `DYNAMIC_SERVER_USAGE` pada halaman detail: `[locale]/layout.tsx` kini memanggil `setRequestLocale(locale)` lalu `getMessages({ locale })`, dan halaman detail blog memakai `params.locale` + `getTranslations({ locale })`.

### Session Des 2026 — Perbaikan Build Vercel
- Build Vercel gagal 20 error `Can't resolve '@vercel/turbopack-next/internal/font/google/font'` (bug Turbopack + `next/font/google`), sementara build lokal aman.
- Solusi: font Google diganti `next/font/local` dengan woff2 variable font di `src/fonts/` (`plus-jakarta-sans-latin-wght-normal.woff2`, `jetbrains-mono-latin-wght-normal.woff2`) plus lisensi OFL. Build tidak lagi bergantung pada unduhan Google Fonts.

### Session Des 2026 — Fase 2 (SEO & Performa)
- Semua route kini **SSG**: `generateStaticParams` di `[locale]/layout.tsx` (per locale) + detail blog/proyek → build menghasilkan 22 halaman statis (sebelumnya 4).
- **Metadata per halaman**: `[locale]/layout.tsx` menetapkan `metadataBase`, title template, OG/Twitter default, robots; homepage/blog index/detail menambahkan canonical, hreflang (`en`, `id`, `x-default`), dan OG (`website`/`article` + tags).
- Menambahkan `src/lib/site.ts` (siteUrl, localePath, absoluteUrl, languageAlternates).
- Menambahkan `src/app/sitemap.ts` (16 URL, alternates per locale) dan `src/app/robots.ts` (disallow `/api/`).
- Menambahkan `loading.tsx` skeleton untuk detail blog & proyek.
- 404 diperbaiki: `[locale]/not-found.tsx` (dwibahasa via next-intl) + `global-not-found.tsx` dengan `experimental.globalNotFound` untuk URL tak dikenal; keduanya `noindex`.
- `dynamicParams = false` pada detail blog/proyek agar slug tak dikenal mengembalikan 404 asli (bukan soft 404 200). Efek samping: log `NoFallbackError` (isu Next.js #90537, status tetap 404).
- Env baru opsional: `NEXT_PUBLIC_SITE_URL` (fallback otomatis ke `VERCEL_PROJECT_PRODUCTION_URL`/`VERCEL_URL`).

---

## Commands Reference
- `npm run dev` — Development
- `npm run build` — Build
- `npm run lint` — Lint check
