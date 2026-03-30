import type { Metadata } from 'next';
import './globals.css';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { seoDefaults } from '@/lib/data';

export const metadata: Metadata = {
  metadataBase: new URL(seoDefaults.siteUrl),
  title: seoDefaults.defaultTitle,
  description: seoDefaults.defaultDescription,
  applicationName: seoDefaults.siteName,
  openGraph: {
    title: seoDefaults.defaultTitle,
    description: seoDefaults.defaultDescription,
    siteName: seoDefaults.siteName,
    images: [seoDefaults.defaultOgImage],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: seoDefaults.defaultTitle,
    description: seoDefaults.defaultDescription,
    images: [seoDefaults.defaultOgImage]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
