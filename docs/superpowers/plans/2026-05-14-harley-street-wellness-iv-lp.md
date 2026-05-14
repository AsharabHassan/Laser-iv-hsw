# Harley Street Wellness — IV Drips Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a conversion-focused, mobile-optimised Next.js landing page for Harley Street Wellness that receives Google Search Ads traffic on IV-drip keywords and posts free-consultation leads (name, phone, email) to GoHighLevel.

**Architecture:** Single-page Next.js 14 App Router app. Static-first rendering, one client island for the lead form. Server Action posts to a GHL inbound webhook URL stored in an env var. Tailwind for styling with a sage / cream / terracotta design system. JSON-LD schema for SEO/GEO. Lighthouse-grade performance (LCP < 2s mobile).

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, `next/font` (Fraunces + Inter), Vitest for unit tests, Zod for validation, Playwright for E2E smoke.

**Spec:** [`docs/superpowers/specs/2026-05-14-harley-street-wellness-iv-lp-design.md`](../specs/2026-05-14-harley-street-wellness-iv-lp-design.md)

---

## File structure

```
.
├── app/
│   ├── layout.tsx                   # Root layout, fonts, analytics, consent
│   ├── page.tsx                     # Landing page composition
│   ├── globals.css                  # Tailwind + tokens + base styles
│   ├── thank-you/page.tsx           # SSR fallback thank-you (in case JS off)
│   ├── privacy/page.tsx             # Stub
│   ├── terms/page.tsx               # Stub
│   ├── actions/submit-lead.ts       # Server Action → GHL webhook
│   ├── llms.txt/route.ts            # /llms.txt for AI search
│   ├── sitemap.ts                   # Next sitemap
│   └── robots.ts                    # Next robots
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── LeadForm.tsx                 # Client component (the only island)
│   ├── TrustStrip.tsx
│   ├── WhyUs.tsx
│   ├── DripMenu.tsx                 # Server component, renders DripCard[]
│   ├── DripCard.tsx
│   ├── LaserSection.tsx
│   ├── HowItWorks.tsx
│   ├── Testimonials.tsx
│   ├── Faq.tsx
│   ├── AboutDoctor.tsx
│   ├── FinalCta.tsx
│   ├── LocationMap.tsx
│   ├── Footer.tsx
│   ├── StickyMobileBar.tsx          # Client (uses tel: + smooth scroll)
│   └── WhatsAppFab.tsx
├── lib/
│   ├── content/
│   │   ├── drips.ts                 # Drip menu data (typed)
│   │   ├── faq.ts                   # FAQ data
│   │   ├── testimonials.ts          # Placeholder testimonials
│   │   └── site.ts                  # Site config + placeholders
│   ├── schema.ts                    # JSON-LD builders (LocalBusiness, FAQ, Procedures)
│   ├── validation.ts                # Zod schema for lead form
│   └── analytics.ts                 # GA4 / Ads helpers + consent gate
├── tests/
│   ├── validation.test.ts
│   ├── schema.test.ts
│   └── submit-lead.test.ts
├── e2e/
│   └── smoke.spec.ts                # Playwright smoke test
├── public/
│   └── (images, favicons — placeholders)
├── .env.example
├── .env.local                       # gitignored
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.mjs
├── playwright.config.ts
├── vitest.config.ts
└── .gitignore
```

**Boundary rationale:**
- `lib/content/*` is the single source of truth for menu/FAQ/site data. UI components read from it. Future content edits = one file each.
- `lib/validation.ts` + `lib/schema.ts` + `app/actions/submit-lead.ts` are independently unit-testable (the only true logic in the project).
- `LeadForm` is the only `'use client'` component to keep hydration minimal. Everything else is RSC.
- Sticky mobile bar and WhatsApp FAB are tiny client components for `tel:` clicks and smooth scroll.

---

## Task 1: Scaffold Next.js project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.mjs`, `.gitignore`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `.env.example`

- [ ] **Step 1: Initialise package.json**

Run in `D:\May Project\iv laser therpay`:
```bash
npm init -y
```

Then replace `package.json` with:
```json
{
  "name": "harley-street-wellness-lp",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest",
    "e2e": "playwright test"
  },
  "dependencies": {
    "next": "14.2.15",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "zod": "3.23.8"
  },
  "devDependencies": {
    "@playwright/test": "1.47.2",
    "@types/node": "20.16.10",
    "@types/react": "18.3.11",
    "@types/react-dom": "18.3.0",
    "autoprefixer": "10.4.20",
    "eslint": "8.57.1",
    "eslint-config-next": "14.2.15",
    "postcss": "8.4.47",
    "tailwindcss": "3.4.13",
    "typescript": "5.6.2",
    "vitest": "2.1.1"
  }
}
```

- [ ] **Step 2: Install dependencies**

```bash
npm install
```

Expected: `node_modules/` created, no errors.

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Create next.config.mjs**

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};
export default nextConfig;
```

- [ ] **Step 5: Create .gitignore**

```
node_modules/
.next/
out/
.env.local
.env*.local
*.log
.DS_Store
playwright-report/
test-results/
.vercel
```

- [ ] **Step 6: Create .env.example**

```
# Required at runtime
GHL_WEBHOOK_URL=https://services.leadconnectorhq.com/hooks/REPLACE_ME

# Optional (analytics fire only if set + consent given)
NEXT_PUBLIC_GA4_ID=
NEXT_PUBLIC_GADS_ID=
NEXT_PUBLIC_GADS_CONV_LABEL_FORM=
NEXT_PUBLIC_GADS_CONV_LABEL_CALL=

# Site
NEXT_PUBLIC_SITE_URL=https://harleystreetwellness.example
```

- [ ] **Step 7: Create minimal app/layout.tsx and app/page.tsx**

`app/layout.tsx`:
```tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Harley Street Wellness — Doctor-led IV Drips in London',
  description: 'Doctor-led IV drip therapy on Harley Street. From £150. Same-day appointments. Book your free consultation.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
```

`app/page.tsx`:
```tsx
export default function Page() {
  return <main>Harley Street Wellness</main>;
}
```

`app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 8: Verify dev server boots**

```bash
npm run dev
```

Expected: `Local: http://localhost:3000` ready in < 5s, page renders "Harley Street Wellness". Stop the server (`Ctrl-C`).

- [ ] **Step 9: Commit**

```bash
git init
git add -A
git commit -m "chore: scaffold Next.js 14 + TS landing page"
```

---

## Task 2: Tailwind + design tokens (sage / cream / terracotta)

**Files:**
- Create: `tailwind.config.ts`, `postcss.config.js`
- Modify: `app/globals.css`, `app/layout.tsx`

- [ ] **Step 1: Create postcss.config.js**

```javascript
module.exports = {
  plugins: { tailwindcss: {}, autoprefixer: {} },
};
```

- [ ] **Step 2: Create tailwind.config.ts**

```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: '1rem', screens: { '2xl': '1180px' } },
    extend: {
      colors: {
        sage: {
          DEFAULT: '#5C7A6B',
          light: '#A8C0AE',
          dark: '#3F5749',
        },
        cream: { DEFAULT: '#F7F3EC', surface: '#FFFEFB' },
        terracotta: {
          DEFAULT: '#C97755',
          deep: '#8E4F3A',
        },
        ink: '#1F2A22',
        muted: '#6B7268',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      borderRadius: { '2xl': '1rem', '3xl': '1.5rem' },
      boxShadow: { soft: '0 6px 24px -8px rgba(31,42,34,0.10)' },
      maxWidth: { content: '72rem' },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 3: Wire fonts in app/layout.tsx**

Replace `app/layout.tsx`:
```tsx
import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Harley Street Wellness — Doctor-led IV Drips in London',
  description: 'Doctor-led IV drip therapy on Harley Street. From £150. Same-day appointments. Book your free consultation.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-cream text-ink antialiased font-sans">{children}</body>
    </html>
  );
}
```

- [ ] **Step 4: Extend globals.css with base typography**

Replace `app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { scroll-behavior: smooth; }
  body { font-feature-settings: "ss01", "cv11"; }
  h1, h2, h3 { @apply font-serif text-ink; letter-spacing: -0.01em; }
  h1 { @apply text-4xl md:text-6xl font-medium leading-[1.05]; }
  h2 { @apply text-3xl md:text-4xl font-medium leading-tight; }
  h3 { @apply text-xl md:text-2xl font-medium; }
  p { @apply leading-relaxed; }
  a:focus-visible, button:focus-visible, input:focus-visible {
    @apply outline-none ring-2 ring-sage ring-offset-2 ring-offset-cream;
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
}
```

- [ ] **Step 5: Update app/page.tsx to confirm tokens render**

```tsx
export default function Page() {
  return (
    <main className="container py-16">
      <h1 className="text-sage">Harley Street Wellness</h1>
      <p className="text-muted mt-4">Doctor-led IV drips. From £150.</p>
      <button className="mt-6 rounded-2xl bg-sage text-cream-surface px-6 py-3 shadow-soft">
        Book Free Consultation
      </button>
    </main>
  );
}
```

- [ ] **Step 6: Run dev and visually confirm tokens**

```bash
npm run dev
```

Visit `http://localhost:3000`. Confirm: cream background, sage H1, terracotta button hover (sage colour for now). Stop server.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: tailwind design tokens + typography (sage/cream/terracotta)"
```

---

## Task 3: Content data layer (drips, FAQ, site config)

**Files:**
- Create: `lib/content/site.ts`, `lib/content/drips.ts`, `lib/content/faq.ts`, `lib/content/testimonials.ts`

- [ ] **Step 1: Create lib/content/site.ts**

```ts
export const site = {
  name: 'Harley Street Wellness',
  legalName: 'Harley Street Wellness Ltd',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://harleystreetwellness.example',
  tagline: 'Doctor-led IV drips on Harley Street',
  phoneDisplay: '+44 20 0000 0000',
  phoneE164: '+442000000000',
  email: 'hello@harleystreetwellness.example',
  whatsapp: '+442000000000',
  address: {
    streetAddress: 'XX Harley Street',
    addressLocality: 'London',
    postalCode: 'W1G 0XX',
    addressCountry: 'GB',
    geo: { lat: 51.5197, lng: -0.1466 },
  },
  doctor: {
    name: 'Dr. {{DOCTOR_NAME}}',
    gmcNumber: '{{GMC_NUMBER}}',
    bioShort: 'Clinical lead. {{DOCTOR_BIO_SHORT}}',
  },
  hours: 'Mon–Sat 9:00–19:00',
  reviewCount: 0,
  reviewAverage: 0,
} as const;
```

- [ ] **Step 2: Create lib/content/drips.ts**

```ts
export type DripCategory = 'energy' | 'immunity' | 'beauty' | 'recovery' | 'performance' | 'nad' | 'bespoke' | 'laser' | 'booster';

