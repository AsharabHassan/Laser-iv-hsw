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
- [ ] Replace `app/icon.svg` with real brand favicon
