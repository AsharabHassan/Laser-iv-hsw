'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { drips, LASER_ADDON_LABEL } from '@/lib/content/drips';
import { CalendarBookingButton } from './CalendarBookingButton';

const wavelengths = [
  {
    id: 'red',
    name: 'Red',
    title: 'Cellular energy focus',
    beam: 'linear-gradient(90deg, rgba(248,113,113,.1), rgba(248,113,113,.95), rgba(251,191,191,.55))',
    chip: 'border-red-200 bg-red-50 text-red-900',
    dot: 'bg-red-400',
    body: 'Selected when the plan is focused on energy, circulation and recovery support.',
    pairsWith: ['Energy & Recovery', 'NAD+', 'Athletic Performance'],
  },
  {
    id: 'blue',
    name: 'Blue',
    title: 'Inflammation support',
    beam: 'linear-gradient(90deg, rgba(96,165,250,.1), rgba(96,165,250,.95), rgba(191,219,254,.55))',
    chip: 'border-blue-200 bg-blue-50 text-blue-900',
    dot: 'bg-blue-400',
    body: 'Chosen for plans where calm, recovery and skin-facing support are priorities.',
    pairsWith: ['Immunity Defence', 'Beauty & Glow', 'Bespoke IV'],
  },
  {
    id: 'green',
    name: 'Green',
    title: 'Oxygenation support',
    beam: 'linear-gradient(90deg, rgba(52,211,153,.1), rgba(52,211,153,.95), rgba(167,243,208,.55))',
    chip: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    dot: 'bg-emerald-400',
    body: 'A fit for treatment plans centred on oxygenation, comfort and general vitality.',
    pairsWith: ['Hydration Boost', "Myers' Cocktail", 'Bespoke IV'],
  },
  {
    id: 'yellow',
    name: 'Yellow',
    title: 'Mood and glow support',
    beam: 'linear-gradient(90deg, rgba(250,204,21,.1), rgba(250,204,21,.95), rgba(254,240,138,.55))',
    chip: 'border-yellow-200 bg-yellow-50 text-yellow-900',
    dot: 'bg-yellow-300',
    body: 'Used when the patient goal leans toward mood, skin luminosity and restoration.',
    pairsWith: ['Beauty & Glow', 'B12 Booster', 'Bespoke IV'],
  },
];

const treatmentFlow = [
  {
    step: '01',
    title: 'Doctor selects the wavelength',
    body: 'Your goal and suitability guide the light protocol before treatment starts.',
  },
  {
    step: '02',
    title: 'Your IV is formulated',
    body: 'Vitamins, minerals and hydration are matched to the clinical plan.',
  },
  {
    step: '03',
    title: 'The session works in tandem',
    body: 'Laser therapy runs during the appointment to add a targeted wellness layer.',
  },
];

const comparison = [
  {
    label: 'Drip only',
    title: 'Nutrient delivery',
    body: 'Hydration, vitamins and minerals delivered through a doctor-led IV plan.',
  },
  {
    label: 'Drip + laser',
    title: 'Nutrient delivery plus light protocol',
    body: 'A selected wavelength is layered into the same visit to support the treatment goal.',
  },
];

