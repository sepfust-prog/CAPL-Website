"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Leaf, Play } from "lucide-react";
import { heroSlides } from "@/lib/content";

export function HomeHero() {
  const [active, setActive] = useState(0);
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 900], [0, 180]);
  const copyY = useTransform(scrollY, [0, 700], [0, -70]);
  const slide = heroSlides[active];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((value) => (value + 1) % heroSlides.length);
    }, 6200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-forest-900 text-white">
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-110">
        {heroSlides.map((item, index) => (
          <Image
            key={item.title}
            src={item.image.src}
            alt={item.image.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover transition-opacity duration-1000 ${index === active ? "opacity-65" : "opacity-0"}`}
          />
        ))}
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#022d22_0%,rgba(2,45,34,.92)_32%,rgba(2,45,34,.36)_100%)]" />
      <div className="absolute inset-0 noise-overlay opacity-70" />
      <video
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 w-full object-cover opacity-20 mix-blend-screen"
        autoPlay
        muted
        loop
        playsInline
        poster={slide.image.src}
      >
        <source src="https://cdn.coverr.co/videos/coverr-wheat-field-at-sunset-1074/1080p.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute right-[8%] top-[20%] hidden h-[30rem] w-[30rem] rounded-full border border-white/12 lg:block" />
      <div className="pointer-events-none absolute right-[16%] top-[29%] hidden h-40 w-40 rounded-full border border-brand-gold/40 lg:block" />

      <div className="editorial-shell relative grid min-h-[calc(100vh-80px)] items-center py-20">
        <motion.div style={{ y: copyY }} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85 }} className="max-w-5xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">
            <Leaf size={15} /> {slide.kicker}
          </span>
          <h1 className="mt-7 max-w-5xl text-balance font-display text-5xl font-black leading-[0.98] sm:text-7xl lg:text-8xl">{slide.title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">{slide.copy}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/solutions" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-forest-900 transition hover:bg-forest-50">
              Explore CAPL Ecosystem <ArrowRight size={18} />
            </Link>
            <Link href="/about" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white/10">
              <Play size={16} /> Sustainability Story
            </Link>
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-5 right-5 flex items-end justify-between gap-5 sm:left-8 sm:right-8 lg:left-12 lg:right-12">
          <a href="#story" className="hidden items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-white/70 sm:inline-flex">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20"><ArrowDown size={17} /></span>
            Scroll the story
          </a>
          <div className="flex gap-3">
          {heroSlides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-2 rounded-full transition-all ${index === active ? "w-14 bg-white" : "w-8 bg-white/40"}`}
            />
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
