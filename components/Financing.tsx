const options = [
  {
    name: 'Klarna',
    headline: 'Pay in 3 — interest free',
    body: 'Split any treatment into 3 interest-free instalments. Soft credit check, instant decision.',
    aria: 'Klarna logo',
  },
  {
    name: 'Clearpay',
    headline: '4 fortnightly payments',
    body: 'Pay 25% today, then three more payments every two weeks. No interest, no fees if paid on time.',
    aria: 'Clearpay logo',
  },
  {
    name: 'Ideal4Finance',
    headline: '0% medical loan up to £1,000',
    body: 'Authorised medical finance for treatments and courses. 0% APR available — apply during your free consultation.',
    aria: 'Ideal4Finance logo',
  },
];

export function Financing() {
  return (
    <section id="financing" className="container py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="text-sm uppercase tracking-widest text-brand-goldHover">Pay your way</p>
        <h2 className="mt-2">Spread the cost. No interest.</h2>
        <p className="mt-4 text-gray-700">
          Wellness shouldn&rsquo;t be a one-off expense. Split a single drip, a laser course, or your monthly programme
          over manageable payments &mdash; interest free.
        </p>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {options.map((o) => (
          <div key={o.name} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-soft flex flex-col">
            <div className="flex items-center gap-3">
              <span
                aria-label={o.aria}
                className="inline-flex items-center justify-center rounded-lg bg-brand-dark text-white font-serif text-sm px-3 py-2 min-w-[5rem]"
              >
                {o.name}
              </span>
            </div>
            <p className="mt-4 font-serif text-xl text-brand-dark">{o.headline}</p>
            <p className="mt-2 text-gray-700">{o.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-brand-gray border border-gray-200 p-6 md:p-8">
        <p className="font-serif text-lg text-brand-dark">An example.</p>
        <p className="mt-2 text-gray-700">
          A full IV laser course of 6 at <span className="text-brand-dark font-semibold">£1,495</span> works out to about
          {' '}<span className="text-brand-dark font-semibold">£124 per month over 12 months</span> with Ideal4Finance &mdash; 0% APR, subject to status.
        </p>
      </div>

      <p className="mt-6 text-xs text-gray-600 max-w-3xl">
        Finance is subject to status and approval. Klarna and Clearpay credit limits are determined by the providers.
        Ideal4Finance is a credit broker, not a lender. Terms and full representative examples shown at the point of application.
      </p>
    </section>
  );
}
