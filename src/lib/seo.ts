import type { Metadata } from 'next';
import { seoDefaults } from '@/lib/data';

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function buildMetadata(input: BuildMetadataInput): Metadata {
  const path = input.path ?? '';
  const image = input.image ?? seoDefaults.defaultOgImage;
  const url = `${seoDefaults.siteUrl}${path}`;

  return {
    title: input.title,
    description: input.description,
    keywords: seoDefaults.keywords,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: input.title,
      description: input.description,
      url,
      siteName: seoDefaults.siteName,
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: input.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: input.title,
      description: input.description,
      images: [image]
    }
  };
}
