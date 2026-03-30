import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { buildMetadata } from '@/lib/seo';
import { getPostBySlug } from '@/lib/supabase/queries';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return buildMetadata({
      title: 'Blog post not found | PocketQ',
      description: 'The requested PocketQ article could not be found.',
      path: `/blog/${params.slug}`
    });
  }

  return buildMetadata({
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt || post.title,
    path: `/blog/${post.slug}`,
    image: post.cover_image || undefined
  });
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post || post.status !== 'published') {
    notFound();
  }

  return (
    <article className="container py-16 md:py-20">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: post.title, href: `/blog/${post.slug}` }
        ]}
      />
      <header className="panel overflow-hidden rounded-[2rem]">
        <div className="relative h-72 md:h-[420px]">
          <Image
            src={post.cover_image || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80'}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="p-8">
          <p className="text-sm text-brand">{post.published_at ? new Date(post.published_at).toLocaleDateString() : 'Draft'}</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">{post.title}</h1>
          {post.excerpt ? <p className="mt-4 max-w-3xl text-lg text-slate-300">{post.excerpt}</p> : null}
        </div>
      </header>
      <section className="panel mt-8 rounded-[2rem] p-8">
        <div className="prose-copy max-w-none whitespace-pre-wrap text-base">{post.content}</div>
      </section>
    </article>
  );
}
