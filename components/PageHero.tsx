import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type PageHeroProps = {
  title: string;
  copy: string;
  image: string;
  breadcrumb: string;
};

export function PageHero({ title, copy, image, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative min-h-[62vh] overflow-hidden bg-forest-900 text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#022d22_0%,rgba(2,45,34,.86)_45%,rgba(2,45,34,.22)_100%)]" />
      <div className="absolute inset-0 noise-overlay" />
      <div className="editorial-shell relative flex min-h-[62vh] flex-col justify-end py-20 sm:py-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: breadcrumb }]} />
        <h1 className="mt-8 max-w-5xl text-balance font-display text-5xl font-black leading-[1.02] sm:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-forest-50/86">{copy}</p>
      </div>
    </section>
  );
}
