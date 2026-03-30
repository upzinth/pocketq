import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SectionHeading } from '@/components/section-heading';
import { siteSettings } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Industries | PocketQ',
  description: 'See how PocketQ adapts queue management and workflows for hospitals, restaurants, and service-led businesses.',
  path: '/industries'
});

export default function IndustriesPage() {
  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Industries', href: '/industries' }]} />
      <SectionHeading
        eyebrow="Vertical solutions"
        title="Reusable queue logic, tailored by industry"
        description="The same app foundation can be configured with custom workflows, counters, and service logic per business model."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {siteSettings.industries.map((industry) => (
          <article key={industry.slug} className="panel rounded-3xl p-6">
            <h2 className="text-2xl font-semibold text-white">{industry.title}</h2>
            <p className="mt-3 text-slate-300">{industry.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              {industry.highlights.map((highlight) => (
                <li key={highlight}>- {highlight}</li>
              ))}
            </ul>
            <Link href={`/industries/${industry.slug}`} className="mt-6 inline-flex text-sm font-semibold text-brand transition hover:text-white">
              Read details
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
