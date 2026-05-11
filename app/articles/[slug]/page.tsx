import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/Cards";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ShareButtons } from "@/components/ShareButtons";
import { articles } from "@/lib/content";
import { articleSchema } from "@/lib/structured-data";

export function generateStaticParams() {
  return articles.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = articles.find((item) => item.slug === slug);
  return {
    title: post?.seo.metaTitle ?? "Article",
    description: post?.seo.metaDescription,
    openGraph: post ? { title: post.title, description: post.shortDescription, images: [post.hero.src] } : undefined
  };
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = articles.find((item) => item.slug === slug);
  if (!post) notFound();
  const related = articles.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(post, `/articles/${post.slug}`)} />
      <section className="relative bg-forest-900 text-white">
        <Image src={post.hero.src} alt={post.hero.alt} fill priority className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900 via-forest-900/80 to-forest-900/20" />
        <div className="editorial-shell relative py-28">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Articles", href: "/articles" }, { label: post.title }]} />
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.24em] text-forest-100">{post.category}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-black leading-tight sm:text-6xl">{post.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">{post.shortDescription}</p>
        </div>
      </section>
      <section className="editorial-shell grid gap-12 py-24 lg:grid-cols-[220px_1fr_260px]">
        <aside className="text-sm text-graphite/62 dark:text-white/62">
          <p className="font-bold text-forest-900 dark:text-white">Table of contents</p>
          {post.content.map((paragraph, index) => <a key={paragraph} href={`#section-${index}`} className="mt-3 block hover:text-forest-700">Section {index + 1}</a>)}
        </aside>
        <article className="prose prose-lg max-w-none dark:prose-invert">
          {post.content.map((paragraph, index) => <p id={`section-${index}`} key={paragraph}>{paragraph}</p>)}
          <div className="not-prose rounded-lg bg-forest-50 p-6 dark:bg-white/8">
            <h2 className="font-display text-2xl font-bold text-forest-900 dark:text-white">Corporate CTA</h2>
            <p className="mt-2 text-graphite/68 dark:text-white/64">Connect with CAPL for responsible ethanol supply and sustainability-led partnerships.</p>
          </div>
        </article>
        <aside>
          <p className="font-display text-lg font-bold text-forest-900 dark:text-white">Author</p>
          <p className="mt-2 text-sm text-graphite/68 dark:text-white/64">{post.author}</p>
          <div className="mt-6"><ShareButtons title={post.title} /></div>
        </aside>
      </section>
      {related.length > 0 && (
        <section className="editorial-shell pb-24">
          <h2 className="font-display text-3xl font-black text-forest-900 dark:text-white">Related articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{related.map((item) => <PostCard key={item.slug} post={item} basePath="/articles" />)}</div>
        </section>
      )}
    </>
  );
}
