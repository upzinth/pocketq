import { redirect } from 'next/navigation';
import { Breadcrumbs } from '@/components/breadcrumbs';
import {
  createBlogPostAction,
  updateProfileRoleAction,
  updateQueueTicketStatusAction
} from '@/app/actions';
import { buildMetadata } from '@/lib/seo';
import { createClient } from '@/lib/supabase/server';
import { getCurrentProfile, getQueueTickets } from '@/lib/supabase/queries';
import type { Profile } from '@/lib/supabase/types';

export const metadata = buildMetadata({
  title: 'Admin | PocketQ',
  description: 'Manage roles, queue statuses, and SEO blog content from the PocketQ admin workspace.',
  path: '/admin'
});

export default async function AdminPage() {
  const profile = await getCurrentProfile();

  if (!profile) {
    redirect('/login');
  }

  if (!['admin', 'staff'].includes(profile.role)) {
    redirect('/app');
  }

  const supabase = createClient();
  const { data: profiles } = await supabase.from('profiles').select('*').order('created_at', { ascending: true });
  const tickets = await getQueueTickets();
  const profileRows = (profiles ?? []) as Profile[];

  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Admin', href: '/admin' }]} />
      <article className="panel rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand">Admin workspace</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">PocketQ operations control</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          Role: <span className="font-semibold text-white">{profile.role}</span>. Use this workspace to manage queue operations and publish SEO content.
        </p>
      </article>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <article className="panel rounded-3xl p-6">
          <h2 className="text-2xl font-semibold text-white">Queue ticket actions</h2>
          <div className="mt-5 space-y-4">
            {tickets.map((ticket) => (
              <section key={ticket.id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-brand">{ticket.ticket_number}</p>
                    <h3 className="mt-1 text-lg font-semibold text-white">{ticket.customer_name}</h3>
                    <p className="text-sm text-slate-300">
                      {ticket.service_type} · {ticket.priority.toUpperCase()} · {ticket.status.toUpperCase()}
                    </p>
                  </div>
                  <form action={updateQueueTicketStatusAction} className="flex flex-wrap gap-2">
                    <input type="hidden" name="ticketId" value={ticket.id} />
                    <input type="hidden" name="counterId" value={ticket.counter_id ?? 'C1'} />
                    <button name="nextStatus" value="called" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white">
                      Call
                    </button>
                    <button name="nextStatus" value="serving" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white">
                      Serving
                    </button>
                    <button name="nextStatus" value="completed" className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-slate-950">
                      Complete
                    </button>
                  </form>
                </div>
              </section>
            ))}
          </div>
        </article>

        <div className="space-y-6">
          <article className="panel rounded-3xl p-6">
            <h2 className="text-2xl font-semibold text-white">Publish blog content</h2>
            <form action={createBlogPostAction} className="mt-5 grid gap-4">
              <input name="title" placeholder="Post title" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white" required />
              <input name="excerpt" placeholder="Excerpt" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white" />
              <input name="coverImage" placeholder="Cover image URL" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white" />
              <select name="status" title="Post status" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
              <textarea name="content" placeholder="Article content" className="min-h-40 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white" required />
              <button className="rounded-full bg-brand px-5 py-3 font-semibold text-slate-950">Create post</button>
            </form>
          </article>

          <article className="panel rounded-3xl p-6">
            <h2 className="text-2xl font-semibold text-white">User roles</h2>
            <div className="mt-5 space-y-4">
              {profileRows.map((item) => (
                <section key={item.id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{item.full_name || item.email || item.id}</p>
                      <p className="text-sm text-slate-400">{item.email}</p>
                    </div>
                    {profile.role === 'admin' ? (
                      <form action={updateProfileRoleAction} className="flex items-center gap-2">
                        <input type="hidden" name="profileId" value={item.id} />
                        <select name="role" title="User role" defaultValue={item.role} className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white">
                          <option value="customer">Customer</option>
                          <option value="staff">Staff</option>
                          <option value="admin">Admin</option>
                        </select>
                        <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950">Save</button>
                      </form>
                    ) : (
                      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">{item.role}</span>
                    )}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>
    </section>
  );
}
