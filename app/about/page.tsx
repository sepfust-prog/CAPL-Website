import { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Timeline } from "@/components/Timeline";
import { certifications } from "@/lib/content";
import { Reveal } from "@/animations/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about CAPL's mission, journey, sustainability commitment, infrastructure, values, and CSR initiatives."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Built for sustainable industrial progress."
        copy="CAPL combines ethanol manufacturing capability with environmental responsibility and agricultural empowerment."
        image="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1800&q=80"
        breadcrumb="About"
      />
      <section className="editorial-shell grid gap-12 py-28 lg:grid-cols-2">
        <Reveal>
          <SectionHeader eyebrow="Company" title="Cuttack Agrivet Private Limited" copy="CAPL is an ethanol manufacturing and sustainable energy company committed to cleaner production, dependable supply, and rural value creation." />
        </Reveal>
        <div className="grid gap-5">
          {[
            ["Vision", "To be a trusted leader in sustainable ethanol and renewable fuel manufacturing."],
            ["Mission", "To convert agricultural strength into cleaner energy through quality, compliance, and responsible innovation."],
            ["Leadership Philosophy", "Disciplined growth, transparent operations, environmental respect, and long-term stakeholder trust."]
          ].map(([title, copy]) => (
            <Reveal key={title}>
            <div className="rounded-lg border border-forest-900/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/8">
              <h3 className="font-display text-2xl font-bold text-forest-900 dark:text-white">{title}</h3>
              <p className="mt-3 leading-7 text-graphite/68 dark:text-white/64">{copy}</p>
            </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-forest-50 py-28 dark:bg-white/5">
        <div className="editorial-shell">
          <SectionHeader eyebrow="Journey" title="Our journey toward green manufacturing leadership." />
          <div className="mt-12"><Timeline /></div>
        </div>
      </section>
      <section className="editorial-shell grid gap-8 py-28 lg:grid-cols-3">
        {["Sustainability Commitment", "Infrastructure Overview", "CSR Initiatives"].map((title) => (
          <div key={title} className="rounded-lg border border-forest-900/10 bg-white/70 p-7 shadow-sm dark:border-white/10 dark:bg-white/8">
            <h2 className="font-display text-2xl font-bold text-forest-900 dark:text-white">{title}</h2>
            <p className="mt-4 leading-7 text-graphite/68 dark:text-white/64">CAPL builds programs around resource efficiency, safety, compliance, agricultural support, and community-positive operations.</p>
          </div>
        ))}
      </section>
      <section className="editorial-shell pb-24">
        <SectionHeader eyebrow="Values" title="Corporate values and certifications." />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {["Integrity", "Safety", "Sustainability", "Quality", ...certifications].map((item) => <div key={item} className="rounded-lg bg-forest-50 p-5 font-semibold text-forest-900 dark:bg-white/8 dark:text-white">{item}</div>)}
        </div>
      </section>
    </>
  );
}
