import Image from 'next/image';
import Link from 'next/link';
import { SectionHeading } from '@/components/section-heading';
import { buildMetadata } from '@/lib/seo';
import { siteSettings } from '@/lib/data';

export const metadata = buildMetadata({
  title: 'PocketQ | SEO-first queue platform',
  description:
    'Launch a full PocketQ-style experience with marketing pages, queue management, workflow routing, and analytics on top of Next.js and structured JSON.',
  path: '/'
});

export default function HomePage() {
  return (
    <>
      <section className="container grid gap-12 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
        <article className="flex flex-col justify-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-brand">
            {siteSettings.hero.eyebrow}
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">
            {siteSettings.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300 md:text-xl">
            {siteSettings.hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={siteSettings.hero.ctaPrimary.href}
              className="rounded-full bg-brand px-6 py-3 font-semibold text-slate-950 transition hover:bg-white"
            >
              {siteSettings.hero.ctaPrimary.label}
            </Link>
            <Link
              href={siteSettings.hero.ctaSecondary.href}
              className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-white hover:bg-white/5"
            >
              {siteSettings.hero.ctaSecondary.label}
            </Link>
          </div>
          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {siteSettings.hero.stats.map((stat) => (
              <div key={stat.label} className="panel rounded-3xl p-5">
                <dt className="text-sm text-slate-400">{stat.label}</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </article>
        <aside className="panel relative overflow-hidden rounded-[2rem] p-4 shadow-glow">
          <Image
            src={siteSettings.hero.image.src}
            alt={siteSettings.hero.image.alt}
            width={1200}
            height={900}
            priority
            className="h-full min-h-[420px] w-full rounded-[1.5rem] object-cover"
          />
          <div className="absolute inset-x-10 bottom-10 rounded-3xl border border-white/10 bg-slate-950/75 p-5 backdrop-blur-xl">
            <p className="text-sm text-brand">Live overview</p>
            <p className="mt-2 text-xl font-semibold text-white">Queues, workflows, and insights in one operating layer</p>
            <p className="mt-2 text-sm text-slate-300">
              Use JSON-first data today, then upgrade to a production data platform when you are ready.
            </p>
          </div>
        </aside>
      </section>

      <section className="container py-12 md:py-20">
        <SectionHeading
          eyebrow="Core platform"
          title="Everything needed to mirror a PocketQ-style operation"
          description="This starter combines public SEO content, operational queue tools, and executive analytics in a single modern web app."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {siteSettings.features.map((feature) => (
            <article key={feature.title} className="panel rounded-3xl p-6">
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-slate-300">{feature.description}</p>
              <Link href={feature.href} className="mt-6 inline-flex text-sm font-semibold text-brand transition hover:text-white">
                Learn more
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-12 md:py-20">
        <SectionHeading
          eyebrow="Industry routing"
          title="Designed for multi-step, real-world service workflows"
          description="Adapt the experience for hospitals, restaurants, retail, and other service businesses without rebuilding the entire application."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {siteSettings.industries.map((industry) => (
            <article key={industry.slug} className="panel rounded-3xl p-6">
              <h3 className="text-xl font-semibold text-white">{industry.title}</h3>
              <p className="mt-3 text-slate-300">{industry.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {industry.highlights.map((highlight) => (
                  <li key={highlight}>- {highlight}</li>
                ))}
              </ul>
              <Link href={`/industries/${industry.slug}`} className="mt-6 inline-flex text-sm font-semibold text-brand transition hover:text-white">
                Explore use case
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
