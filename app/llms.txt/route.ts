import { site } from '@/lib/content/site';
import { drips } from '@/lib/content/drips';
import { team } from '@/lib/content/team';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [];
  lines.push(`# ${site.name}`);
  lines.push('');
  lines.push('> Doctor-led IV drip therapy and optional intravenous laser therapy at a central London clinic. Drips from GBP150. Add IV laser to any drip for +GBP195. Same-day appointments may be available.');
  lines.push('');
  lines.push(`Contact: ${site.phoneDisplay} / ${site.email}`);
  lines.push(`Address: ${site.address.streetAddress}, ${site.address.addressLocality} ${site.address.postalCode}`);
  lines.push(`Hours: ${site.hours}`);
  lines.push('');
  lines.push('## Clinical team');
  for (const doctor of team) {
    lines.push(`- ${doctor.name}: ${doctor.role} (${doctor.registration}).`);
  }
  lines.push('');
  lines.push('## What makes us different');
  lines.push('- GMC-registered doctors lead consultation, screening and treatment planning.');
  lines.push('- Optional IV laser therapy uses red, blue, green and yellow wavelengths.');
  lines.push('- Clinic-only service in a controlled central London treatment environment.');
  lines.push('');
  lines.push('## Drip menu (prices in GBP, May 2026 - add IV laser to any drip for +GBP195)');
  for (const d of drips) {
    lines.push(`- ${d.name} - ${d.priceLabel} (${d.duration}): ${d.blurb}`);
  }
  lines.push('');
  lines.push('## Financing');
  lines.push('- Klarna: pay in 3 interest-free instalments.');
  lines.push('- Clearpay: 4 fortnightly payments, interest-free.');
  lines.push('- Ideal4Finance: 0% APR medical loans up to GBP1,000, subject to status.');
  lines.push('');
  lines.push('## Booking');
  lines.push(`Free online consultation via the form at ${site.url}/. We call back within 1 hour during opening hours.`);

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
