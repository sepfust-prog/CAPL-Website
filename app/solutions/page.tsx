import { Metadata } from "next";
import { SolutionCard } from "@/components/Cards";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description: "CAPL ethanol manufacturing, biofuel, green energy, agricultural integration, industrial supply, and sustainable production solutions."
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero title="Clean energy solutions for responsible industry." copy="Explore CAPL's integrated ethanol, biofuel, and green manufacturing capabilities." image="https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=1800&q=80" breadcrumb="Solutions" />
      <section className="section-shell py-24">
        <SectionHeader eyebrow="Portfolio" title="Sustainable production, reliable supply, and agricultural value." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => <SolutionCard key={solution.slug} solution={solution} />)}
        </div>
      </section>
      <CTASection />
    </>
  );
}
