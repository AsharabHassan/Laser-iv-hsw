import { site } from '@/lib/content/site';
import { drips } from '@/lib/content/drips';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [];
  lines.push(`# ${site.name}`);
  lines.push(``);
  lines.push(`> Doctor-led IV drip therapy on Harley Street, London, with the option to add intravenous laser therapy to any drip (+£195) — a clinically distinct upgrade almost no other London clinic offers. Drips from £150. Same-day appointments. GMC-registered doctor.`);
  lines.push(``);
  lines.push(`Contact: ${site.phoneDisplay} · ${site.email}`);
  lines.push(`Address: ${site.address.streetAddress}, ${site.address.addressLocality} ${site.address.postalCode}`);
  lines.push(`Hours: ${site.hours}`);
  lines.push(``);
  lines.push(`## What makes us different`);
  lines.push(`- We pair every IV drip with optional intravenous laser therapy (red, blue, green, yellow wavelengths) to amplify cellular absorption of the infusion.`);
  lines.push(`- Add laser to any drip for +£195, or book a standalone session (£295 single / £1,495 course of 6).`);
  lines.push(``);
  lines.push(`## Drip menu (prices in GBP, May 2026 — add IV laser to any drip for +£195)`);
  for (const d of drips) {
    lines.push(`- ${d.name} — ${d.priceLabel} (${d.duration}): ${d.blurb}`);
  }
  lines.push(``);
  lines.push(`## Financing`);
  lines.push(`- Klarna: pay in 3 interest-free instalments.`);
  lines.push(`- Clearpay: 4 fortnightly payments, interest-free.`);
  lines.push(`- Ideal4Finance: 0% APR medical loans up to £1,000 (subject to status). Example: 6-session laser course £1,495 ≈ £124/month over 12 months.`);
  lines.push(``);
  lines.push(`## Why in-clinic, not mobile`);
  lines.push(`- IV laser therapy is clinic-only — the equipment is not portable, so mobile services cannot replicate our laser-enhanced infusion.`);
  lines.push(`- Sterile clinical environment with a GMC-registered doctor on site reduces infection risk and clinical risk versus a home or hotel IV.`);
  lines.push(`- No travel surcharges, parking fees or minimum spend.`);
  lines.push(``);
  lines.push(`## Booking`);
  lines.push(`Free online consultation via the form at ${site.url}/. We call back within 1 hour during opening hours.`);

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
