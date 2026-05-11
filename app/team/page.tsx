import { Metadata } from "next";
import { TeamCard } from "@/components/Cards";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { team } from "@/lib/content";

export const metadata: Metadata = {
  title: "Leadership Team",
  description: "Meet CAPL leadership and management team guiding sustainable ethanol and green manufacturing."
};

export default function TeamPage() {
  return (
    <>
      <PageHero title="Leadership shaped by trust, discipline, and sustainability." copy="CAPL's team culture is built around operating excellence, environmental responsibility, and long-term stakeholder value." image="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=80" breadcrumb="Team" />
      <section className="editorial-shell py-28">
        <SectionHeader eyebrow="Leadership" title="Management team and directors." copy="Each leader supports CAPL's organizational philosophy: responsible growth, safety, quality, and measurable sustainability." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {team.map((person) => <TeamCard key={person.name} person={person} />)}
        </div>
      </section>
      <section className="bg-forest-50 py-28 dark:bg-white/5">
        <div className="editorial-shell">
          <blockquote className="max-w-4xl font-display text-3xl font-black leading-tight text-forest-900 sm:text-5xl dark:text-white">
            &quot;We lead with process discipline, environmental respect, and confidence in India&apos;s agricultural energy future.&quot;
          </blockquote>
          <p className="mt-6 max-w-2xl leading-8 text-graphite/68 dark:text-white/64">Director message placeholder for CMS-driven corporate communication.</p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {["Safety-led decisions", "Transparent governance", "Long-term partnerships"].map((item) => (
              <div key={item} className="rounded-lg bg-white p-6 font-semibold text-forest-900 shadow-sm dark:bg-white/8 dark:text-white">{item}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
