import { site } from '@/lib/content/site';

export function LocationMap() {
  return (
    <section className="bg-cream-surface border-y border-sage/10 py-12 md:py-16">
      <div className="container grid md:grid-cols-2 gap-10 items-start">
        <div>
          <p className="text-sm uppercase tracking-widest text-terracotta-deep">Find us</p>
          <h2 className="mt-2">{site.address.streetAddress}</h2>
          <p className="mt-3 text-muted">{site.address.addressLocality}, {site.address.postalCode}</p>
          <p className="mt-1 text-muted">{site.hours}</p>
          <p className="mt-4">
            <a href={`tel:${site.phoneE164}`} className="text-sage font-medium underline underline-offset-4">{site.phoneDisplay}</a>
          </p>
        </div>
        <div className="aspect-video rounded-2xl bg-sage/10 flex items-center justify-center text-sage-dark">
          <span className="font-serif">Map of Harley Street, London</span>
        </div>
      </div>
    </section>
  );
}