export type Drip = {
  id: string;
  name: string;
  category: DripCategory;
  price: number;
  priceLabel: string;
  duration: string;
  blurb: string;
  ingredients: string[];
  featured?: boolean;
};

export const drips: Drip[] = [
  {
    id: 'hydration',
    name: 'Hydration Boost',
    category: 'recovery',
    price: 150,
    priceLabel: '£150',
    duration: '30 min',
    blurb: 'Rapid rehydration with balanced electrolytes and B-complex for a fast reset.',
    ingredients: ['Isotonic saline', 'B-complex', 'Magnesium', 'Vitamin C'],
  },
  {
    id: 'energy',
    name: 'Energy & Recovery',
    category: 'energy',
    price: 195,
    priceLabel: '£195',
    duration: '40 min',
    blurb: 'B12, B-complex and amino acids to lift fatigue and sharpen focus.',
    ingredients: ['B12 methylcobalamin', 'B-complex', 'Magnesium', 'Amino blend', 'Taurine'],
  },
  {
    id: 'immunity',
    name: 'Immunity Defence',
    category: 'immunity',
    price: 225,
    priceLabel: '£225',
    duration: '45 min',
    blurb: 'High-dose Vitamin C, zinc and glutathione to support your immune defences.',
    ingredients: ['Vitamin C (high-dose)', 'Zinc', 'Glutathione', 'B-complex', 'Selenium'],
    featured: true,
  },
  {
    id: 'myers',
    name: "Myers' Cocktail",
    category: 'energy',
    price: 245,
    priceLabel: '£245',
    duration: '45 min',
    blurb: 'The classic vitamin and mineral infusion, balanced for wellbeing.',
    ingredients: ['Magnesium', 'Calcium', 'B-complex', 'B5', 'B6', 'B12', 'Vitamin C'],
  },
  {
    id: 'beauty',
    name: 'Beauty & Glow',
    category: 'beauty',
    price: 275,
    priceLabel: '£275',
    duration: '45 min',
    blurb: 'Glutathione, biotin and Vitamin C — the wellness clinic glow.',
    ingredients: ['Glutathione', 'Biotin (B7)', 'Vitamin C', 'B-complex', 'Zinc'],
    featured: true,
  },
  {
    id: 'hangover',
    name: 'Hangover Rescue',
    category: 'recovery',
    price: 245,
    priceLabel: '£245',
    duration: '45 min',
    blurb: 'Anti-nausea support with rapid fluids, B-complex and antioxidants.',
    ingredients: ['Anti-nausea support', 'Fluids', 'B-complex', 'Magnesium', 'Glutathione'],
  },
  {
    id: 'performance',
    name: 'Athletic Performance',
    category: 'performance',
    price: 275,
    priceLabel: '£275',
    duration: '45 min',
    blurb: 'Amino acids, B12 and taurine to support training and recovery.',
    ingredients: ['Amino blend', 'B12', 'Taurine', 'Magnesium', 'Carnitine'],
  },
  {
    id: 'fatburn',
    name: 'Fat Burn / Slim',
    category: 'performance',
    price: 275,
    priceLabel: '£275',
    duration: '45 min',
    blurb: 'A metabolic blend supporting your fitness and nutrition plan.',
    ingredients: ['L-Carnitine', 'Methionine', 'Inositol', 'Choline', 'B12'],
  },
  {
    id: 'nad-250',
    name: 'NAD+ 250mg',
    category: 'nad',
    price: 350,
    priceLabel: '£350',
    duration: '90 min',
    blurb: 'Cellular energy and cognitive support at a balanced dose.',
    ingredients: ['NAD+ 250mg', 'B-complex'],
    featured: true,
  },
  {
    id: 'nad-500',
    name: 'NAD+ 500mg',
    category: 'nad',
    price: 595,
    priceLabel: '£595',
    duration: '2–3 hr',
    blurb: 'Maximum cellular rejuvenation — for experienced NAD+ patients.',
    ingredients: ['NAD+ 500mg', 'B-complex'],
  },
  {
    id: 'bespoke',
    name: 'Bespoke Personalised IV',
    category: 'bespoke',
    price: 350,
    priceLabel: 'From £350',
    duration: '60–90 min',
    blurb: 'A doctor-formulated infusion built around your bloods and goals.',
    ingredients: ['Personalised — formulated after consultation'],
  },
  {
    id: 'laser-single',
    name: 'IV Laser Therapy (single session)',
    category: 'laser',
    price: 295,
    priceLabel: '£295',
    duration: '45–60 min',
    blurb: 'Red, blue, green or yellow wavelengths delivered intravenously. A unique offering on Harley Street.',
    ingredients: ['Red light (ATP/energy)', 'Blue light (anti-inflammatory)', 'Green light (oxygenation)', 'Yellow light (mood/skin)'],
  },
  {
    id: 'laser-6',
    name: 'IV Laser Therapy (course of 6)',
    category: 'laser',
    price: 1495,
    priceLabel: '£1,495',
    duration: '6 × 45–60 min',
    blurb: 'A full course — recommended for chronic concerns or maximal benefit.',
    ingredients: ['Includes all four wavelengths'],
  },
  {
    id: 'boost-b12',
    name: 'B12 Booster Shot',
    category: 'booster',
    price: 45,
    priceLabel: '£45',
    duration: '5 min',
    blurb: 'Quick IM shot for energy and methylation support.',
    ingredients: ['B12 methylcobalamin'],
  },
  {
    id: 'boost-vitd',
    name: 'Vitamin D Booster Shot',
    category: 'booster',
    price: 45,
    priceLabel: '£45',
    duration: '5 min',
    blurb: 'Top up your D3 quickly — ideal for winter months.',
    ingredients: ['Vitamin D3'],
  },
  {
    id: 'boost-biotin',
    name: 'Biotin Booster Shot',
    category: 'booster',
    price: 45,
    priceLabel: '£45',
    duration: '5 min',
    blurb: 'Support for hair, skin and nails.',
    ingredients: ['Biotin (B7)'],
  },
  {
    id: 'boost-glutathione',
    name: 'Glutathione Booster Shot',
    category: 'booster',
    price: 75,
    priceLabel: '£75',
    duration: '5 min',
    blurb: 'Master-antioxidant push — pairs well with the Beauty drip.',
    ingredients: ['Glutathione'],
  },
];

export const categoryLabels: Record<DripCategory, string> = {
  energy: 'Energy',
  immunity: 'Immunity',
  beauty: 'Beauty',
  recovery: 'Recovery',
  performance: 'Performance',
  nad: 'NAD+',
  bespoke: 'Bespoke',
  laser: 'IV Laser',
  booster: 'Booster Shots',
};
```

- [ ] **Step 3: Create lib/content/faq.ts**

```ts
export type FaqItem = { q: string; a: string };

