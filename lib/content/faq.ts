import { site as defaultSite, type SiteConfig } from '@/lib/content/site';
import { team as defaultTeam, type TeamMember } from '@/lib/content/team';

export type FaqItem = { q: string; a: string };

export function getFaq(site: SiteConfig = defaultSite, team: TeamMember[] = defaultTeam): FaqItem[] {
  const fullAddress = `${site.address.streetAddress}, ${site.address.addressLocality} ${site.address.postalCode}`;
  const doctorNames = team.map((d) => d.name);
  const doctorList =
    doctorNames.length <= 1
      ? doctorNames.join('')
      : `${doctorNames.slice(0, -1).join(', ')} and ${doctorNames[doctorNames.length - 1]}`;

  return [
    {
      q: 'What is IV laser therapy and why combine it with an IV drip?',
      a: 'IV laser therapy delivers low-level laser light intravenously at specific wavelengths: red, blue, green or yellow. It can be paired with a prescribed IV drip as part of a doctor-led wellness plan.',
    },
    {
      q: 'How much does it cost to add IV laser to my drip?',
      a: 'Add IV laser to any drip for +£195. Standalone IV laser sessions are £295, or £1,495 for a course of six. Bundles are available on request.',
    },
    {
      q: `Where is ${site.name} located?`,
      a: `The clinic is at ${fullAddress}.`,
    },
    {
      q: `How much does an IV drip cost in ${site.city}?`,
      a: 'Our drips start at £150 for a Hydration Boost and go up to £595 for our highest-dose NAD+ infusion. Most popular drips sit between £195 and £350. A free consultation helps us recommend the right one and whether to add IV laser therapy.',
    },
    {
      q: 'Is the consultation really free?',
      a: 'Yes. The initial online consultation is complimentary so we can understand your goals, take a brief medical history and recommend a safe, suitable plan. There is no obligation to book treatment.',
    },
    {
      q: 'Who administers the drips?',
      a: `All treatments are doctor-led by the ${site.name} clinical team, including ${doctorList}.`,
    },
    {
      q: 'How long does an IV drip take?',
      a: 'Most drips take 30 to 60 minutes. NAD+ infusions take longer, typically 90 minutes for 250mg and 2 to 3 hours for 500mg, because NAD+ is best tolerated when delivered slowly.',
    },
    {
      q: 'Are same-day appointments available?',
      a: 'Often yes. We hold same-day slots most days. Submit the form and we will call you back within an hour to confirm availability.',
    },
    {
      q: 'Will I see results from one session?',
      a: 'Many patients report feeling more energised, hydrated or focused the same day. Concerns like chronic fatigue or skin quality typically respond best to a short course rather than a single visit.',
    },
    {
      q: 'How do I pay? Do you offer finance?',
      a: 'We accept all major cards in clinic, plus three interest-free finance options at checkout: Klarna, Clearpay and Ideal4Finance. Finance is subject to status.',
    },
    {
      q: 'Do you do mobile or at-home IV drips?',
      a: 'No. We are a clinic-only service. IV laser therapy requires medical-grade equipment, and a sterile clinical environment with a doctor on site is materially safer for any IV infusion.',
    },
    {
      q: 'Can I bring a friend?',
      a: 'Absolutely. Our private treatment rooms can comfortably accommodate a companion. Group bookings are available on request.',
    },
    {
      q: 'What if I have a medical condition?',
      a: 'Always book the free consultation first. We screen for contraindications including pregnancy, kidney disease and certain cardiac conditions before treatment.',
    },
    {
      q: 'Can I get an IV drip for a hangover?',
      a: 'Yes. Our Hangover Rescue drip combines rapid fluids, B-complex, anti-nausea support and antioxidants. Many patients book it the same morning.',
    },
  ];
}

export const faq: FaqItem[] = getFaq();
