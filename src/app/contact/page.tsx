import { Breadcrumbs } from '@/components/breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact | PocketQ',
  description: 'Contact PocketQ to discuss SEO-first queue operations, analytics dashboards, and workflow design.',
  path: '/contact'
});

export default function ContactPage() {
  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }]} />
      <article className="panel rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Design your PocketQ rollout</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Use this page as the starting point for lead capture, consultation requests, or enterprise deployment discussions.
        </p>
        <form className="mt-8 grid gap-4 md:grid-cols-2">
          <label className="block text-sm text-slate-300">
            Name
            <input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white" placeholder="Jane Doe" />
          </label>
          <label className="block text-sm text-slate-300">
            Work email
            <input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white" placeholder="jane@company.com" />
          </label>
          <label className="block text-sm text-slate-300 md:col-span-2">
            Project goals
            <textarea className="mt-2 min-h-36 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white" placeholder="Tell us about your queue, workflow, analytics, and SEO goals." />
          </label>
          <button className="rounded-full bg-brand px-6 py-3 font-semibold text-slate-950 md:col-span-2 md:w-fit">
            Request consultation
          </button>
        </form>
      </article>
    </section>
  );
}
