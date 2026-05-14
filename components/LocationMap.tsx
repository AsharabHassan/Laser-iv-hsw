import { site as defaultSite, type SiteConfig } from '@/lib/content/site';

type Props = { site?: SiteConfig };

export function LocationMap({ site = defaultSite }: Props) {
  const fullAddress = `${site.address.streetAddress}, ${site.address.addressLocality} ${site.address.postalCode}, United Kingdom`;
  const mapsQuery = encodeURIComponent(fullAddress);
  const embedSrc = site.mapEmbedSrc || `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

  return (
    <section id="location" className="bg-white border-y border-gray-200 py-12 md:py-16">
      <div className="container grid gap-10 md:grid-cols-[0.85fr,1.15fr] md:items-start">
        <div>
          <p className="text-sm uppercase tracking-widest text-brand-goldHover">Find us</p>
          <h2 className="mt-2">{site.address.streetName}</h2>
          <div className="mt-3 space-y-0.5 text-gray-600">
            {site.address.displayLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <p className="mt-3 text-gray-600">{site.hours}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${site.phoneE164}`} className="rounded-xl bg-brand-gold px-5 py-3 text-sm font-semibold text-brand-dark hover:bg-brand-goldHover">
              Call the clinic
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-brand-dark hover:border-brand-gold"
            >
              Open in Maps
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-brand-gray shadow-soft">
          <iframe
            title={`Map to ${site.name} at ${site.address.streetAddress}`}
            src={embedSrc}
            className="h-[320px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
