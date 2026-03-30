import Link from 'next/link';
import { AuthButton } from '@/components/auth-button';
import { siteSettings } from '@/lib/data';
import { getCurrentProfile, getCurrentUser } from '@/lib/supabase/queries';

export async function SiteHeader() {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link href="/" className="text-lg font-semibold tracking-wide text-white">
          {siteSettings.logoText}
        </Link>
        <nav aria-label="Primary" className="hidden gap-6 text-sm text-slate-300 md:flex">
          {siteSettings.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
          <Link href="/blog" className="transition hover:text-white">
            Blog
          </Link>
          {profile && ['admin', 'staff'].includes(profile.role) ? (
            <Link href="/admin" className="transition hover:text-white">
              Admin
            </Link>
          ) : null}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link href="/app/queue" className="hidden text-sm text-slate-300 md:inline-flex">
                {profile?.full_name || user.email}
              </Link>
              <AuthButton mode="logout" />
            </>
          ) : (
            <>
              <Link
                href="/app/queue"
                className="hidden rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/5 md:inline-flex"
              >
                Launch Demo
              </Link>
              <AuthButton mode="login" />
            </>
          )}
        </div>
      </div>
    </header>
  );
}
