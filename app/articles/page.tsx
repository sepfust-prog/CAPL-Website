import { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PostListing } from "@/components/PostListing";
import { SectionHeader } from "@/components/SectionHeader";
import { articles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Articles",
  description: "Corporate knowledge articles from CAPL covering industry insights, sustainability, government policies, ethanol market, and agriculture biofuel."
};

export default function ArticlesPage() {
  return (
    <>
      <PageHero title="Corporate knowledge for the renewable fuel economy." copy="Industry insights, sustainability, government policies, ethanol market updates, agriculture, and biofuel perspectives." image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80" breadcrumb="Articles" />
      <section className="editorial-shell py-28">
        <SectionHeader eyebrow="Articles" title="Knowledge-led corporate communication." />
        <div className="mt-10"><PostListing posts={articles} basePath="/articles" /></div>
      </section>
    </>
  );
}
