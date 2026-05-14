import { site } from '@/lib/content/site';

export const metadata = { title: 'Privacy — Harley Street Wellness' };

export default function Privacy() {
  return (
    <main className="container py-16 prose prose-stone max-w-3xl">
      <h1>Privacy notice</h1>
      <p>
        {site.legalName} ("we") collects the personal data you submit through this site (name, phone, email)
        solely to respond to your enquiry and to provide our services. We do not sell your data.
      </p>
      <p>
        Lawful basis: legitimate interest and, where applicable, consent (e.g. for analytics cookies).
        Data retention: enquiry data is retained for up to 24 months unless you become a patient.
      </p>
      <p>To exercise your rights under UK GDPR, contact us at {site.email}.</p>
      <p className="text-xs text-gray-600">This is a placeholder draft. Review with your DPO/solicitor before launch.</p>
    </main>
  );
}