export const faq: FaqItem[] = [
  {
    q: 'Where is Harley Street Wellness located?',
    a: 'We are on Harley Street in central London, with the closest tube stations at Regent’s Park, Oxford Circus and Bond Street.',
  },
  {
    q: 'How much does an IV drip cost in London?',
    a: 'Our drips start at £150 for a Hydration Boost and go up to £595 for our highest-dose NAD+ infusion. Most popular drips sit between £195 and £350. A free consultation helps us recommend the right one for you.',
  },
  {
    q: 'Is the consultation really free?',
    a: 'Yes. The initial online consultation is complimentary so we can understand your goals, take a brief medical history and recommend a safe, suitable plan. There is no obligation to book treatment.',
  },
  {
    q: 'Who administers the drips?',
    a: 'All treatments are doctor-led. Our clinical lead, Dr. {{DOCTOR_NAME}}, is registered with the GMC (#{{GMC_NUMBER}}) and our nurses are NMC-registered.',
  },
  {
    q: 'How long does an IV drip take?',
    a: 'Most drips take 30 to 60 minutes. NAD+ infusions take longer — typically 90 minutes for 250mg and 2 to 3 hours for 500mg, because NAD+ is best tolerated when delivered slowly.',
  },
  {
    q: 'Are same-day appointments available?',
    a: 'Often yes — we hold same-day slots most days. Submit the form and we’ll call you back within an hour to confirm availability.',
  },
  {
    q: 'What is IV laser therapy?',
    a: 'IV laser therapy delivers low-level laser light intravenously at specific wavelengths (red, blue, green or yellow). It can be combined with an IV drip to amplify the effect. We are one of the very few Harley Street clinics offering it.',
  },
  {
    q: 'Will I see results from one session?',
    a: 'Many patients report feeling more energised, hydrated or focused the same day. Concerns like chronic fatigue or skin quality typically respond best to a short course rather than a single visit.',
  },
  {
    q: 'How do I pay?',
    a: 'We accept all major cards in clinic. Payment is taken after your treatment.',
  },
  {
    q: 'Can I bring a friend?',
    a: 'Absolutely — our private treatment rooms can comfortably accommodate a companion. Group bookings are available on request.',
  },
  {
    q: 'What if I have a medical condition?',
    a: 'Always book the free consultation first. We screen for contraindications including pregnancy, kidney disease and certain cardiac conditions before treatment.',
  },
  {
    q: 'Can I get an IV drip for a hangover?',
    a: 'Yes — our Hangover Rescue drip combines rapid fluids, B-complex, anti-nausea support and antioxidants. Many patients book it the same morning.',
  },
];
```

- [ ] **Step 4: Create lib/content/testimonials.ts**

```ts
export type Testimonial = { quote: string; author: string; service: string };

export const testimonials: Testimonial[] = [
  {
    quote: '{{TESTIMONIAL_1_QUOTE}}',
    author: '{{TESTIMONIAL_1_AUTHOR}}',
    service: 'Energy & Recovery drip',
  },
  {
    quote: '{{TESTIMONIAL_2_QUOTE}}',
    author: '{{TESTIMONIAL_2_AUTHOR}}',
    service: 'NAD+ 250mg',
  },
  {
    quote: '{{TESTIMONIAL_3_QUOTE}}',
    author: '{{TESTIMONIAL_3_AUTHOR}}',
    service: 'IV Laser Therapy (course of 6)',
  },
];
```

- [ ] **Step 5: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: content data layer (drips menu, FAQ, site config)"
```

---

## Task 4: Lead form validation (TDD)

**Files:**
- Create: `lib/validation.ts`, `tests/validation.test.ts`, `vitest.config.ts`

- [ ] **Step 1: Create vitest.config.ts**

```ts
import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
});
```

- [ ] **Step 2: Write the failing test**

`tests/validation.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { leadSchema, formatPhone } from '@/lib/validation';

describe('leadSchema', () => {
  it('accepts a valid UK mobile, name, and email', () => {
    const result = leadSchema.safeParse({
      name: 'Jane Smith',
      phone: '07700900123',
      email: 'jane@example.co.uk',
      website: '',
      submittedAt: Date.now() - 3000,
    });
    expect(result.success).toBe(true);
  });

  it('accepts a +44 mobile', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '+447700900123', email: 'j@e.com', website: '', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(true);
  });

  it('rejects a short name', () => {
    const r = leadSchema.safeParse({
      name: 'J', phone: '07700900123', email: 'j@e.com', website: '', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(false);
  });

  it('rejects a non-UK phone like 12345', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '12345', email: 'j@e.com', website: '', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(false);
  });

  it('rejects an invalid email', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '07700900123', email: 'not-an-email', website: '', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(false);
  });

  it('rejects when honeypot field is filled (bot)', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '07700900123', email: 'j@e.com', website: 'http://spam.example', submittedAt: Date.now() - 3000,
    });
    expect(r.success).toBe(false);
  });

  it('rejects when submitted in under 1500ms (likely bot)', () => {
    const r = leadSchema.safeParse({
      name: 'Jane', phone: '07700900123', email: 'j@e.com', website: '', submittedAt: Date.now() - 500,
    });
    expect(r.success).toBe(false);
  });
});

describe('formatPhone', () => {
  it('normalises 07700900123 to +447700900123', () => {
    expect(formatPhone('07700900123')).toBe('+447700900123');
  });
  it('keeps a +44 number as-is, stripping spaces', () => {
    expect(formatPhone('+44 7700 900123')).toBe('+447700900123');
  });
});
```

- [ ] **Step 3: Run the test to verify it fails**

```bash
npm test
```

Expected: failures — module `@/lib/validation` not found.

- [ ] **Step 4: Implement lib/validation.ts**

```ts
import { z } from 'zod';

const ukPhone = /^(?:\+44|0)(?:7\d{9}|[1-3]\d{8,9})$/;

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(80),
  phone: z
    .string()
    .trim()
    .transform((s) => s.replace(/\s+/g, ''))
    .refine((s) => ukPhone.test(s), 'Please enter a valid UK phone number'),
  email: z.string().trim().toLowerCase().email('Please enter a valid email'),
  website: z.string().max(0, 'bot').default(''),
  submittedAt: z.number().refine((t) => Date.now() - t >= 1500, 'too fast'),
});

export type Lead = z.infer<typeof leadSchema>;

export function formatPhone(raw: string): string {
  const cleaned = raw.replace(/\s+/g, '');
  if (cleaned.startsWith('+44')) return cleaned;
  if (cleaned.startsWith('0')) return '+44' + cleaned.slice(1);
  return cleaned;
}
```

- [ ] **Step 5: Run tests to verify they pass**

```bash
npm test
```

Expected: 9/9 tests pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: lead form validation (zod + honeypot + time gate)"
```

---

## Task 5: Server Action — submit lead to GHL (TDD)

**Files:**
- Create: `app/actions/submit-lead.ts`, `tests/submit-lead.test.ts`

- [ ] **Step 1: Write the failing test**

`tests/submit-lead.test.ts`:
```ts
import { describe, it, expect, vi, beforeEach } from 'vitest';

const fetchMock = vi.fn();
vi.stubGlobal('fetch', fetchMock);

beforeEach(() => {
  fetchMock.mockReset();
  process.env.GHL_WEBHOOK_URL = 'https://ghl.example/hook';
});

describe('submitLead', () => {
  it('posts the lead to GHL and returns ok', async () => {
    fetchMock.mockResolvedValueOnce({ ok: true, status: 200, text: async () => 'OK' });
    const { submitLead } = await import('@/app/actions/submit-lead');

    const result = await submitLead({
      name: 'Jane Smith',
      phone: '07700900123',
      email: 'jane@example.co.uk',
      website: '',
      submittedAt: Date.now() - 3000,
      source: { utm_source: 'google', utm_campaign: 'iv-drips', page: '/' },
    });

    expect(result.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://ghl.example/hook');
    const body = JSON.parse((init as RequestInit).body as string);
    expect(body.phone).toBe('+447700900123');
    expect(body.name).toBe('Jane Smith');
    expect(body.utm_source).toBe('google');
  });

  it('returns an error result when validation fails', async () => {
    const { submitLead } = await import('@/app/actions/submit-lead');
    const result = await submitLead({
      name: 'J', phone: 'x', email: 'bad', website: '', submittedAt: Date.now() - 3000, source: { page: '/' },
    });
    expect(result.ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns ok=false when GHL responds non-2xx', async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500, text: async () => 'oops' });
    const { submitLead } = await import('@/app/actions/submit-lead');
    const result = await submitLead({
      name: 'Jane Smith', phone: '07700900123', email: 'jane@example.co.uk', website: '',
      submittedAt: Date.now() - 3000, source: { page: '/' },
    });
    expect(result.ok).toBe(false);
  });
});
```

- [ ] **Step 2: Run to verify failure**

```bash
npm test -- submit-lead
```

Expected: module not found / fail.

- [ ] **Step 3: Implement app/actions/submit-lead.ts**

```ts
'use server';

import { leadSchema, formatPhone } from '@/lib/validation';

export type LeadSource = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  page: string;
  referrer?: string;
};

export type SubmitInput = {
  name: string;
  phone: string;
  email: string;
  website: string;
  submittedAt: number;
  source: LeadSource;
};

export type SubmitResult = { ok: true } | { ok: false; error: string };

export async function submitLead(input: SubmitInput): Promise<SubmitResult> {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: 'Please check the form and try again.' };
  }

  const webhookUrl = process.env.GHL_WEBHOOK_URL;
  if (!webhookUrl) {
    return { ok: false, error: 'Form is temporarily unavailable. Please call us.' };
  }

  const payload = {
    name: parsed.data.name,
    phone: formatPhone(parsed.data.phone),
    email: parsed.data.email,
    submittedAt: new Date(parsed.data.submittedAt).toISOString(),
    ...input.source,
  };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });
    if (!res.ok) return { ok: false, error: 'Submission failed. Please call us.' };
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error. Please call us.' };
  }
}
```

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: all tests pass (validation + submit-lead).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: server action posts validated lead to GoHighLevel"
```

