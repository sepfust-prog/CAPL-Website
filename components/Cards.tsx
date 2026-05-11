import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Factory, Leaf, Recycle, Truck, Wheat, Zap } from "lucide-react";
import type { Person, Plant, Post, Solution } from "@/types/content";

const iconMap = { Factory, Leaf, Recycle, Truck, Wheat, Zap };

export function SolutionCard({ solution }: { solution: Solution }) {
  const Icon = iconMap[solution.icon as keyof typeof iconMap] ?? Leaf;

  return (
    <Link href={`/solutions/${solution.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-forest-900/10 bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-premium dark:border-white/10 dark:bg-white/8">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-forest-700 via-brand-gold to-earth-300 opacity-0 transition group-hover:opacity-100" />
      <span className="grid h-12 w-12 place-items-center rounded-full bg-forest-50 text-forest-700 transition group-hover:bg-forest-900 group-hover:text-white dark:bg-white/10 dark:text-forest-100">
        <Icon size={22} />
      </span>
      <h3 className="mt-7 font-display text-2xl font-bold text-forest-900 dark:text-white">{solution.title}</h3>
      <p className="mt-3 min-h-20 flex-1 text-sm leading-7 text-graphite/68 dark:text-white/64">{solution.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest-700 dark:text-forest-100">
        Explore <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
      </span>
    </Link>
  );
}

export function PlantCard({ plant }: { plant: Plant }) {
  return (
    <Link href={`/plants/${plant.slug}`} className="group block overflow-hidden rounded-lg border border-forest-900/10 bg-white shadow-sm transition duration-500 hover:shadow-premium dark:border-white/10 dark:bg-white/8">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={plant.image.src} alt={plant.image.alt} fill className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 to-transparent opacity-70" />
        <p className="absolute bottom-5 left-5 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur">{plant.capacity}</p>
      </div>
      <div className="p-6">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-forest-700 dark:text-forest-100">{plant.location}</p>
        <h3 className="mt-3 font-display text-2xl font-bold text-forest-900 dark:text-white">{plant.name}</h3>
        <p className="mt-3 text-sm text-graphite/68 dark:text-white/64">Installed capacity: {plant.capacity}</p>
      </div>
    </Link>
  );
}

export function TeamCard({ person }: { person: Person }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-forest-900/10 bg-white shadow-sm dark:border-white/10 dark:bg-white/8">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={person.photo.src} alt={person.photo.alt} fill className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-forest-900 dark:text-white">{person.name}</h3>
        <p className="mt-1 text-sm font-semibold text-forest-700 dark:text-forest-100">{person.designation}</p>
        <p className="mt-4 text-sm leading-7 text-graphite/68 dark:text-white/64">{person.bio}</p>
        {person.linkedin && <a href={person.linkedin} className="mt-5 inline-flex text-sm font-bold text-forest-700 dark:text-forest-100">LinkedIn</a>}
      </div>
    </article>
  );
}

export function PostCard({ post, basePath }: { post: Post; basePath: "/blogs" | "/articles" }) {
  return (
    <Link href={`${basePath}/${post.slug}`} className="group block overflow-hidden rounded-lg border border-forest-900/10 bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-premium dark:border-white/10 dark:bg-white/8">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={post.hero.src} alt={post.hero.alt} fill className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-6">
        <p className="inline-flex rounded-full bg-forest-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-forest-700 dark:bg-white/10 dark:text-forest-100">{post.category}</p>
        <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-forest-900 dark:text-white">{post.title}</h3>
        <p className="mt-3 text-sm leading-7 text-graphite/68 dark:text-white/64">{post.shortDescription}</p>
        <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-graphite/54 dark:text-white/50">
          <CalendarDays size={14} /> {new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </p>
      </div>
    </Link>
  );
}
