import { Breadcrumbs } from '@/components/breadcrumbs';
import { SectionHeading } from '@/components/section-heading';
import { siteSettings } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'FAQ | PocketQ',
  description: 'Get answers about PocketQ architecture, JSON data storage, SEO, and queue workflow customization.',
  path: '/faq'
});

export default function FaqPage() {
  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FAQ', href: '/faq' }]} />
      <SectionHeading
        eyebrow="Answers"
        title="Questions teams usually ask before building a PocketQ-style system"
        description="These answers focus on the practical trade-offs of a JSON-first prototype, SEO, and queue operations architecture."
      />
      <div className="space-y-4">
        {siteSettings.faqs.map((faq) => (
          <article key={faq.question} className="panel rounded-3xl p-6">
            <h2 className="text-xl font-semibold text-white">{faq.question}</h2>
            <p className="mt-3 text-slate-300">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
