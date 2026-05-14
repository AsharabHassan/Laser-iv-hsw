import Image from 'next/image';
import { team as defaultTeam, type TeamMember } from '@/lib/content/team';

type Props = { team?: TeamMember[] };

export function TeamSection({ team = defaultTeam }: Props) {
  return (
    <section id="team" className="bg-white py-16 md:py-24">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-[0.8fr,1.2fr] md:items-end">
          <div>
            <p className="text-sm uppercase tracking-widest text-brand-goldHover">Clinical team</p>
            <h2 className="mt-2">GMC-registered doctors overseeing your care.</h2>
          </div>
          <p className="text-gray-600 md:max-w-2xl md:justify-self-end">
            Every treatment pathway is led by a medical team with experience across wellness, metabolic health,
            regenerative medicine and personalised care.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {team.map((doctor) => (
            <article key={doctor.name} className="grid overflow-hidden rounded-lg border border-gray-200 bg-white shadow-soft sm:grid-cols-[0.9fr,1.1fr]">
              <div className="relative aspect-[4/5] min-h-[280px] bg-brand-gray sm:aspect-auto">
                <Image
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 768px) 28vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-col p-6">
                <p className="text-xs uppercase tracking-widest text-brand-goldHover">{doctor.registration}</p>
                <h3 className="mt-3">{doctor.name}</h3>
                <p className="mt-1 text-sm font-medium text-brand-dark">{doctor.role}</p>
                <p className="mt-4 text-sm leading-7 text-gray-600">{doctor.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
