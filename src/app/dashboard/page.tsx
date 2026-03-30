import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonViewer } from '@/components/json-viewer';
import { dailyReports, predictions } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';
import { getQueueOverview } from '@/lib/supabase/queries';

export const metadata = buildMetadata({
  title: 'Dashboard | PocketQ',
  description: 'Inspect average wait time trends, bottlenecks, current counter load, and predictive demand snapshots.',
  path: '/dashboard'
});

export default async function DashboardPage() {
  const today = dailyReports[dailyReports.length - 1];
  const overview = await getQueueOverview();

  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Dashboard', href: '/dashboard' }
        ]}
      />
      <article className="panel rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand">Executive analytics</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">PocketQ dashboard demo</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          Use this dashboard as the foundation for daily reports, bottleneck investigation, and predictive staffing recommendations.
        </p>
      </article>

      <section className="mt-8 grid gap-6 md:grid-cols-4">
        <article className="panel rounded-3xl p-5">
          <p className="text-sm text-slate-400">Queue tickets in system</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{overview.tickets.length}</h2>
        </article>
        <article className="panel rounded-3xl p-5">
          <p className="text-sm text-slate-400">Current waiting</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{overview.waiting.length}</h2>
        </article>
        <article className="panel rounded-3xl p-5">
          <p className="text-sm text-slate-400">Average wait target</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{today.averageWaitMinutes} min</h2>
        </article>
        <article className="panel rounded-3xl p-5">
          <p className="text-sm text-slate-400">Active serving tickets</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{overview.nowServing.length}</h2>
        </article>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <article className="panel rounded-3xl p-6">
          <h2 className="text-2xl font-semibold text-white">Daily reports</h2>
          <div className="mt-5 space-y-4">
            {dailyReports.map((report) => (
              <section key={report.date} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-semibold text-white">{report.date}</h3>
                  <span className="text-sm text-brand">Peak {report.peakWindow}</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">Bottleneck: {report.bottleneck}</p>
                <p className="mt-2 text-sm text-slate-400">Recommendation: {report.recommendation}</p>
              </section>
            ))}
          </div>
        </article>

        <article className="panel rounded-3xl p-6">
          <h2 className="text-2xl font-semibold text-white">Predictions</h2>
          <div className="mt-5 space-y-4">
            {predictions.map((prediction) => (
              <section key={prediction.date} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-semibold text-white">{prediction.date}</h3>
                  <span className="text-sm text-brand">{Math.round(prediction.confidence * 100)}% confidence</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">Expected customers: {prediction.expectedCustomers}</p>
                <p className="mt-2 text-sm text-slate-300">Recommended counters: {prediction.recommendedCounters}</p>
                <p className="mt-2 text-sm text-slate-400">Peak window: {prediction.peakWindow}</p>
              </section>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <JsonViewer title="Daily reports JSON" data={dailyReports} />
        <JsonViewer title="Live queue overview" data={overview} />
      </section>
    </section>
  );
}
