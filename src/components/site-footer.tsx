import Link from 'next/link';
import { siteSettings } from '@/lib/data';

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container flex flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium text-white">{siteSettings.companyName}</p>
          <p>Queue orchestration, analytics, and SEO-ready digital operations.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-4">
          {siteSettings.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