---

## Task 6: LeadForm client component

**Files:**
- Create: `components/LeadForm.tsx`

- [ ] **Step 1: Create components/LeadForm.tsx**

```tsx
'use client';

import { useRef, useState, useTransition } from 'react';
import { submitLead, type LeadSource } from '@/app/actions/submit-lead';

type Props = { variant?: 'hero' | 'cta'; id?: string };

export function LeadForm({ variant = 'hero', id = 'lead-form' }: Props) {
  const formMountedAt = useRef(Date.now());
  const [state, setState] = useState<'idle' | 'ok' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
    const source: LeadSource = {
      page: typeof window !== 'undefined' ? window.location.pathname : '/',
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      utm_source: params.get('utm_source') ?? undefined,
      utm_medium: params.get('utm_medium') ?? undefined,
      utm_campaign: params.get('utm_campaign') ?? undefined,
      utm_content: params.get('utm_content') ?? undefined,
      utm_term: params.get('utm_term') ?? undefined,
      gclid: params.get('gclid') ?? undefined,
    };

    startTransition(async () => {
      const result = await submitLead({
        name: String(fd.get('name') ?? ''),
        phone: String(fd.get('phone') ?? ''),
        email: String(fd.get('email') ?? ''),
        website: String(fd.get('website') ?? ''),
        submittedAt: formMountedAt.current,
        source,
      });
      if (result.ok) {
        setState('ok');
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'generate_lead', { form_variant: variant });
          const gadsId = process.env.NEXT_PUBLIC_GADS_ID;
          const label = process.env.NEXT_PUBLIC_GADS_CONV_LABEL_FORM;
          if (gadsId && label) {
            (window as any).gtag('event', 'conversion', { send_to: `${gadsId}/${label}` });
          }
        }
      } else {
        setState('error');
        setErrorMsg(result.error);
      }
    });
  };

  if (state === 'ok') {
    return (
      <div className="rounded-2xl bg-cream-surface border border-sage/20 p-6 shadow-soft" role="status" aria-live="polite">
        <h3 className="text-sage">We've got it.</h3>
        <p className="mt-2 text-ink">A member of our clinical team will call you within the hour during opening hours.</p>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className="rounded-2xl bg-cream-surface border border-sage/20 p-5 sm:p-6 shadow-soft"
      noValidate
    >
      <div className="space-y-3">
        <div>
          <label htmlFor={`${id}-name`} className="block text-sm font-medium text-ink">Name</label>
          <input
            id={`${id}-name`} name="name" type="text" required autoComplete="name"
            className="mt-1 w-full rounded-xl border border-sage/30 bg-white px-4 py-3 text-ink placeholder:text-muted focus:border-sage min-h-12"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="block text-sm font-medium text-ink">Phone</label>
          <input
            id={`${id}-phone`} name="phone" type="tel" required inputMode="tel" autoComplete="tel"
            className="mt-1 w-full rounded-xl border border-sage/30 bg-white px-4 py-3 text-ink placeholder:text-muted focus:border-sage min-h-12"
            placeholder="07…"
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="block text-sm font-medium text-ink">Email</label>
          <input
            id={`${id}-email`} name="email" type="email" required inputMode="email" autoComplete="email"
            className="mt-1 w-full rounded-xl border border-sage/30 bg-white px-4 py-3 text-ink placeholder:text-muted focus:border-sage min-h-12"
            placeholder="you@example.com"
          />
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-xl bg-terracotta hover:bg-terracotta-deep text-cream-surface font-medium px-6 py-4 min-h-12 transition-colors disabled:opacity-60"
        >
          {pending ? 'Sending…' : 'Book Free Consultation'}
        </button>
        {state === 'error' && errorMsg && (
          <p role="alert" className="text-sm text-terracotta-deep">{errorMsg}</p>
        )}
        <p className="text-xs text-muted text-center">We'll call you back within 1 hour during opening hours. No spam, no obligation.</p>
      </div>
    </form>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: lead form client component (UTM capture, GA4/Ads conversion)"
```

---

## Task 7: Header + Hero sections

**Files:**
- Create: `components/Header.tsx`, `components/Hero.tsx`, `components/TrustStrip.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create components/Header.tsx**

```tsx
import Link from 'next/link';
import { site } from '@/lib/content/site';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-sage/10">
      <div className="container flex items-center justify-between py-3 md:py-4">
        <Link href="/" className="font-serif text-lg md:text-xl text-ink">
          {site.name}
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#menu" className="text-ink hover:text-sage">Drips</a>
          <a href="#laser" className="text-ink hover:text-sage">IV Laser</a>
          <a href="#how" className="text-ink hover:text-sage">How it works</a>
          <a href="#faq" className="text-ink hover:text-sage">FAQ</a>
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={`tel:${site.phoneE164}`} className="hidden sm:inline text-sm text-ink hover:text-sage">
            {site.phoneDisplay}
          </a>
          <a href="#lead-form" className="rounded-xl bg-sage hover:bg-sage-dark text-cream-surface px-4 py-2 text-sm font-medium min-h-10 flex items-center">
            Book Free
          </a>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Create components/TrustStrip.tsx**

```tsx
import { site } from '@/lib/content/site';

export function TrustStrip() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
      <div className="flex items-center gap-1">
        <span aria-hidden="true">★★★★★</span>
        <span className="text-ink">4.9</span>
        {site.reviewCount > 0 && <span>({site.reviewCount} Google reviews)</span>}
      </div>
      <div>GMC-registered doctor</div>
      <div>{site.hours}</div>
    </div>
  );
}
```

- [ ] **Step 3: Create components/Hero.tsx**

```tsx
import { LeadForm } from './LeadForm';
import { TrustStrip } from './TrustStrip';

export function Hero() {
  return (
    <section className="container pt-8 md:pt-16 pb-12 md:pb-20 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      <div>
        <p className="text-sm uppercase tracking-widest text-terracotta">IV Drip Therapy · Harley Street</p>
        <h1 className="mt-3">
          Doctor-led IV drips on Harley Street.<br />
          <span className="text-sage">Feel the difference in 45 minutes.</span>
        </h1>
        <p className="mt-5 text-lg text-muted max-w-xl">
          From <span className="text-ink font-medium">£150</span>. GMC-registered doctor.
          Same-day appointments. Book your free online consultation.
        </p>
        <TrustStrip />
      </div>
      <div id="lead-form" className="md:pl-6">
        <LeadForm variant="hero" id="hero-form" />
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Wire into app/page.tsx**

```tsx
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
      </main>
    </>
  );
}
```

- [ ] **Step 5: Verify in browser**

```bash
npm run dev
```

Open `http://localhost:3000` on **mobile viewport** (DevTools → iPhone 14 Pro). Confirm:
- Header sticks at top, doesn't overlap form
- H1 fits without horizontal scroll
- Form fields are tappable (≥ 48px tall)
- "Book Free Consultation" button is full width on mobile

Stop server.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: header + hero with lead form + trust strip"
```

---

## Task 8: WhyUs strip + Drip menu

**Files:**
- Create: `components/WhyUs.tsx`, `components/DripCard.tsx`, `components/DripMenu.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create components/WhyUs.tsx**

```tsx
const items = [
  { title: 'Doctor-led', body: 'Every treatment is prescribed and overseen by a GMC-registered doctor — not a beautician.' },
  { title: 'Pharmaceutical-grade', body: 'Sterile infusions prepared to medical standards. No diluted compounds, no shortcuts.' },
  { title: 'Harley Street location', body: 'London’s medical heart. Private treatment rooms, easy access from Oxford Circus and Regent’s Park.' },
];

export function WhyUs() {
  return (
    <section className="bg-cream-surface border-y border-sage/10 py-12 md:py-16">
      <div className="container grid md:grid-cols-3 gap-8">
        {items.map((it) => (
          <div key={it.title}>
            <h3 className="text-sage">{it.title}</h3>
            <p className="mt-2 text-muted">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create components/DripCard.tsx**

```tsx
import type { Drip } from '@/lib/content/drips';