export function LaserSection() {
  const [activeId, setActiveId] = useState(wavelengths[0].id);
  const active = useMemo(() => wavelengths.find((item) => item.id === activeId) ?? wavelengths[0], [activeId]);
  const single = drips.find((d) => d.id === 'laser-single');
  const course = drips.find((d) => d.id === 'laser-6');

  return (
    <section id="laser" className="relative scroll-mt-24 overflow-hidden bg-brand-dark py-16 text-white md:py-24">
      <div className="absolute inset-0 opacity-80">
        <div className="absolute left-1/2 top-0 h-64 w-[42rem] -translate-x-1/2 bg-[radial-gradient(circle,rgba(212,168,83,.22),transparent_65%)]" />
        <div className="absolute bottom-0 right-0 h-80 w-[36rem] bg-[radial-gradient(circle,rgba(44,82,130,.28),transparent_68%)]" />
      </div>

      <div className="container relative">
        <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr] lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-widest text-brand-gold">IV laser therapy</p>
            <h2 className="mt-3 max-w-2xl text-white">Why pair laser therapy with your IV drip?</h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-white/70 lg:justify-self-end">
            The drip delivers nutrients. The laser layer adds selected wavelengths during the same appointment, so your
            protocol feels more considered, more targeted and more premium from the first visit.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.82fr,1.18fr] lg:items-stretch">
          <div className="order-2 rounded-lg border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/20 sm:p-6 lg:order-1">
            <div className="grid gap-3 sm:grid-cols-2">
              {comparison.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-white/10 bg-white/[0.05] p-4 transition hover:border-brand-gold/40"
                >
                  <p className="text-xs uppercase tracking-widest text-brand-gold">{item.label}</p>
                  <h3 className="mt-3 text-xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/70">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg border border-brand-gold/25 bg-brand-gold/10 p-4">
              <p className="text-sm font-medium text-brand-gold">A more considered appointment</p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Your doctor can combine infusion ingredients with a selected light wavelength, creating a treatment
                plan that feels more precise than a standard IV menu.
              </p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <div className="rounded-lg bg-brand-gold p-4 text-brand-dark">
                <p className="text-xs uppercase tracking-widest">Add to any drip</p>
                <p className="mt-2 font-serif text-3xl">{LASER_ADDON_LABEL}</p>
              </div>
              {single && (
                <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-xs uppercase tracking-widest text-white/60">Standalone</p>
                  <p className="mt-2 font-serif text-3xl text-white">{single.priceLabel}</p>
                </div>
              )}
              {course && (
                <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-xs uppercase tracking-widest text-white/60">Course of 6</p>
                  <p className="mt-2 font-serif text-3xl text-white">{course.priceLabel}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <CalendarBookingButton className="inline-flex w-full items-center justify-center rounded-lg bg-brand-gold px-6 py-3 font-semibold text-brand-dark transition hover:bg-brand-goldHover sm:w-auto">
                Book Online
              </CalendarBookingButton>
              <p className="text-sm leading-6 text-white/60">Free suitability consultation before treatment.</p>
            </div>
          </div>

          <div className="order-1 overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/25 lg:order-2">
            <div className="grid min-h-full lg:grid-cols-[1.02fr,0.98fr]">
              <div className="relative min-h-[360px] overflow-hidden sm:min-h-[440px]">
                <Image
                  src="/images/laser-infusion-detail.png"
                  alt="Intravenous laser therapy device beside an IV drip in a private clinic room"
                  fill
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent" />
                <div
                  className="absolute left-[14%] top-[36%] h-1 w-[68%] rounded-full shadow-[0_0_24px_rgba(255,255,255,.55)]"
                  style={{ background: active.beam }}
                />
                <div
                  className="absolute left-[31%] top-[29%] h-28 w-28 rounded-full blur-3xl"
                  style={{ background: active.beam }}
                />
                <div className="absolute inset-x-4 bottom-4 rounded-lg border border-white/20 bg-brand-dark/80 p-4 backdrop-blur-md">
                  <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${active.chip}`}>
                    {active.name} wavelength
                  </span>
                  <h3 className="mt-3 text-2xl text-white">{active.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">{active.body}</p>
                </div>
              </div>

              <div className="flex flex-col justify-between p-4 sm:p-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-brand-gold">Interactive protocol</p>
                  <h3 className="mt-3 text-2xl text-white">Four wavelength pathways, selected clinically.</h3>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {wavelengths.map((item) => {
                      const selected = item.id === active.id;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setActiveId(item.id)}
                          className={`min-h-16 rounded-lg border p-3 text-left transition ${
                            selected
                              ? 'border-brand-gold bg-brand-gold/10 text-white shadow-lg shadow-brand-gold/10'
                              : 'border-white/10 bg-white/[0.04] text-white/70 hover:border-white/30 hover:bg-white/[0.07]'
                          }`}
                        >
                          <span className="flex items-center gap-2 text-sm font-semibold">
                            <span className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
                            {item.name}
                          </span>
                          <span className="mt-1 block text-xs leading-5 text-white/60">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.05] p-4">
                    <p className="text-xs uppercase tracking-widest text-white/50">Pairs well with</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {active.pairsWith.map((item) => (
                        <span key={item} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-white/70">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  {treatmentFlow.map((item) => (
                    <div key={item.step} className="grid grid-cols-[2.75rem,1fr] gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-brand-gold/30 bg-brand-gold/10 text-sm font-semibold text-brand-gold">
                        {item.step}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="mt-1 text-sm leading-6 text-white/60">{item.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
