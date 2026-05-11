import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { solutions } from "@/lib/content";

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  return {
    title: solution?.seo.metaTitle ?? "Solution",
    description: solution?.seo.metaDescription
  };
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) notFound();

  return (
    <>
      <PageHero title={solution.title} copy={solution.summary} image={solution.image.src} breadcrumb={solution.title} />
      <section className="editorial-shell grid gap-12 py-28 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="prose prose-lg max-w-none dark:prose-invert">
          {solution.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <h2>Process Steps</h2>
          <ol>{solution.process.map((item) => <li key={item}>{item}</li>)}</ol>
          <h2>Benefits</h2>
          <ul>{solution.benefits.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <aside className="space-y-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image src={solution.image.src} alt={solution.image.alt} fill className="object-cover" />
          </div>
          <a href="/CAPL-Brochure.pdf" className="block rounded-full bg-forest-900 px-6 py-4 text-center font-bold text-white transition hover:bg-forest-700">Download Brochure</a>
        </aside>
      </section>
      <section className="bg-forest-50 py-20 dark:bg-white/5">
        <div className="editorial-shell">
          <SectionHeader title="Designed for measurable green impact." copy="Each solution is structured to support sustainability, operational excellence, and long-term corporate trust." />
        </div>
      </section>
      <CTASection />
    </>
  );
}
