import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-brand">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 max-w-xl text-slate-300">
        The requested page does not exist in this PocketQ starter. Use the links below to continue exploring the platform.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="rounded-full bg-brand px-5 py-3 font-semibold text-slate-950">
          Go home
        </Link>
        <Link href="/dashboard" className="rounded-full border border-white/15 px-5 py-3 font-semibold text-white">
          Open dashboard
        </Link>
      </div>
    </section>
  );
}
