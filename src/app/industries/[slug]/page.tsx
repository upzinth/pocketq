import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonViewer } from '@/components/json-viewer';
import { getIndustryBySlug } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const industry = getIndustryBySlug(params.slug);

  if (!industry) {
    return buildMetadata({
      title: 'Industry not found | PocketQ',
      description: 'The requested industry page could not be found.',
      path: `/industries/${params.slug}`
    });
  }

  return buildMetadata({
    title: `${industry.title} | PocketQ`,
    description: industry.description,
    path: `/industries/${industry.slug}`
  });
}

export default function IndustryDetailPage({ params }: { params: { slug: string } }) {
  const industry = getIndustryBySlug(params.slug);

  if (!industry) {
    notFound();
  }

  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Industries', href: '/industries' },
          { label: industry.title, href: `/industries/${industry.slug}` }
        ]}
      />
      <article className="panel rounded-[2rem] p-8">
        <h1 className="text-4xl font-semibold text-white">{industry.title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">{industry.description}</p>
        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {industry.highlights.map((highlight) => (
            <div key={highlight} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-slate-200">
              {highlight}
            </div>
          ))}
        </section>
      </article>
      <div className="mt-8">
        <JsonViewer title="Industry JSON model" data={industry} />
      </div>
    </section>
  );
}
