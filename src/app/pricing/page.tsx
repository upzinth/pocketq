import { Breadcrumbs } from '@/components/breadcrumbs';
import { SectionHeading } from '@/components/section-heading';
import { siteSettings } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Pricing | PocketQ',
  description: 'Choose a PocketQ plan for launching queue workflows, dashboards, and SEO-ready experiences.',
  path: '/pricing'
});

export default function PricingPage() {
  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing', href: '/pricing' }]} />
      <SectionHeading
        eyebrow="Pricing"
        title="Start lean, then scale into a full digital operations platform"
        description="These packages reflect how a PocketQ-style product can grow from a single-site pilot into a multi-location operating system."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {siteSettings.pricing.map((plan) => (
          <article key={plan.name} className="panel rounded-3xl p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-brand">{plan.name}</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">{plan.price}</h2>
            <p className="mt-3 text-slate-300">{plan.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {plan.features.map((feature) => (
                <li key={feature}>- {feature}</li>
              ))}
            </ul>
            <button className="mt-8 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950">
              {plan.ctaLabel}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
