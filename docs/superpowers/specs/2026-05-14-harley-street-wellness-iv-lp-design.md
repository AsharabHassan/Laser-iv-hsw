# Harley Street Wellness — IV Drips Landing Page (Design Spec)

**Date:** 2026-05-14
**Status:** Approved by user (design); pending plan
**Owner:** faisalchaudhry000001@gmail.com
**Purpose:** Build a conversion-focused, mobile-optimised landing page for **Harley Street Wellness** to receive **Google Search Ads** traffic on IV-drip keywords. Primary KPI: free-consultation form submissions to GoHighLevel CRM.

---

## 1. Strategic positioning

**Lead service on the page:** IV drip menu (matches Google Ads keyword intent).
**Differentiator:** IV laser therapy (red / blue / green / yellow) — featured mid-page, almost no UK competitor offers it.
**CTA:** "Book Free Online Consultation" — form: name, phone, email only. Posts to GoHighLevel.
**Brand voice:** Premium-but-accessible Harley Street. Wellness-modern (sage / cream / terracotta), soft sans-serif. Doctor-led trust signals, ASA-safe copy.
**Why this strategy:** Running IV-drip-keyword ads to an IV-laser-only LP would cause Google Ads keyword-LP mismatch → poor Quality Score → 2–4× higher CPC and lower conversion. Leading with drips preserves QS; the laser-therapy block delivers the brand differentiation from the Optimal Health Lounge inspiration without sacrificing ad performance.

## 2. Target market & competitive context (May 2026)

| Tier | Price band | Examples |
|---|---|---|
| Budget chain | £150–£250 | Get A Drip |
| Mid-market London | £150–£350 | LondonCryo, Optimise Health, MDC |
| **Harley Street premium (our tier)** | **£175–£450** | London General Practice, Harley Street Skin Clinic, UKALM, Vita Drip |
| Luxury / hospital-grade | £390–£700+ | Future Care Medical, REVIV Harrods |

Three competitive patterns shaping the design:
1. Most Harley Street competitors hide pricing — "book free consultation" is the category-standard CTA.
2. Trust signals that recur: named GMC-registered doctor, years of practice, patient count, "doctor-led."
3. Free consultation is table stakes. We win on (a) the IV laser USP, (b) transparent "from £" pricing anchors, (c) speed ("call you back within 1 hour", same-day appointments).

## 3. Service menu & pricing

| Drip / Service | Price | Tier |
|---|---:|---|
| Hydration Boost | £150 | Entry |
| Energy & Recovery | £195 | Mid |
| Immunity Defence | £225 | Premium |
| Myers' Cocktail | £245 | Premium |
| Beauty & Glow (glutathione) | £275 | Premium |
| Hangover Rescue | £245 | Premium |
| Athletic Performance | £275 | Premium |
| Fat Burn / Slim | £275 | Premium |
| NAD+ 250mg | £350 | Premium |
| NAD+ 500mg | £595 | Luxury |
| Bespoke / Personalised IV | From £350 | Consult |
| **IV Laser Therapy** (single session) | **£295** | Differentiator |
| **IV Laser Therapy** (course of 6) | **£1,495** | Differentiator |
| Booster shot — B12 / Vit D / Biotin | £45 | Upsell |
| Booster shot — Glutathione | £75 | Upsell |

Bundle messaging (priced at consult): drip + laser combo session; monthly wellness membership.

## 4. Google Ads keyword strategy

| Theme | Sample keywords | Use |
|---|---|---|
| Core head | iv drip london, vitamin drip london, iv therapy london | Exact + phrase |
| Geo-premium | iv drip harley street, harley street vitamin drip | Exact, high QS |
| Service-specific | nad iv therapy london, glutathione drip london, myers cocktail london | Phrase + exact |
| Transactional | hangover drip london | Phrase, weekends/holidays |
| Beauty | beauty drip london, skin glow iv london | Phrase |
| Near-me | iv drip near me, vitamin drip near me | Geo-fence to W1 + 5mi |
| Branded defence | competitor brand names | Optional later |

**Day-1 negatives:** free, diy, kit, home, at home, buy, for sale, amazon.

Copy on the LP includes each head-keyword phrase in H1/H2/body so QS and AI-search citability are strong.

## 5. Page architecture (top → bottom)

