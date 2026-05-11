import { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Mail, MapPin, Phone, Linkedin, Twitter } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact CAPL for ethanol supply, partnerships, plant inquiries, careers, and corporate communication."
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Start a conversation with CAPL." copy="For industrial supply, partnerships, media, careers, and plant inquiries, connect with our corporate team." image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=80" breadcrumb="Contact" />
      <section className="editorial-shell grid gap-12 py-28 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader eyebrow="Contact" title="Corporate office and inquiry desk." copy="Lead submissions are designed to save directly into Strapi Contact Leads once the CMS endpoint is enabled." />
          <div className="mt-8 grid gap-4">
            <p className="flex items-center gap-3 rounded-lg bg-forest-50 p-4 dark:bg-white/8"><MapPin size={20} /> Cuttack, Odisha, India</p>
            <p className="flex items-center gap-3 rounded-lg bg-forest-50 p-4 dark:bg-white/8"><Mail size={20} /> info@capl.co.in</p>
            <p className="flex items-center gap-3 rounded-lg bg-forest-50 p-4 dark:bg-white/8"><Phone size={20} /> +91 00000 00000</p>
          </div>
          <div className="mt-8 flex gap-3">
            <a aria-label="LinkedIn" href="https://www.linkedin.com" className="grid h-11 w-11 place-items-center rounded-full bg-forest-900 text-white"><Linkedin size={18} /></a>
            <a aria-label="X" href="https://twitter.com" className="grid h-11 w-11 place-items-center rounded-full bg-forest-900 text-white"><Twitter size={18} /></a>
          </div>
        </div>
        <ContactForm />
      </section>
      <section className="editorial-shell pb-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-forest-50 p-8 dark:bg-white/5">
            <h2 className="font-display text-3xl font-black text-forest-900 dark:text-white">Careers CTA</h2>
            <p className="mt-4 leading-7 text-graphite/68 dark:text-white/64">Join a green manufacturing company working at the intersection of agriculture, ethanol, and sustainable energy.</p>
          </div>
          <div className="rounded-lg bg-forest-50 p-8 dark:bg-white/5">
            <h2 className="font-display text-3xl font-black text-forest-900 dark:text-white">Plant Contact Details</h2>
            <p className="mt-4 leading-7 text-graphite/68 dark:text-white/64">Plant communication and technical inquiry details can be managed from Strapi plant entries.</p>
          </div>
        </div>
        <div className="mt-8 overflow-hidden rounded-lg border border-forest-900/10 dark:border-white/10">
          <iframe title="CAPL office map" src={process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "https://www.google.com/maps?q=Cuttack%2C%20Odisha&output=embed"} className="h-[420px] w-full" loading="lazy" />
        </div>
      </section>
    </>
  );
}
