import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'App Hub | PocketQ',
  description: 'Open the PocketQ operational demos for queue control and analytics.',
  path: '/app'
});

const appCards = [
  {
    title: 'Queue Operations',
    description: 'Inspect active tickets, create queue entries, and run call/update actions against live Supabase data.',
    href: '/app/queue'
  },
  {
    title: 'Analytics Dashboard',
    description: 'Review daily reports, bottlenecks, and predictive staffing insights.',
    href: '/dashboard'
  },
  {
    title: 'SEO Blog System',
    description: 'Browse published articles stored in Supabase and indexed through dynamic metadata and sitemap routes.',
    href: '/blog'
  },
  {
    title: 'Admin Workspace',
    description: 'Manage queue statuses, user roles, and blog publishing from the protected control panel.',
    href: '/admin'
  },
  {
    title: 'Site JSON APIs',
    description: 'Read JSON-first data from the public site, queue, and analytics endpoints.',
    href: '/api/site'
  }
];

export default function AppHubPage() {
  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'App Hub', href: '/app' }]} />
      <article className="panel rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand">Application hub</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Choose a PocketQ demo surface</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          This hub connects the operational views that sit behind the SEO-first public website.
        </p>
      </article>
      <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {appCards.map((card) => (
          <article key={card.href} className="panel rounded-3xl p-6">
            <h2 className="text-2xl font-semibold text-white">{card.title}</h2>
            <p className="mt-3 text-slate-300">{card.description}</p>
            <Link href={card.href} className="mt-6 inline-flex text-sm font-semibold text-brand transition hover:text-white">
              Open view
            </Link>
          </article>
        ))}
      </section>
    </section>
  );
}
