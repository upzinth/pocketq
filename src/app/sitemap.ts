import type { MetadataRoute } from 'next';
import { seoDefaults, siteSettings } from '@/lib/data';
import { createPublicClient } from '@/lib/supabase/public';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ['/', '/features', '/industries', '/pricing', '/faq', '/contact', '/blog', '/login', '/dashboard', '/app', '/app/queue'];
  const industryRoutes = siteSettings.industries.map((industry) => `/industries/${industry.slug}`);
  const supabase = createPublicClient();
  const { data: posts } = await supabase.from('blog_posts').select('slug, updated_at').eq('status', 'published');
  const blogRoutes = (posts ?? []).map((post) => ({
    url: `${seoDefaults.siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.8
  }));

  return [...staticRoutes, ...industryRoutes].map((route) => ({
    url: `${seoDefaults.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '/' ? 1 : 0.7
  })).concat(blogRoutes);
}
