import { Breadcrumbs } from '@/components/breadcrumbs';
import { SectionHeading } from '@/components/section-heading';
import { siteSettings } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Features | PocketQ',
  description: 'Explore the queue orchestration, workflow routing, analytics, notifications, and SEO capabilities of PocketQ.',
  path: '/features'
});

const capabilityGroups = [
  {
    title: 'Operations',
    items: ['Ticket creation', 'Priority queues', 'Counter balancing', 'Multi-step routing']
  },
  {
    title: 'Customer experience',
    items: ['Estimated wait time', 'Pre-arrival notifications', 'Self-service queue lookup', 'Bilingual-ready flows']
  },
  {
    title: 'Decision support',
    items: ['Bottleneck analytics', 'Counter recommendations', 'Predictive queue forecasts', 'JSON exports']
  }
];

export default function FeaturesPage() {
  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Features', href: '/features' }]} />
      <SectionHeading
        eyebrow="Feature map"
        title="A full-stack queue platform with an SEO-ready public layer"
        description="PocketQ combines customer-facing discovery pages and operational tooling so marketing and operations can live in one coherent product."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {capabilityGroups.map((group) => (
          <article key={group.title} className="panel rounded-3xl p-6">
            <h3 className="text-xl font-semibold text-white">{group.title}</h3>
            <ul className="mt-4 space-y-3 text-slate-300">
              {group.items.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-10 panel rounded-3xl p-6">
        <h3 className="text-xl font-semibold text-white">Structured content foundation</h3>
        <p className="mt-3 text-slate-300">
          Public copy, SEO defaults, workflows, counters, reports, and prediction snapshots are all modeled in JSON so you can move fast during the prototype phase.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {siteSettings.features.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
              <p className="font-semibold text-white">{feature.title}</p>
              <p className="mt-2 text-sm text-slate-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
