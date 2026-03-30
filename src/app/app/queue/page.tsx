import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonViewer } from '@/components/json-viewer';
import Link from 'next/link';
import { createQueueTicketAction, updateQueueTicketStatusAction } from '@/app/actions';
import { queueTypes } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';
import { getCurrentProfile, getQueueOverview } from '@/lib/supabase/queries';

export const metadata = buildMetadata({
  title: 'Queue Demo | PocketQ',
  description: 'Preview the operational queue layer with current serving tickets, waiting tickets, counters, and JSON snapshots.',
  path: '/app/queue'
});

export default async function QueuePage() {
  const profile = await getCurrentProfile();
  const overview = await getQueueOverview();

  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Queue App', href: '/app/queue' }
        ]}
      />
      <article className="panel rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand">Operational demo</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Queue control center</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          This screen now reads and writes live queue tickets from Supabase while still keeping your service definitions and defaults structured in JSON.
        </p>
      </article>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <article className="panel rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">Create queue ticket</h2>
                <p className="mt-2 text-sm text-slate-300">Customers create their own tickets. Staff/admin can then call and complete them.</p>
              </div>
              {!profile ? (
                <Link href="/login" className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-slate-950">
                  Login to create ticket
                </Link>
              ) : null}
            </div>
            {profile ? (
              <form action={createQueueTicketAction} className="mt-5 grid gap-4 md:grid-cols-2">
                <label className="text-sm text-slate-300">
                  Customer name
                  <input name="customerName" defaultValue={profile.full_name ?? ''} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white" required />
                </label>
                <label className="text-sm text-slate-300">
                  Service type
                  <select name="serviceType" title="Service type" className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white">
                    {queueTypes.map((queueType) => (
                      <option key={queueType.id} value={queueType.label}>
                        {queueType.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm text-slate-300">
                  Priority
                  <select name="priority" title="Priority" className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white">
                    <option value="normal">Normal</option>
                    <option value="urgent">Urgent</option>
                    <option value="vip">VIP</option>
                  </select>
                </label>
                <label className="text-sm text-slate-300 md:col-span-2">
                  Notes
                  <textarea name="notes" className="mt-2 min-h-28 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white" placeholder="Optional queue note" />
                </label>
                <button className="rounded-full bg-brand px-5 py-3 font-semibold text-slate-950 md:w-fit">Create ticket</button>
              </form>
            ) : null}
          </article>

          <article className="panel rounded-3xl p-6">
            <h2 className="text-2xl font-semibold text-white">Now serving</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {overview.nowServing.map((ticket) => (
                <section key={ticket.id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="text-sm text-brand">{ticket.counter_id ?? 'Pending counter'}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{ticket.ticket_number}</h3>
                  <p className="mt-2 text-slate-300">{ticket.customer_name}</p>
                  <p className="text-sm text-slate-400">{ticket.service_type}</p>
                </section>
              ))}
              {overview.nowServing.length === 0 ? <p className="text-sm text-slate-400">No active tickets are being served yet.</p> : null}
            </div>
          </article>

          <article className="panel rounded-3xl p-6">
            <h2 className="text-2xl font-semibold text-white">Waiting queue</h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-slate-950/60 text-slate-300">
                  <tr>
                    <th className="px-4 py-3">Ticket</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">ETA</th>
                    <th className="px-4 py-3">Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {overview.waiting.map((ticket) => (
                    <tr key={ticket.id} className="border-t border-white/10 text-slate-200">
                      <td className="px-4 py-3 font-semibold">{ticket.ticket_number}</td>
                      <td className="px-4 py-3">{ticket.customer_name}</td>
                      <td className="px-4 py-3">{ticket.service_type}</td>
                      <td className="px-4 py-3">{ticket.estimated_wait_minutes} min</td>
                      <td className="px-4 py-3 uppercase">{ticket.priority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {overview.waiting.length === 0 ? <p className="mt-4 text-sm text-slate-400">No waiting tickets yet. Create the first ticket above.</p> : null}
            {profile && ['admin', 'staff'].includes(profile.role) ? (
              <div className="mt-5 space-y-3">
                {overview.waiting.slice(0, 5).map((ticket) => (
                  <form key={ticket.id} action={updateQueueTicketStatusAction} className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-3">
                    <input type="hidden" name="ticketId" value={ticket.id} />
                    <input type="hidden" name="counterId" value={ticket.counter_id ?? 'C1'} />
                    <span className="mr-auto text-sm text-slate-300">{ticket.ticket_number} · {ticket.customer_name}</span>
                    <button name="nextStatus" value="called" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white">Call next</button>
                    <button name="nextStatus" value="serving" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white">Start service</button>
                    <button name="nextStatus" value="completed" className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-slate-950">Complete</button>
                  </form>
                ))}
              </div>
            ) : null}
          </article>
        </div>

        <aside className="space-y-6">
          <article className="panel rounded-3xl p-6">
            <h2 className="text-2xl font-semibold text-white">Queue types</h2>
            <div className="mt-5 space-y-3">
              {queueTypes.map((queueType) => (
                <section key={queueType.id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-white">{queueType.label}</h3>
                    <span className="rounded-full border border-brand/30 px-3 py-1 text-xs uppercase text-brand">
                      {queueType.priority}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">Average service time: {queueType.averageServiceMinutes} minutes</p>
                </section>
              ))}
            </div>
          </article>
          <JsonViewer title="Queue state snapshot" data={overview} />
        </aside>
      </section>
    </section>
  );
}
