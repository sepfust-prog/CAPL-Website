import { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PostListing } from "@/components/PostListing";
import { SectionHeader } from "@/components/SectionHeader";
import { blogs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blogs",
  description: "CAPL blog articles on ethanol, biofuel, sustainability, manufacturing, and green energy."
};

export default function BlogsPage() {
  return (
    <>
      <PageHero title="Ideas for cleaner fuel and green manufacturing." copy="CMS-ready blog listing with categories, search, tags, featured stories, related posts, authors, and SEO fields." image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80" breadcrumb="Blogs" />
      <section className="editorial-shell py-28">
        <SectionHeader eyebrow="Blogs" title="Featured blogs and sustainability updates." />
        <div className="mt-10"><PostListing posts={blogs} basePath="/blogs" /></div>
      </section>
    </>
  );
}