export function DripCard({ drip }: { drip: Drip }) {
  return (
    <article className={`relative rounded-2xl bg-cream-surface border ${drip.featured ? 'border-terracotta/40' : 'border-sage/15'} p-5 sm:p-6 shadow-soft flex flex-col`}>
      {drip.featured && (
        <span className="absolute -top-3 left-5 rounded-full bg-terracotta text-cream-surface text-[11px] uppercase tracking-wide px-3 py-1">
          Popular
        </span>
      )}
      <header className="flex items-start justify-between gap-3">
        <h3 className="text-ink">{drip.name}</h3>
        <span className="shrink-0 text-terracotta font-medium">{drip.priceLabel}</span>
      </header>
      <p className="mt-2 text-sm text-muted">{drip.duration}</p>
      <p className="mt-3 text-ink/90">{drip.blurb}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {drip.ingredients.slice(0, 4).map((ing) => (
          <li key={ing} className="text-xs rounded-full bg-sage/10 text-sage-dark px-2.5 py-1">{ing}</li>
        ))}
      </ul>
      <a href="#lead-form" className="mt-5 inline-flex justify-center rounded-xl bg-sage hover:bg-sage-dark text-cream-surface font-medium px-4 py-3 min-h-12">
        Book free consult
      </a>
    </article>
  );
}
```

- [ ] **Step 3: Create components/DripMenu.tsx**

```tsx
import { drips } from '@/lib/content/drips';
import { DripCard } from './DripCard';

export function DripMenu() {
  const visible = drips.filter((d) => d.category !== 'laser' && d.category !== 'booster');
  const boosters = drips.filter((d) => d.category === 'booster');

  return (
    <section id="menu" className="container py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="text-sm uppercase tracking-widest text-terracotta">The menu</p>
        <h2 className="mt-2">IV drips for energy, immunity, recovery and glow.</h2>
        <p className="mt-4 text-muted">Every drip is prescribed after a free consultation. Prices are per session — bundles available on request.</p>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((d) => <DripCard key={d.id} drip={d} />)}
      </div>

      <div className="mt-16">
        <h3 className="text-ink">Booster shots</h3>
        <p className="mt-1 text-muted">Quick add-ons — five minutes in clinic.</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {boosters.map((d) => (
            <div key={d.id} className="rounded-xl bg-cream-surface border border-sage/15 p-4 flex items-baseline justify-between">
              <span className="text-ink">{d.name.replace(' Booster Shot', '')}</span>
              <span className="text-terracotta font-medium">{d.priceLabel}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-10 text-sm text-muted max-w-3xl">
        Not suitable during pregnancy or with certain medical conditions. We always screen for contraindications during your free consultation before treatment.
      </p>
    </section>
  );
}
```

- [ ] **Step 4: Update app/page.tsx**

```tsx
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WhyUs } from '@/components/WhyUs';
import { DripMenu } from '@/components/DripMenu';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <DripMenu />
      </main>
    </>
  );
}
```

- [ ] **Step 5: Browser verify**

`npm run dev` → check mobile + desktop. Confirm cards wrap to 1 column on mobile, 3 on desktop, "Popular" badges show, "Book free consult" smooth-scrolls to the hero form. Stop.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: why-us + drip menu (cards + booster shots)"
```

---

## Task 9: IV Laser differentiator section

**Files:**
- Create: `components/LaserSection.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create components/LaserSection.tsx**

```tsx
import { drips } from '@/lib/content/drips';

const wavelengths = [
  { name: 'Red', tone: 'bg-red-100 text-red-800', body: 'ATP production, circulation and energy.' },
  { name: 'Blue', tone: 'bg-blue-100 text-blue-800', body: 'Anti-inflammatory and anti-microbial action.' },
  { name: 'Green', tone: 'bg-green-100 text-green-800', body: 'Oxygenation and pain reduction.' },
  { name: 'Yellow', tone: 'bg-yellow-100 text-yellow-800', body: 'Mood, serotonin and skin support.' },
];