1. **Sticky header** — logo, nav (Drips · Laser · Pricing · About · FAQ), tel link, "Book Free →" button
2. **Hero**
   - H1: "Doctor-led IV drips on Harley Street. Feel the difference in 45 minutes."
   - Sub: "From £150. GMC-registered doctor. Same-day appointments available."
   - Lead form (Name, Phone, Email) — primary conversion surface
   - Below form: "We'll call you back within 1 hour"
   - Trust strip: ⭐⭐⭐⭐⭐ Google rating ({{REVIEW_COUNT}} reviews) · GMC · Trustpilot
3. **"Why us" 3-up strip** — Doctor-led / Pharma-grade / Harley Street location
4. **Drip menu** — card grid, filter chips by category (Energy · Immunity · Beauty · Recovery · NAD+ · Bespoke). Each card lists name, key benefit, "from £X" price, and a "Book free consult" CTA that smooth-scrolls to the form.
5. **🌟 The Harley Street Wellness Difference — IV Laser Therapy block** — full-width feature section explaining red/blue/green/yellow laser wavelengths, who it's for, before-and-after, and book CTA. This is the brand moat.
6. **How it works** — 4 steps: Free consult → Custom plan → 45-min drip → Walk out glowing
7. **Social proof** — 3 testimonials (placeholder until real); optional doctor-quote
8. **FAQ accordion** — 10–12 Qs marked up with `FAQPage` schema. Targets featured snippet + AI Overviews / Perplexity citations.
9. **About the doctor** — Dr. {{DOCTOR_NAME}}, GMC #{{GMC_NUMBER}}, credentials, photo
10. **Final CTA banner** — repeats lead form
11. **Map + address + phone** — `LocalBusiness` schema
12. **Footer** — legal, ASA-safe disclaimers, privacy, terms

**Mobile-only addition:** sticky bottom bar — left half `tel:` link ("Call ☎"), right half "Book Free →" that scrolls to hero form. Hidden ≥ md breakpoint.

**Optional:** floating WhatsApp button (bottom-right on mobile) as third escape hatch.

## 6. Conversion mechanics

- **Two form placements** — hero + final banner. Both submit to the same GHL inbound webhook.
- **Sticky mobile bottom bar** fires (a) Google Ads call conversion on `tel:` click, (b) form-scroll on "Book Free".
- **Form fields:** Name (required, ≥2 chars), Phone (required, UK validation: `^(\+44|0)7\d{9}$` plus landline fallback), Email (required, basic regex). No drip selector — friction kills cold-traffic conversion.
- **Below-form micro-copy:** "We'll call you back within 1 hour during clinic hours. No spam, no obligation."
- **Honeypot field** (hidden `website` input) + simple time-to-submit check ≥ 1.5s. Optional reCAPTCHA v3 if spam volume warrants it post-launch.
- **GA4 + Google Ads conversion tag** fires on (a) form submit success, (b) `tel:` click.
- **Thank-you state:** in-page swap (not redirect — preserves UTMs in GHL). Copy: "We've got it — Dr. {{DOCTOR_NAME}} or the team will call you within the hour." WhatsApp deeplink button as backup channel.
- **Error state:** if GHL webhook fails, fall back to a mailto link and surface "We had a hiccup — please call us on {{PHONE}}".

## 7. Mobile optimisation requirements

- Mobile-first Tailwind: default styles target ≤ 640px, scale up.
- Hero on mobile collapses to: H1 → 1-line sub → form → trust strip. No carousel, no autoplay video.
- Form inputs use `inputmode="tel"`, `type="email"`, `autocomplete` attributes for fast mobile keyboards + autofill.
- Tap targets ≥ 48×48px (WCAG AA).
- **Performance budgets:**
  - LCP < 2.0s on 4G (inline critical CSS, lazy-load below-fold imagery, single woff2 font subset, no third-party JS in `<head>`)
  - CLS < 0.05 (explicit width/height on every image, reserved space for sticky elements)
  - INP < 200ms (avoid unnecessary client hydration; `'use client'` only where needed — primarily the form)
- All images: WebP/AVIF with width/height attrs, `loading="lazy"` below fold.

## 8. Trust & compliance (UK / ASA)

- **Use GMC-registered doctor claim** — name the doctor + GMC number on page. (User confirmed GMC yes, CQC no.)
- **Do not claim CQC registration** anywhere on the page.
- Use ASA-compliant wording for benefits: "may help with…", "can support…" — no curative claims.
- All testimonials marked with first name + initial; real reviews only (no fabrication — violates Google structured-data + ASA rules).
- `AggregateRating` schema only emitted when {{REVIEW_COUNT}} ≥ 5 real reviews exist; otherwise omitted.
- Footer: privacy policy, terms, cookie banner (UK GDPR — analytics/marketing cookies require opt-in consent for GA4 + Google Ads tags).
- Page contains a clearly visible "Not suitable for [contraindications]" line near the menu and a "Always book a consultation first" note.

