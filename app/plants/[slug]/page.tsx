import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { plants } from "@/lib/content";

export function generateStaticParams() {
  return plants.map((plant) => ({ slug: plant.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plant = plants.find((item) => item.slug === slug);
  return {
    title: plant?.name ?? "Plant",
    description: plant ? `${plant.name} in ${plant.location} with ${plant.capacity} capacity.` : undefined
  };
}

export default async function PlantDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plant = plants.find((item) => item.slug === slug);
  if (!plant) notFound();

  return (
    <>
      <PageHero title={plant.name} copy={`${plant.location} | Capacity ${plant.capacity}`} image={plant.image.src} breadcrumb={plant.name} />
      <section className="editorial-shell grid gap-12 py-28 lg:grid-cols-2">
        <div>
          <SectionHeader eyebrow="Overview" title="Technical specs and plant capabilities." />
          <div className="mt-8 grid gap-3">
            {plant.specs.map((item) => <div key={item} className="rounded-lg bg-forest-50 p-4 font-semibold text-forest-900 dark:bg-white/8 dark:text-white">{item}</div>)}
          </div>
        </div>
        <div>
          <SectionHeader eyebrow="Environment" title="Environmental measures." />
          <div className="mt-8 grid gap-3">
            {plant.sustainability.map((item) => <div key={item} className="rounded-lg border border-forest-900/10 bg-white/60 p-4 font-semibold dark:border-white/10 dark:bg-white/8">{item}</div>)}
          </div>
        </div>
      </section>
      <section className="editorial-shell pb-24">
        <SectionHeader eyebrow="Gallery" title="Plant gallery." />
        <div className="mt-10"><Gallery images={plant.gallery} /></div>
      </section>
    </>
  );
}