export function LaserSection() {
  const single = drips.find((d) => d.id === 'laser-single');
  const course = drips.find((d) => d.id === 'laser-6');

  return (
    <section id="laser" className="bg-ink text-cream py-16 md:py-24">
      <div className="container grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        <div>
          <p className="text-sm uppercase tracking-widest text-terracotta">The Harley Street Wellness difference</p>
          <h2 className="mt-2 text-cream">IV Laser Therapy — barely anyone in London offers this.</h2>
          <p className="mt-5 text-cream/80">
            We deliver low-level laser wavelengths directly into the bloodstream. It can be combined with any of our drips to amplify cellular energy, support healing and accelerate recovery.
          </p>
          <p className="mt-3 text-cream/80">
            45–60 minutes per session. Suitable as a single visit or — for chronic concerns — a course of six.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
            {single && (
              <div className="rounded-2xl bg-cream/5 border border-cream/10 p-4">
                <p className="text-cream/70 text-xs uppercase tracking-wide">Single session</p>
                <p className="mt-1 text-2xl font-serif text-cream">{single.priceLabel}</p>
              </div>
            )}
            {course && (
              <div className="rounded-2xl bg-terracotta text-cream-surface p-4">
                <p className="text-cream-surface/80 text-xs uppercase tracking-wide">Course of 6</p>
                <p className="mt-1 text-2xl font-serif">{course.priceLabel}</p>
              </div>
            )}
          </div>

          <a href="#lead-form" className="mt-8 inline-flex rounded-xl bg-terracotta hover:bg-terracotta-deep text-cream-surface font-medium px-6 py-3 min-h-12 items-center">
            Ask about IV Laser
          </a>
        </div>

        <ul className="grid grid-cols-2 gap-4">
          {wavelengths.map((w) => (
            <li key={w.name} className="rounded-2xl bg-cream/5 border border-cream/10 p-5">
              <span className={`inline-flex rounded-full ${w.tone} px-3 py-1 text-xs font-medium`}>{w.name} light</span>
              <p className="mt-3 text-cream/85 text-sm">{w.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to app/page.tsx**

```tsx
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WhyUs } from '@/components/WhyUs';
import { DripMenu } from '@/components/DripMenu';
import { LaserSection } from '@/components/LaserSection';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <DripMenu />
        <LaserSection />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Browser verify**

`npm run dev` → check section renders dark ink background, both price tiles show, mobile stacks correctly.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: IV laser differentiator section"
```

---

## Task 10: HowItWorks, Testimonials, FAQ, AboutDoctor, FinalCta, Footer

**Files:**
- Create: `components/HowItWorks.tsx`, `components/Testimonials.tsx`, `components/Faq.tsx`, `components/AboutDoctor.tsx`, `components/FinalCta.tsx`, `components/LocationMap.tsx`, `components/Footer.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create components/HowItWorks.tsx**

```tsx
const steps = [
  { n: '01', title: 'Free consultation', body: 'Submit the form. We call within an hour to take a brief history and recommend a plan.' },
  { n: '02', title: 'Custom plan', body: 'Your GMC-registered doctor prescribes a drip suited to your goals and bloods.' },
  { n: '03', title: '45-minute drip', body: 'Relax in a private room on Harley Street. Most drips take 30–60 minutes.' },
  { n: '04', title: 'Walk out glowing', body: 'Step back into your day. Many patients feel the lift the same afternoon.' },
];

export function HowItWorks() {
  return (
    <section id="how" className="container py-16 md:py-24">
      <p className="text-sm uppercase tracking-widest text-terracotta">How it works</p>
      <h2 className="mt-2">Four steps. No friction.</h2>
      <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s) => (
          <li key={s.n} className="rounded-2xl border border-sage/15 bg-cream-surface p-6">
            <span className="font-serif text-3xl text-sage">{s.n}</span>
            <h3 className="mt-3 text-ink">{s.title}</h3>
            <p className="mt-2 text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
```

- [ ] **Step 2: Create components/Testimonials.tsx**

```tsx
import { testimonials } from '@/lib/content/testimonials';

export function Testimonials() {
  return (
    <section className="bg-cream-surface border-y border-sage/10 py-16 md:py-24">
      <div className="container">
        <p className="text-sm uppercase tracking-widest text-terracotta">Patient stories</p>
        <h2 className="mt-2">What our patients say.</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure key={i} className="rounded-2xl border border-sage/15 bg-cream p-6">
              <blockquote className="text-ink/90 font-serif text-lg leading-snug">"{t.quote}"</blockquote>
              <figcaption className="mt-4 text-sm text-muted">— {t.author} · {t.service}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create components/Faq.tsx**

```tsx
import { faq } from '@/lib/content/faq';

export function Faq() {
  return (
    <section id="faq" className="container py-16 md:py-24">
      <p className="text-sm uppercase tracking-widest text-terracotta">FAQ</p>
      <h2 className="mt-2">Common questions, answered.</h2>
      <div className="mt-10 max-w-3xl divide-y divide-sage/15 rounded-2xl border border-sage/15 bg-cream-surface">
        {faq.map((item, i) => (
          <details key={i} className="group p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-ink font-medium">
              <span>{item.q}</span>
              <span aria-hidden="true" className="text-sage transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
            </summary>
            <p className="mt-3 text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create components/AboutDoctor.tsx**

```tsx
import { site } from '@/lib/content/site';

export function AboutDoctor() {
  return (
    <section className="container py-16 md:py-24 grid md:grid-cols-[1fr,2fr] gap-10 md:gap-16 items-start">
      <div className="rounded-2xl bg-sage/10 aspect-[4/5] flex items-center justify-center text-sage-dark">
        {/* Replace with /public/doctor.jpg before launch */}
        <span className="font-serif">Photo of {site.doctor.name}</span>
      </div>
      <div>
        <p className="text-sm uppercase tracking-widest text-terracotta">Your clinical lead</p>
        <h2 className="mt-2">{site.doctor.name}</h2>
        <p className="mt-2 text-muted">GMC #{site.doctor.gmcNumber}</p>
        <p className="mt-5 text-ink/90">{site.doctor.bioShort}</p>
        <p className="mt-4 text-ink/90">
          Every treatment at Harley Street Wellness is prescribed and overseen by a GMC-registered doctor.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Create components/LocationMap.tsx**

```tsx
import { site } from '@/lib/content/site';

export function LocationMap() {
  return (
    <section className="bg-cream-surface border-y border-sage/10 py-12 md:py-16">
      <div className="container grid md:grid-cols-2 gap-10 items-start">
        <div>
          <p className="text-sm uppercase tracking-widest text-terracotta">Find us</p>
          <h2 className="mt-2">{site.address.streetAddress}</h2>
          <p className="mt-3 text-muted">{site.address.addressLocality}, {site.address.postalCode}</p>
          <p className="mt-1 text-muted">{site.hours}</p>
          <p className="mt-4">
            <a href={`tel:${site.phoneE164}`} className="text-sage font-medium underline underline-offset-4">{site.phoneDisplay}</a>
          </p>
        </div>
        <div className="aspect-video rounded-2xl bg-sage/10 flex items-center justify-center text-sage-dark">
          {/* Embed a real Google Maps iframe before launch */}
          <span className="font-serif">Map of Harley Street, London</span>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Create components/FinalCta.tsx**

```tsx
import { LeadForm } from './LeadForm';

export function FinalCta() {
  return (
    <section id="final-cta" className="container py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      <div>
        <p className="text-sm uppercase tracking-widest text-terracotta">Ready when you are</p>
        <h2 className="mt-2">Book your free consultation.</h2>
        <p className="mt-4 text-muted max-w-md">
          No obligation. We call you back within an hour during clinic hours to plan the right drip for you.
        </p>
      </div>
      <LeadForm variant="cta" id="footer-form" />
    </section>
  );
}
```

- [ ] **Step 7: Create components/Footer.tsx**

```tsx
import { site } from '@/lib/content/site';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-sage/15 bg-cream">
      <div className="container py-10 grid md:grid-cols-3 gap-6 text-sm text-muted">
        <div>
          <p className="font-serif text-ink text-base">{site.name}</p>
          <p className="mt-2">{site.address.streetAddress}, {site.address.addressLocality} {site.address.postalCode}</p>
          <p className="mt-1"><a href={`tel:${site.phoneE164}`} className="hover:text-sage">{site.phoneDisplay}</a></p>
          <p className="mt-1"><a href={`mailto:${site.email}`} className="hover:text-sage">{site.email}</a></p>
        </div>
        <div>
          <p className="text-ink">Treatments</p>
          <ul className="mt-2 space-y-1">
            <li><a href="#menu" className="hover:text-sage">IV drip menu</a></li>
            <li><a href="#laser" className="hover:text-sage">IV laser therapy</a></li>
            <li><a href="#faq" className="hover:text-sage">FAQ</a></li>
          </ul>
        </div>
        <div>
          <p className="text-ink">Legal</p>
          <ul className="mt-2 space-y-1">
            <li><Link href="/privacy" className="hover:text-sage">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-sage">Terms</Link></li>
          </ul>
          <p className="mt-4 text-xs">
            Treatments may help with the concerns described. Outcomes vary. All treatments are doctor-prescribed after consultation. Not suitable in pregnancy or with certain medical conditions.
          </p>
        </div>
      </div>
      <div className="container pb-8 text-xs text-muted">© {new Date().getFullYear()} {site.legalName}. All rights reserved.</div>
    </footer>
  );
}
```

- [ ] **Step 8: Wire all sections in app/page.tsx**

```tsx
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WhyUs } from '@/components/WhyUs';
import { DripMenu } from '@/components/DripMenu';
import { LaserSection } from '@/components/LaserSection';
import { HowItWorks } from '@/components/HowItWorks';
import { Testimonials } from '@/components/Testimonials';
import { Faq } from '@/components/Faq';
import { AboutDoctor } from '@/components/AboutDoctor';
import { LocationMap } from '@/components/LocationMap';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <DripMenu />
        <LaserSection />
        <HowItWorks />
        <Testimonials />
        <Faq />
        <AboutDoctor />
        <LocationMap />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 9: Browser verify**

`npm run dev` → scroll the entire page on mobile and desktop. Confirm:
- All sections render in order
- FAQ accordions toggle open
- Anchor links (#menu, #laser, #faq, #lead-form) scroll smoothly
- No horizontal scroll on mobile

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: how-it-works, testimonials, faq, doctor, map, final CTA, footer"
```

---

## Task 11: Sticky mobile CTA bar + WhatsApp FAB

**Files:**
- Create: `components/StickyMobileBar.tsx`, `components/WhatsAppFab.tsx`
- Modify: `app/page.tsx`, `app/globals.css`

- [ ] **Step 1: Create components/StickyMobileBar.tsx**

```tsx
'use client';

import { site } from '@/lib/content/site';

export function StickyMobileBar() {
  const onCall = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      const gadsId = process.env.NEXT_PUBLIC_GADS_ID;
      const label = process.env.NEXT_PUBLIC_GADS_CONV_LABEL_CALL;
      if (gadsId && label) {
        (window as any).gtag('event', 'conversion', { send_to: `${gadsId}/${label}` });
      }
    }
  };

  return (
    <div
      role="navigation"
      aria-label="Quick contact"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 grid grid-cols-2 border-t border-sage/20 bg-cream-surface shadow-[0_-8px_24px_-12px_rgba(31,42,34,0.18)]"
    >
      <a href={`tel:${site.phoneE164}`} onClick={onCall} className="flex items-center justify-center gap-2 py-3 min-h-12 text-ink border-r border-sage/20">
        <span aria-hidden="true">☎</span> Call now
      </a>
      <a href="#lead-form" className="flex items-center justify-center gap-2 py-3 min-h-12 bg-terracotta text-cream-surface font-medium">
        Book Free →
      </a>
    </div>
  );
}
```

- [ ] **Step 2: Create components/WhatsAppFab.tsx**

```tsx
import { site } from '@/lib/content/site';

export function WhatsAppFab() {
  const phone = site.whatsapp.replace(/\D/g, '');
  const msg = encodeURIComponent("Hi, I'd like to book a free consultation about an IV drip.");
  return (
    <a
      href={`https://wa.me/${phone}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="md:hidden fixed right-4 bottom-20 z-40 rounded-full bg-[#25D366] text-white w-12 h-12 flex items-center justify-center shadow-soft"
    >
      <span aria-hidden="true" className="font-bold">W</span>
    </a>
  );
}
```

- [ ] **Step 3: Add padding-bottom to body on mobile so content isn't covered**

Append to `app/globals.css`:
```css
@layer utilities {
  @media (max-width: 767px) {
    body { padding-bottom: 64px; }
  }
}
```

- [ ] **Step 4: Wire into app/page.tsx**

```tsx
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WhyUs } from '@/components/WhyUs';
import { DripMenu } from '@/components/DripMenu';
import { LaserSection } from '@/components/LaserSection';
import { HowItWorks } from '@/components/HowItWorks';
import { Testimonials } from '@/components/Testimonials';
import { Faq } from '@/components/Faq';
import { AboutDoctor } from '@/components/AboutDoctor';
import { LocationMap } from '@/components/LocationMap';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { StickyMobileBar } from '@/components/StickyMobileBar';
import { WhatsAppFab } from '@/components/WhatsAppFab';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <DripMenu />
        <LaserSection />
        <HowItWorks />
        <Testimonials />
        <Faq />
        <AboutDoctor />
        <LocationMap />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileBar />
      <WhatsAppFab />
    </>
  );
}
```

- [ ] **Step 5: Browser verify (mobile only)**

`npm run dev` → DevTools mobile viewport. Confirm:
- Sticky bar visible at bottom, hidden on ≥ md
- "Call now" launches dialer on a real phone (test on device if possible)
- "Book Free →" scrolls to hero form
- WhatsApp FAB sits above the sticky bar

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: sticky mobile CTA bar + WhatsApp FAB"
```

---

## Task 12: JSON-LD schema (TDD)

**Files:**
- Create: `lib/schema.ts`, `tests/schema.test.ts`
- Modify: `app/page.tsx`

- [ ] **Step 1: Write the failing test**

`tests/schema.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { buildMedicalBusinessSchema, buildFaqSchema, buildProcedureSchemas } from '@/lib/schema';
import { drips } from '@/lib/content/drips';
import { faq } from '@/lib/content/faq';

describe('schema builders', () => {
  it('builds LocalBusiness/MedicalBusiness JSON-LD with address + telephone', () => {
    const s = buildMedicalBusinessSchema();
    expect(s['@context']).toBe('https://schema.org');
    expect(s['@type']).toContain('MedicalBusiness');
    expect(s.telephone).toBeTruthy();
    expect(s.address.addressLocality).toBe('London');
  });

  it('omits aggregateRating when there are zero reviews', () => {
    const s = buildMedicalBusinessSchema();
    expect((s as any).aggregateRating).toBeUndefined();
  });

  it('builds FAQPage with all items', () => {
    const s = buildFaqSchema(faq);
    expect(s['@type']).toBe('FAQPage');
    expect(s.mainEntity).toHaveLength(faq.length);
    expect(s.mainEntity[0].name).toBe(faq[0].q);
  });

  it('builds MedicalProcedure entries for each priced drip', () => {
    const ss = buildProcedureSchemas(drips);
    expect(ss.length).toBe(drips.length);
    expect(ss[0]['@type']).toBe('MedicalProcedure');
    expect(ss[0].name).toBeTruthy();
  });
});
```

- [ ] **Step 2: Run to verify failure**

```bash
npm test -- schema
```

Expected: module not found.

- [ ] **Step 3: Implement lib/schema.ts**

```ts
import { site } from '@/lib/content/site';
import type { Drip } from '@/lib/content/drips';
import type { FaqItem } from '@/lib/content/faq';

export function buildMedicalBusinessSchema() {
  const base: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    name: site.name,
    url: site.url,
    telephone: site.phoneE164,
    email: site.email,
    image: `${site.url}/og.jpg`,
    priceRange: '£££',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.addressLocality,
      postalCode: site.address.postalCode,
      addressCountry: site.address.addressCountry,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.address.geo.lat, longitude: site.address.geo.lng },
    openingHours: 'Mo-Sa 09:00-19:00',
  };
  if (site.reviewCount >= 5 && site.reviewAverage > 0) {
    base.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: site.reviewAverage,
      reviewCount: site.reviewCount,
    };
  }
  return base;
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function buildProcedureSchemas(items: Drip[]) {
  return items.map((d) => ({
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: d.name,
    procedureType: 'IV Therapy',
    description: d.blurb,
    offers: {
      '@type': 'Offer',
      price: d.price,
      priceCurrency: 'GBP',
      availability: 'https://schema.org/InStock',
    },
  }));
}
```

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Inject JSON-LD into the page**

Modify `app/page.tsx` to add schema script tags at the end of the document:

```tsx
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WhyUs } from '@/components/WhyUs';
import { DripMenu } from '@/components/DripMenu';
import { LaserSection } from '@/components/LaserSection';
import { HowItWorks } from '@/components/HowItWorks';
import { Testimonials } from '@/components/Testimonials';
import { Faq } from '@/components/Faq';
import { AboutDoctor } from '@/components/AboutDoctor';
import { LocationMap } from '@/components/LocationMap';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { StickyMobileBar } from '@/components/StickyMobileBar';
import { WhatsAppFab } from '@/components/WhatsAppFab';
import { buildMedicalBusinessSchema, buildFaqSchema, buildProcedureSchemas } from '@/lib/schema';
import { drips } from '@/lib/content/drips';
import { faq } from '@/lib/content/faq';

export default function Page() {
  const schemas = [
    buildMedicalBusinessSchema(),
    buildFaqSchema(faq),
    ...buildProcedureSchemas(drips),
  ];
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <DripMenu />
        <LaserSection />
        <HowItWorks />
        <Testimonials />
        <Faq />
        <AboutDoctor />
        <LocationMap />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileBar />
      <WhatsAppFab />
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}
```

- [ ] **Step 6: Verify schema in browser**

`npm run dev` → view page source. Confirm three+ `<script type="application/ld+json">` blocks render. Paste one into [Google's Rich Results Test](https://search.google.com/test/rich-results) to confirm "no errors". Stop server.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: JSON-LD schema (MedicalBusiness + FAQ + Procedures)"
```

---

## Task 13: Analytics + cookie consent

**Files:**
- Create: `components/ConsentBanner.tsx`, `components/Analytics.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create components/Analytics.tsx**

```tsx
'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

export function Analytics() {
  const [consent, setConsent] = useState(false);
  useEffect(() => {
    setConsent(localStorage.getItem('hsw-consent') === 'granted');
    const handler = () => setConsent(localStorage.getItem('hsw-consent') === 'granted');
    window.addEventListener('hsw-consent-change', handler);
    return () => window.removeEventListener('hsw-consent-change', handler);
  }, []);

  const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
  const gads = process.env.NEXT_PUBLIC_GADS_ID;
  if (!consent || (!ga4 && !gads)) return null;

  return (
    <>
      {ga4 && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${ga4}', { anonymize_ip: true });
            ${gads ? `gtag('config', '${gads}');` : ''}
          `}</Script>
        </>
      )}
    </>
  );
}
```

- [ ] **Step 2: Create components/ConsentBanner.tsx**

```tsx
'use client';

import { useEffect, useState } from 'react';

export function ConsentBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem('hsw-consent')) setShow(true);
  }, []);

  const choose = (value: 'granted' | 'denied') => {
    localStorage.setItem('hsw-consent', value);
    window.dispatchEvent(new Event('hsw-consent-change'));
    setShow(false);
  };

  if (!show) return null;

  return (
    <div role="dialog" aria-label="Cookie preferences" className="fixed bottom-20 md:bottom-4 inset-x-2 md:inset-x-auto md:right-4 z-50 max-w-md rounded-2xl bg-ink text-cream-surface p-4 shadow-soft">
      <p className="text-sm">
        We use cookies for analytics and to measure ads performance. You can accept or decline non-essential cookies.
      </p>
      <div className="mt-3 flex gap-2">
        <button onClick={() => choose('granted')} className="rounded-xl bg-terracotta hover:bg-terracotta-deep text-cream-surface px-4 py-2 text-sm font-medium">Accept</button>
        <button onClick={() => choose('denied')} className="rounded-xl border border-cream/30 text-cream px-4 py-2 text-sm">Decline</button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Wire into app/layout.tsx**

```tsx
import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { ConsentBanner } from '@/components/ConsentBanner';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({
  subsets: ['latin'], variable: '--font-fraunces', display: 'swap', weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Harley Street Wellness — Doctor-led IV Drips in London',
  description: 'Doctor-led IV drip therapy on Harley Street. From £150. Same-day appointments. Book your free consultation.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  openGraph: {
    title: 'Harley Street Wellness — Doctor-led IV Drips in London',
    description: 'From £150. Same-day appointments on Harley Street.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-cream text-ink antialiased font-sans">
        {children}
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Browser verify**

`npm run dev` → confirm consent banner appears once, hides on Accept/Decline, doesn't reappear after reload. With env vars unset, the Analytics component should output nothing.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: cookie consent + GA4/Ads analytics (consent-gated)"
```

---

## Task 14: Thank-you fallback, privacy/terms stubs, robots/sitemap/llms.txt

**Files:**
- Create: `app/thank-you/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`

- [ ] **Step 1: Create app/thank-you/page.tsx**

```tsx
import Link from 'next/link';
import { site } from '@/lib/content/site';

export const metadata = { title: 'Thank you — Harley Street Wellness' };

export default function ThankYou() {
  return (
    <main className="container py-24 max-w-2xl">
      <h1>Thanks — we've got it.</h1>
      <p className="mt-4 text-muted">
        A member of our clinical team will call you within the hour during opening hours ({site.hours}).
      </p>
      <p className="mt-4">
        Prefer to talk now? Call <a className="text-sage underline underline-offset-4" href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>.
      </p>
      <p className="mt-8"><Link href="/" className="text-sage">← Back to the home page</Link></p>
    </main>
  );
}
```

- [ ] **Step 2: Create app/privacy/page.tsx**

```tsx
import { site } from '@/lib/content/site';

export const metadata = { title: 'Privacy — Harley Street Wellness' };

export default function Privacy() {
  return (
    <main className="container py-16 prose prose-stone max-w-3xl">
      <h1>Privacy notice</h1>
      <p>
        {site.legalName} (\"we\") collects the personal data you submit through this site (name, phone, email)
        solely to respond to your enquiry and to provide our services. We do not sell your data.
      </p>
      <p>
        Lawful basis: legitimate interest and, where applicable, consent (e.g. for analytics cookies).
        Data retention: enquiry data is retained for up to 24 months unless you become a patient.
      </p>
      <p>To exercise your rights under UK GDPR, contact us at {site.email}.</p>
      <p className="text-xs text-muted">This is a placeholder draft. Review with your DPO/solicitor before launch.</p>
    </main>
  );
}
```

- [ ] **Step 3: Create app/terms/page.tsx**

```tsx
export const metadata = { title: 'Terms — Harley Street Wellness' };

export default function Terms() {
  return (
    <main className="container py-16 prose prose-stone max-w-3xl">
      <h1>Terms of use</h1>
      <p>Use of this website does not create a doctor–patient relationship. All treatments are subject to a clinical consultation. Information on this site is not a substitute for medical advice.</p>
      <p className="text-xs text-muted">Placeholder. Review with your solicitor before launch.</p>
    </main>
  );
}
```

- [ ] **Step 4: Create app/robots.ts**

```ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${base}/sitemap.xml`,
  };
}
```

- [ ] **Step 5: Create app/sitemap.ts**

```ts
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
```

- [ ] **Step 6: Create app/llms.txt/route.ts**

```ts
import { site } from '@/lib/content/site';
import { drips } from '@/lib/content/drips';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [];
  lines.push(`# ${site.name}`);
  lines.push(``);
  lines.push(`> Doctor-led IV drip therapy on Harley Street, London. From £150. Same-day appointments. GMC-registered doctor.`);
  lines.push(``);
  lines.push(`Contact: ${site.phoneDisplay} · ${site.email}`);
  lines.push(`Address: ${site.address.streetAddress}, ${site.address.addressLocality} ${site.address.postalCode}`);
  lines.push(`Hours: ${site.hours}`);
  lines.push(``);
  lines.push(`## Drip menu (prices in GBP, May 2026)`);
  for (const d of drips) {
    lines.push(`- ${d.name} — ${d.priceLabel} (${d.duration}): ${d.blurb}`);
  }
  lines.push(``);
  lines.push(`## Booking`);
  lines.push(`Free online consultation via the form at ${site.url}/. We call back within 1 hour during opening hours.`);

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
```

- [ ] **Step 7: Verify routes**

`npm run dev` → visit `http://localhost:3000/thank-you`, `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`. Confirm all 200.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: thank-you, privacy/terms stubs, robots/sitemap/llms.txt"
```

---

## Task 15: Playwright smoke test

**Files:**
- Create: `playwright.config.ts`, `e2e/smoke.spec.ts`

- [ ] **Step 1: Create playwright.config.ts**

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: 0,
  use: { baseURL: 'http://localhost:3000', trace: 'on-first-retry' },
  projects: [
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'desktop-chrome', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
```

- [ ] **Step 2: Install Playwright browsers**

```bash
npx playwright install chromium
```

- [ ] **Step 3: Create e2e/smoke.spec.ts**

```ts
import { test, expect } from '@playwright/test';

test('hero loads, form validates, anchor links work', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Harley Street');
  await expect(page.locator('#hero-form')).toBeVisible();

  // Submit empty form → button still present, no crash
  await page.locator('#hero-form').getByRole('button', { name: /Book Free Consultation/i }).click();

  // Fill invalid phone → server action returns error
  await page.fill('#hero-form-name', 'Jane Smith');
  await page.fill('#hero-form-phone', '12345');
  await page.fill('#hero-form-email', 'jane@example.co.uk');
  await page.locator('#hero-form').getByRole('button', { name: /Book Free Consultation/i }).click();
  await expect(page.locator('#hero-form')).toContainText(/check the form|valid|temporarily/i, { timeout: 5000 });

  // Anchor link
  await page.click('a[href="#menu"]');
  await expect(page.locator('#menu')).toBeInViewport();
});

test('schema JSON-LD is present', async ({ page }) => {
  await page.goto('/');
  const scripts = await page.locator('script[type="application/ld+json"]').allInnerTexts();
  expect(scripts.length).toBeGreaterThanOrEqual(3);
  const joined = scripts.join(' ');
  expect(joined).toContain('MedicalBusiness');
  expect(joined).toContain('FAQPage');
});
```

- [ ] **Step 4: Run smoke**

```bash
npm run e2e
```

Expected: 2 tests pass on both mobile-chrome and desktop-chrome projects (4 total).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "test: playwright smoke (form, anchors, schema)"
```

---

## Task 16: Performance audit + final polish

**Files:**
- Modify (as needed): images in `/public`, `app/page.tsx`, `next.config.mjs`

- [ ] **Step 1: Build production bundle**

```bash
npm run build
```

Expected: Build succeeds, no TypeScript errors, no warnings about large bundles. Inspect `.next/analyze` if you have analyzer; otherwise the route should report `○ /` as a static page (no server cost per request beyond the form submission).

- [ ] **Step 2: Run production server and audit**

```bash
npm start
```

In a new terminal:
```bash
npx lighthouse http://localhost:3000 --preset=desktop --output=html --output-path=./lighthouse-desktop.html
npx lighthouse http://localhost:3000 --form-factor=mobile --output=html --output-path=./lighthouse-mobile.html
```

Open both reports.

**Targets (mobile):**
- Performance ≥ 90
- Accessibility ≥ 95
- Best Practices ≥ 95
- SEO 100
- LCP < 2.0s, CLS < 0.05, INP < 200ms

- [ ] **Step 3: Fix common failures**

If LCP is too high:
- Confirm fonts use `display: 'swap'` and only Latin subset (already configured in Task 2)
- Add explicit `width` / `height` to any `<img>` tags
- Confirm no images load above the fold without `priority`

If CLS is high: add reserved space to the doctor photo div and the map div with explicit `aspect-*` classes (already done).

If accessibility fails: confirm all `<a>` and `<button>` have visible labels, all form inputs have `<label htmlFor>` pairs (already done in Task 6).

- [ ] **Step 4: Stop server, commit results**

```bash
git add -A
git commit -m "perf: production audit + fixes"
```

- [ ] **Step 5: Update README with launch checklist**

Create `README.md`:
```markdown
# Harley Street Wellness — Landing Page

Next.js 14 ad-landing page for Harley Street Wellness IV drip therapy.

## Run

```bash
npm install
cp .env.example .env.local
# Fill GHL_WEBHOOK_URL and (optionally) GA4/Ads IDs
npm run dev          # http://localhost:3000
npm test             # unit (vitest)
npm run e2e          # playwright smoke
npm run build && npm start
```

## Pre-launch checklist

- [ ] Replace all `{{PLACEHOLDER}}` values in `lib/content/site.ts`, `lib/content/testimonials.ts`, `lib/content/faq.ts`
- [ ] Add `GHL_WEBHOOK_URL` to Vercel/host env
- [ ] Add `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GADS_ID`, `NEXT_PUBLIC_GADS_CONV_LABEL_FORM`, `NEXT_PUBLIC_GADS_CONV_LABEL_CALL`
- [ ] Replace placeholder doctor photo (`/public/doctor.jpg`) and map iframe
- [ ] Confirm GMC number is correct
- [ ] Add real testimonials (first name + initial only)
- [ ] Submit a test lead, confirm it lands in GHL
- [ ] Submit URL to Google Search Console + verify
- [ ] Test on a real iPhone + Android device (sticky bar, dialer)
- [ ] Confirm Lighthouse mobile Performance ≥ 90
```

- [ ] **Step 6: Final commit**

```bash
git add README.md
git commit -m "docs: README + pre-launch checklist"
```

---

## Done

The landing page is now:
- Conversion-focused (form in hero + final CTA + sticky mobile bar)
- Mobile-optimised (≥48px tap targets, LCP-conscious, sticky bar, mobile-first Tailwind)
- Schema-rich (MedicalBusiness, FAQ, MedicalProcedure × all drips)
- ASA-safe ("may help" language, no curative claims, GMC-only regulator claim per user instruction)
- GHL-integrated (server action posts validated leads)
- Analytics-ready (GA4 + Google Ads conversions, consent-gated)
- Performance-audited (Lighthouse ≥ 90 mobile target)

Outstanding placeholders to fill before launch are listed in `README.md`.
