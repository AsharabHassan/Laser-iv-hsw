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
