import Image from 'next/image';
import { site as defaultSite, type SiteConfig } from '@/lib/content/site';

type Props = { site?: SiteConfig };

const pictures = [
  {
    src: '/images/hero-treatment-suite.png',
    alt: 'Private IV therapy treatment suite with warm lighting',
    label: 'Private treatment rooms',
    body: 'Quiet appointments with clinical equipment set up before you arrive.',
  },
  {
    src: '/images/laser-infusion-detail.png',
    alt: 'Intravenous laser therapy detail with wavelength lights beside an IV drip',
    label: 'Laser-enhanced infusion',
    body: 'Low-level laser wavelengths can be paired with a prescribed drip plan.',
  },
  {
    src: '/images/private-consultation.png',
    alt: 'Doctor-led consultation in a private clinic room',
    label: 'Medical intake first',
    body: 'Your suitability, goals and contraindications are reviewed before treatment.',
  },
];

export function ClinicPictures({ site = defaultSite }: Props) {
  return (
    <section className="bg-[#F7F7F4] py-16 md:py-24">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-[0.82fr,1.18fr] md:items-end">
          <div>
            <p className="text-sm uppercase tracking-widest text-brand-goldHover">Inside the clinic</p>
            <h2 className="mt-2">Private, doctor-led care in {site.cityDescriptor}.</h2>
          </div>
          <p className="text-gray-600 md:max-w-xl md:justify-self-end">
            The clinic is designed around consultation, screening and recovery, with a calm room-by-room experience
            rather than a rushed treatment floor.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pictures.map((picture, index) => (
            <article key={picture.src} className={index === 0 ? 'md:col-span-2' : undefined}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-brand-dark">
                <Image
                  src={picture.src}
                  alt={picture.alt}
                  fill
                  sizes={index === 0 ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
                  className="object-cover transition-transform duration-700 hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-serif text-xl text-white">{picture.label}</p>
                  <p className="mt-1 max-w-md text-sm text-white/80">{picture.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
