import { Metadata } from "next";
import { PlantCard } from "@/components/Cards";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { plants } from "@/lib/content";

export const metadata: Metadata = {
  title: "Manufacturing Plants",
  description: "Explore CAPL manufacturing plants, capacity, infrastructure, sustainability initiatives, and gallery."
};

export default function PlantsPage() {
  return (
    <>
      <PageHero title="Manufacturing infrastructure with sustainability at the core." copy="Plant capabilities, technical systems, environmental measures, and green manufacturing initiatives." image="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1800&q=80" breadcrumb="Plants" />
      <section className="editorial-shell py-28">
        <SectionHeader eyebrow="Plants" title="Capacity, location, infrastructure, and environmental measures." />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {plants.map((plant) => <PlantCard key={plant.slug} plant={plant} />)}
        </div>
      </section>
      <section className="editorial-shell pb-24">
        <div className="mb-8 grid gap-5 md:grid-cols-3">
          {["Technical capabilities", "Sustainability initiatives", "Production capacity"].map((item) => (
            <div key={item} className="rounded-lg border border-forest-900/10 bg-white/70 p-6 font-semibold text-forest-900 shadow-sm dark:border-white/10 dark:bg-white/8 dark:text-white">{item}</div>
          ))}
        </div>
        <div className="overflow-hidden rounded-lg border border-forest-900/10 shadow-sm dark:border-white/10">
          <iframe title="CAPL plant map" src={process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "https://www.google.com/maps?q=Cuttack%2C%20Odisha&output=embed"} className="h-[420px] w-full" loading="lazy" />
        </div>
      </section>
    </>
  );
}
