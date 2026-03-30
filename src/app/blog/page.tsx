import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { buildMetadata } from '@/lib/seo';
import { getPublishedPosts } from '@/lib/supabase/queries';

export const metadata = buildMetadata({
  title: 'Blog | PocketQ',
  description: 'Publish SEO content for queue operations, service workflow design, and customer wait-time optimization.',
  path: '/blog'
});

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <section className="container py-16 md:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }]} />
      <article className="panel rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand">SEO content system</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">PocketQ blog and knowledge hub</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          Blog content now lives in Supabase so you can publish operational guides, landing content, and searchable SEO assets without staying in flat JSON forever.
        </p>
      </article>
      <section className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <article key={post.id} className="panel overflow-hidden rounded-[2rem]">
            <div className="relative h-56">
              <Image
                src={post.cover_image || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80'}
                alt={post.title}
                fill
                priority={index === 0}
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <p className="text-sm text-brand">{post.published_at ? new Date(post.published_at).toLocaleDateString() : 'Draft'}</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{post.title}</h2>
              <p className="mt-3 text-slate-300">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex text-sm font-semibold text-brand transition hover:text-white">
                Read article
              </Link>
            </div>
          </article>
        ))}
      </section>
    </section>
  );
}
