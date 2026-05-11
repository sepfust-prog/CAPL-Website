import Image from "next/image";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { PostCard, PlantCard, SolutionCard, TeamCard } from "@/components/Cards";
import { CTASection } from "@/components/CTASection";
import { Newsletter } from "@/components/Newsletter";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeader } from "@/components/SectionHeader";
import { HomeHero } from "@/components/sections/HomeHero";
import { Reveal } from "@/animations/Reveal";
import { ScrollStory } from "@/animations/ScrollStory";
import { articles, blogs, certifications, ecosystem, esgPillars, plants, solutions, stats, team } from "@/lib/content";
import { organizationSchema } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <HomeHero />

      <section className="premium-gradient">
        <div className="editorial-shell grid gap-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <AnimatedCounter key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section id="story" className="editorial-shell grid gap-14 py-28 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <Reveal>
          <SectionHeader
            eyebrow="About CAPL"
            title="A field-to-fuel enterprise built for India's renewable future."
            copy="CAPL converts biomass and agricultural opportunity into sustainable ethanol, cleaner industrial value, and a premium green manufacturing identity. The company is designed for long-term trust across farmers, buyers, institutions, and communities."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {["Field-to-fuel integration", "Responsible feedstock", "Circular production thinking", "Climate-smart growth"].map((item) => (
              <div key={item} className="rounded-lg border border-forest-900/10 bg-white/70 p-5 font-semibold text-forest-900 shadow-sm dark:border-white/10 dark:bg-white/8 dark:text-white">{item}</div>
            ))}
          </div>
        </Reveal>
        <div className="relative min-h-[560px] overflow-hidden rounded-lg">
          <Image src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1600&q=85" alt="Clean energy landscape" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/50 to-transparent" />
          <div className="absolute bottom-6 left-6 max-w-sm rounded-lg border border-white/20 bg-white/12 p-5 text-white backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">India&apos;s Sustainable Ethanol Future</p>
            <p className="mt-3 text-lg font-semibold leading-7">Nature, process technology, and responsible industry moving as one system.</p>
          </div>
        </div>
      </section>

      <section className="bg-forest-900 py-28 text-white">
        <div className="editorial-shell">
          <SectionHeader align="center" tone="dark" eyebrow="Ethanol Ecosystem" title="From soil value to cleaner energy." copy="A cinematic view of CAPL's renewable fuel loop: agricultural inputs, precision manufacturing, green dispatch, and measurable ESG outcomes." />
          <ScrollStory>
            <div className="relative mt-16 grid gap-6 lg:grid-cols-4">
              <svg className="pointer-events-none absolute left-0 top-1/2 hidden h-20 w-full -translate-y-1/2 lg:block" viewBox="0 0 1200 120" fill="none">
                <path data-eco-line pathLength="1" d="M20 72 C 260 12, 360 116, 580 58 S 940 20, 1180 64" stroke="#caa25a" strokeWidth="2" strokeDasharray="1" strokeDashoffset="1" />
              </svg>
              {ecosystem.map((item, index) => (
                <div data-story-panel key={item.title} className="relative rounded-lg border border-white/12 bg-white/8 p-7 backdrop-blur">
                  <span className="font-display text-5xl font-black text-brand-gold/80">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-8 font-display text-2xl font-bold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/66">{item.copy}</p>
                </div>
              ))}
            </div>
          </ScrollStory>
        </div>
      </section>

      <section className="bg-forest-50 py-28 dark:bg-white/5">
        <div className="editorial-shell">
          <Reveal>
            <SectionHeader align="center" eyebrow="Solutions" title="Sustainable renewable products from biomass." copy="From ethanol manufacturing to industrial supply, CAPL's portfolio is built for reliability, environmental responsibility, and agricultural empowerment." />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, index) => (
              <Reveal key={solution.slug} delay={index * 0.04}>
                <SolutionCard solution={solution} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-shell py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeader eyebrow="Manufacturing" title="Plants designed for dependable production and responsible operations." copy="CAPL's manufacturing infrastructure combines process discipline, quality assurance, and sustainability initiatives across plant operations." />
          <div className="grid gap-6">
            {plants.map((plant) => <PlantCard key={plant.slug} plant={plant} />)}
          </div>
        </div>
      </section>

      <section className="premium-gradient py-28">
        <div className="editorial-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeader eyebrow="ESG" title="Sustainability is engineered into the operating model." copy="CAPL's ESG roadmap focuses on lower emissions, water stewardship, circular resource use, community upliftment, safety, and transparent impact reporting." />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {esgPillars.map(([title, copy]) => (
              <div key={title} className="rounded-lg border border-forest-900/10 bg-white/80 p-6 shadow-sm dark:border-white/10 dark:bg-white/8">
                <h3 className="font-display text-xl font-bold text-forest-900 dark:text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-graphite/68 dark:text-white/64">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-shell py-28">
        <SectionHeader eyebrow="Knowledge" title="Latest blogs and corporate articles." copy="Insights on ethanol, sustainability, agricultural integration, policy, and clean manufacturing." />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[...blogs, ...articles].map((post, index) => <PostCard key={post.slug} post={post} basePath={index < blogs.length ? "/blogs" : "/articles"} />)}
        </div>
      </section>

      <section className="bg-forest-900 py-24 text-white">
        <div className="editorial-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <TeamCard person={team[0]} />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-forest-100">Leadership Message</p>
            <blockquote className="mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl">
              &quot;Our future depends on clean production systems that respect both industry and agriculture.&quot;
            </blockquote>
            <p className="mt-6 leading-8 text-white/72">CAPL&apos;s leadership philosophy is centered on disciplined growth, community trust, and sustainable value creation.</p>
          </div>
        </div>
      </section>

      <section className="editorial-shell py-24">
        <SectionHeader eyebrow="Compliance" title="Certifications and readiness." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((item) => <div key={item} className="rounded-lg border border-forest-900/10 bg-white/60 p-6 font-semibold dark:border-white/10 dark:bg-white/8">{item}</div>)}
        </div>
      </section>

      <section className="editorial-shell pb-24">
        <div className="rounded-lg bg-forest-50 p-8 dark:bg-white/5">
          <SectionHeader title="Stay connected with CAPL insights." copy="Subscribe for updates on ethanol, ESG progress, green manufacturing, and corporate announcements." />
          <div className="mt-7"><Newsletter /></div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
