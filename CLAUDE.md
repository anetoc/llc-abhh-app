# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**LLC ABHH App** — A free, trilingual (PT/EN/ES) Progressive Web App that transforms the 2025 Brazilian CLL Consensus (ABHH/HTCT) into an interactive mobile reference for hematologists.

- **Production URL:** https://llc-abhh-app.vercel.app
- **Content source:** "Diagnosis and treatment of CLL: 2025 recommendations of the Brazilian Group of CLL of ABHH" (Hematol Transfus Cell Ther. 2025;47(2):103822) — CC BY 4.0

## Tech Stack

- **Framework:** Next.js 15 (App Router) with `output: "export"` (static site)
- **Styling:** Tailwind CSS 3 + custom ABHH theme (no shadcn/ui installed)
- **Typography:** Montserrat via `next/font`
- **Content:** MDX compiled at build time via `@next/mdx`
- **i18n:** next-intl with `localePrefix: 'always'` — routes: `/pt/...`, `/en/...`, `/es/...`
- **Icons:** lucide-react (no emojis in UI)
- **Theme:** next-themes (dark mode with `class` strategy)
- **Testing:** Vitest + jsdom
- **PWA:** Manifest only (Serwist disabled — `output: "export"` incompatible)
- **Hosting:** Vercel free tier

## Commands

```bash
npm run dev          # Local dev server (port 3000)
npm run build        # Static export to out/
npm test             # Run vitest (20 tests)
npm run test:watch   # Vitest watch mode
vercel --prod        # Deploy to production
npm run generate-og  # Regenerate OG image (public/og-image.png)
```

## Architecture

### Routing

All routes are locale-prefixed. Root `/` redirects to `/pt` via client-side redirect (`app/page.tsx`).

```
app/
├── [locale]/
│   ├── layout.tsx              # Root locale layout (Montserrat, ThemeProvider, TabBar, header)
│   ├── page.tsx                # Home — hero, quick access, chapters
│   ├── diagnostico/page.tsx    # Chapter 01 (red accent #811519)
│   ├── prognostico/page.tsx    # Chapter 02 (blue accent #1956a8)
│   ├── tratamento/page.tsx     # Chapter 03 (green accent #19a855)
│   ├── doses/page.tsx          # Chapter 04 (orange accent #e67e22)
│   ├── criterios-bgcll/page.tsx # Chapter 05 (purple accent #7c3aed)
│   ├── wizard/page.tsx         # Treatment decision wizard (step-by-step)
│   ├── quick-ref/page.tsx      # Emergency reference (TLS, interactions, pre-surgery)
│   ├── calculadoras/
│   │   ├── page.tsx            # Calculator hub (2-column grid)
│   │   ├── cll-ipi/page.tsx    # CLL-IPI calculator
│   │   └── estadiamento/page.tsx # Binet/Rai staging calculator
│   ├── papers/page.tsx         # Publications list
│   └── sobre/page.tsx          # About + theme toggle
├── page.tsx                    # Root redirect → /pt
└── manifest.ts                 # PWA manifest
```

### Content Pattern

Each chapter page imports 3 MDX files (one per locale) and renders the matching one:

```tsx
import DiagnosticoPT from "@/content/pt/diagnostico.mdx";
import DiagnosticoEN from "@/content/en/diagnostico.mdx";
import DiagnosticoES from "@/content/es/diagnostico.mdx";

const content: Record<string, React.ComponentType> = { pt: DiagnosticoPT, en: DiagnosticoEN, es: DiagnosticoES };
const Content = content[locale] || content.pt;
```

### MDX Components

MDX files use interactive components registered in `mdx-components.tsx`:

- `<CollapsibleSection>` — expandable card with icon, accent color, title/subtitle
- `<Flowchart>` — treatment decision tree with typed nodes
- `<DrugCard>` — drug info with class badge, dose, monitoring
- `<RampUpTable>` — venetoclax 5-week ramp-up visualization
- `<CriteriaComparison>` — iwCLL vs BGCLL side-by-side table
- `<RecommendationCard>` — evidence level badge (mandatory/recommended)
- `<SurvivalBar>` — horizontal bar for survival percentages
- `<RiskBadge>` — colored badge for risk levels (low/intermediate/high)

### i18n Pattern

- **Server components:** use `getTranslations` from `next-intl/server` + `setRequestLocale(locale)`
- **Client components:** use `useTranslations` from `next-intl`
- **UI strings:** `messages/{pt,en,es}.json`
- **Clinical content:** `content/{pt,en,es}/*.mdx`
- **Flowchart data:** `lib/flowchart-data.ts` exports per-locale variants (`firstLineFlowchartPT/EN/ES`)

### Key Logic Files

- `lib/cll-ipi.ts` — CLL-IPI score calculation (tested, 11 tests)
- `lib/staging.ts` — Binet/Rai staging logic (tested, 9 tests)
- `lib/flowchart-data.ts` — treatment algorithm data (PT/EN/ES)
- `lib/chapters.ts` — chapter metadata (number, color, route)

## Design System

### Colors (ABHH Brand)
- Primary: `#811519` (burgundy) — `bg-abhh-burgundy`
- Accent: `#c41e24` — `bg-abhh-accent`
- Light background: `#f5f0eb` (warm cream) — `bg-abhh-cream`
- Dark background: `#0c0f1a` — `bg-abhh-dark`

### Chapter Colors
| Chapter | Color | Tailwind prefix |
|---------|-------|----------------|
| 01 Diagnóstico | #811519 | `chapter-diagnosis` |
| 02 Prognóstico | #1956a8 | `chapter-prognosis` |
| 03 Tratamento | #19a855 | `chapter-treatment` |
| 04 Doses | #e67e22 | `chapter-doses` |
| 05 Critérios BGCLL | #7c3aed | `chapter-bgcll` |

### Typography Classes
- `.text-page-title` — page headings (lg, extrabold)
- `.text-section-title` — section headings (13px, bold)
- `.text-body` — body text (12px, normal)
- `.text-caption` — secondary text (10px, medium, gray)
- `.text-label` — labels (9px, bold, uppercase, tracked)
- `.text-data` — data values (14px, black weight, tabular)

### Layout
- Mobile-first: `max-w-[430px] mx-auto` container with phone-frame shadow
- Fixed bottom TabBar with safe-area padding
- Sticky header with Logo + locale switcher

## Adding/Updating Content

1. Edit MDX files in `content/{pt,en,es}/` (all 3 locales must stay in sync)
2. Use `<CollapsibleSection>` for each topic with appropriate `accentColor` and `icon`
3. Import lucide-react icons at top of MDX files
4. Run `npm run build` to verify
5. `vercel --prod` to deploy

## Testing

```bash
npm test                    # All tests
npx vitest run __tests__/lib/cll-ipi.test.ts   # Single file
```

Tests cover CLL-IPI calculation (score weights, risk groups) and Binet/Rai staging logic.