## 9. Visual design system

**Palette (sage / cream / terracotta wellness-modern):**
- Primary sage: `#5C7A6B` (deep botanical green for CTAs, accents)
- Sage light: `#A8C0AE` (subtle backgrounds, dividers)
- Cream base: `#F7F3EC` (page background)
- Off-white surface: `#FFFEFB` (cards)
- Terracotta accent: `#C97755` (highlights, IV laser block, "from £" labels)
- Terracotta deep: `#8E4F3A` (hover states)
- Ink: `#1F2A22` (body text)
- Muted: `#6B7268` (secondary text)

**Type:**
- Headlines: `Fraunces` (display serif, 500/600) OR `Söhne` substitute / Tailwind `font-serif` mapped to a wellness serif — to be picked in implementation
- Body: `Inter` (variable, 400/500) — fast, ubiquitous, free
- All from `next/font/google` self-hosted for performance

**Layout & motion:**
- Generous white space, max content width ~ 1180px, single column on mobile.
- Subtle entrance animations on scroll (fade + 8px translate) — `prefers-reduced-motion` respected.
- Rounded-2xl cards, soft shadow, hairline border.

## 10. Technical stack

- **Framework:** Next.js 14 App Router, TypeScript, Tailwind CSS, shadcn-style component patterns
- **Hosting:** Vercel (or any Node host). Single page at `/`. Optional sub-routes for `/privacy`, `/terms`, `/thank-you` (server-rendered, no JS) for nav fallback.
- **Form handler:** Next.js Server Action → server-side POST to GoHighLevel inbound webhook URL stored in env `GHL_WEBHOOK_URL`. Returns success/error to client; client swaps to thank-you state in-place.
- **Analytics:** GA4 + Google Ads conversion linker, loaded after consent.
- **Cookie consent:** lightweight banner (e.g. CookieConsent OSS) gating GA4/Ads.
- **Schema:** `MedicalBusiness` + `LocalBusiness` (address {{HARLEY_ADDRESS}}) + one `MedicalProcedure` per drip + `FAQPage` + conditional `AggregateRating`.
- **AI-search:** `/llms.txt` with key Q&A and the address/phone.
- **Sitemap + robots:** auto-generated.

## 11. Placeholders to fill before launch

```
{{DOCTOR_NAME}}      e.g. Dr. Sarah Khan
{{GMC_NUMBER}}       e.g. 1234567
{{HARLEY_ADDRESS}}   full UK postal address on/near Harley Street
{{PHONE}}            UK phone in E.164 + display formats
{{EMAIL}}            clinic email
{{GHL_WEBHOOK_URL}}  GoHighLevel inbound webhook (env var)
{{WHATSAPP_NUMBER}}  optional, for click-to-chat
{{REVIEW_COUNT}}     real Google review count, omit AggregateRating until ≥ 5
{{GA4_ID}}, {{GADS_ID}}, {{GADS_CONV_LABEL_FORM}}, {{GADS_CONV_LABEL_CALL}}
```

## 12. Out of scope (explicitly not in this build)

- Multi-page site (about, blog, individual drip pages) — single LP only for ads
- Online payments / e-commerce
- Multi-language / i18n
- Customer account / login
- Backend CRM (GHL is the CRM)
- A/B testing framework (can be added post-launch via Vercel feature flags or Google Optimize successor)

## 13. Success criteria

- Lighthouse mobile Performance ≥ 90, Accessibility ≥ 95, Best-Practices ≥ 95, SEO 100.
- Real-device LCP < 2.0s on Moto G4-class 4G profile.
- Form submission posts a complete lead payload (name, phone, email, UTMs, page URL, timestamp) to GHL and renders thank-you state.
- Google Ads conversion fires on form submit and on `tel:` click.
- Schema validates in Google Rich Results Test with no errors.
- All ASA-sensitive copy is named-claim-free (no "cures", "guarantees", "100%").

---

## Self-review checklist
- [x] No placeholders left ambiguous (all marked with `{{}}`)
- [x] Pricing internally consistent with §3 and referenced in copy as "from £150"
- [x] CQC mention removed throughout (per user)
- [x] Scope tight for single implementation plan
- [x] Mobile + conversion requirements measurable
