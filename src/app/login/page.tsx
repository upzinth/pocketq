import { redirect } from 'next/navigation';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { LoginForm } from '@/components/login-form';
import { buildMetadata } from '@/lib/seo';
import { getCurrentUser } from '@/lib/supabase/queries';

export const metadata = buildMetadata({
  title: 'Login | PocketQ',
  description: 'Login to manage queues, publish blog content, and access PocketQ admin operations.',
  path: '/login'
});

export default async function LoginPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect('/app/queue');
  }

  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Login', href: '/login' }]} />
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[0.95fr_1.05fr]">
        <article className="panel rounded-[2rem] p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-brand">Secure access</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Connect your team to PocketQ</h1>
          <p className="mt-4 text-slate-300">
            Use Supabase Auth for staff, admin, and customer accounts. Roles are stored in the `profiles` table and enforced with Row Level Security.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            <li>- Customer accounts can create and view their own queue tickets.</li>
            <li>- Staff and admin accounts can call, update, and complete tickets.</li>
            <li>- Admin users can publish and manage blog content.</li>
          </ul>
        </article>
        <LoginForm />
      </div>
    </section>
  );
}
